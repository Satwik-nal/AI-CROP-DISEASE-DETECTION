import express from 'express';
import { getDb, getDbEngine } from '../db/index.js';
import { calculateWeatherRisk, filterAgenciesByMedicine } from './helpers.js';
import {
  isGeminiConfigured,
  diagnoseWithGemini,
  chatWithGemini
} from '../services/geminiProxy.js';

const router = express.Router();

// Health & DBMS status
router.get('/health', async (req, res, next) => {
  try {
    const db = getDb();
    const stats = await db.getStats();
    res.json({
      status: 'ok',
      dbEngine: getDbEngine(),
      geminiConfigured: isGeminiConfigured(),
      stats,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    next(err);
  }
});

// List crop disease profiles from DBMS
router.get('/crops', async (req, res, next) => {
  try {
    const db = getDb();
    const { category, crop, search } = req.query;
    const crops = await db.listCrops({ category, crop, search });
    res.json({ count: crops.length, crops });
  } catch (err) {
    next(err);
  }
});

// Single crop disease profile
router.get('/crops/:id', async (req, res, next) => {
  try {
    const db = getDb();
    const item = await db.getCropById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Crop disease profile not found' });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// Secure live Gemini Vision diagnosis (API key stays on server)
router.post('/diagnose', async (req, res, next) => {
  try {
    const { imageBase64, presetId, selectedCrop, fileName, saveToHistory } = req.body || {};
    const db = getDb();

    if (presetId) {
      const preset = await db.getCropById(presetId);
      if (preset) {
        const result = {
          ...preset,
          sampleImage: imageBase64 || preset.sampleImage,
          source: 'DBMS_DATASET_PRESET'
        };
        if (saveToHistory) {
          await db.addHistory({ ...result, timestamp: Date.now() });
        }
        return res.json(result);
      }
    }

    if (!imageBase64) {
      return res.status(400).json({ error: 'imageBase64 is required' });
    }

    if (!isGeminiConfigured()) {
      return res.status(503).json({
        error: 'Gemini API key is not configured on the backend server',
        fallbackAvailable: true
      });
    }

    const result = await diagnoseWithGemini({ imageBase64, selectedCrop, fileName });
    if (saveToHistory) {
      await db.addHistory({ ...result, timestamp: Date.now() });
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// Dr. Kisan AI Chatbot endpoint
router.post('/chat', async (req, res, next) => {
  try {
    const { userQuery, cropContext, language = 'en' } = req.body || {};
    if (!userQuery || !String(userQuery).trim()) {
      return res.status(400).json({ error: 'userQuery is required' });
    }

    const db = getDb();

    if (isGeminiConfigured()) {
      const { reply, source } = await chatWithGemini({ userQuery, cropContext, language });
      await db.logChat({
        crop: cropContext?.crop,
        diseaseName: cropContext?.diseaseName,
        language,
        userQuery,
        botReply: reply,
        source
      });
      return res.json({ reply, source });
    }

    return res.status(503).json({ error: 'Gemini API key is not configured on server' });
  } catch (err) {
    next(err);
  }
});

// Scan History CRUD
router.get('/history', async (req, res, next) => {
  try {
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const records = await getDb().listHistory(limit);
    res.json({ count: records.length, records });
  } catch (err) {
    next(err);
  }
});

router.post('/history', async (req, res, next) => {
  try {
    const record = req.body;
    if (!record || !record.crop || !record.diseaseName) {
      return res.status(400).json({ error: 'crop and diseaseName are required' });
    }
    const saved = await getDb().addHistory({
      ...record,
      timestamp: record.timestamp || Date.now()
    });
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

router.delete('/history/:id', async (req, res, next) => {
  try {
    await getDb().deleteHistoryItem(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

router.delete('/history', async (req, res, next) => {
  try {
    await getDb().clearHistory();
    res.json({ cleared: true });
  } catch (err) {
    next(err);
  }
});

// Nearby Agro-Agencies directory + medicine stock matching
router.get('/agencies', async (req, res, next) => {
  try {
    const { medicine = '', filter = 'all', search = '' } = req.query;
    const rawAgencies = await getDb().listAgencies();
    let enriched = filterAgenciesByMedicine(medicine, rawAgencies);

    if (filter === 'in-stock') {
      enriched = enriched.filter(a => a.isTargetMedicineInStock);
    } else if (filter === 'govt') {
      enriched = enriched.filter(a => a.type.includes('Govt'));
    } else if (filter === 'open') {
      enriched = enriched.filter(a => a.isOpenNow);
    }

    if (String(search).trim()) {
      const q = String(search).toLowerCase();
      enriched = enriched.filter(
        a =>
          a.name.toLowerCase().includes(q) ||
          a.address.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)
      );
    }

    res.json({ count: enriched.length, agencies: enriched });
  } catch (err) {
    next(err);
  }
});

// Farmer Prescription Slips CRUD
router.get('/prescriptions', async (req, res, next) => {
  try {
    const prescriptions = await getDb().listPrescriptions(20);
    res.json({ count: prescriptions.length, prescriptions });
  } catch (err) {
    next(err);
  }
});

router.post('/prescriptions', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.crop || !body.diseaseName || !body.recommendedChemical) {
      return res.status(400).json({ error: 'crop, diseaseName, and recommendedChemical are required' });
    }
    const created = await getDb().createPrescription(body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// Weather disease risk advisory
router.get('/weather-risk', (req, res) => {
  const temperature = Number(req.query.temperature ?? 24);
  const humidity = Number(req.query.humidity ?? 75);
  const rainfall = Number(req.query.rainfall ?? 5);
  const risks = calculateWeatherRisk(temperature, humidity, rainfall);
  res.json({ temperature, humidity, rainfall, risks });
});

export default router;
