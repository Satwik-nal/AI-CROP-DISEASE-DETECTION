import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.resolve(__dirname, '../../sql/schema.sql');

function safeParseJson(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function mapCropRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    modelClassIndex: row.model_class_index ?? undefined,
    colabLabel: row.colab_label ?? undefined,
    crop: row.crop,
    category: row.category,
    diseaseName: row.disease_name,
    pathogen: row.pathogen,
    pathogenType: row.pathogen_type,
    severity: row.severity,
    confidence: row.confidence,
    isHealthy: Boolean(row.is_healthy),
    sampleImage: row.sample_image,
    description: row.description,
    symptoms: safeParseJson(row.symptoms_json, []),
    causes: safeParseJson(row.causes_json, []),
    organicRemedy: safeParseJson(row.organic_remedy_json, []),
    chemicalTreatment: safeParseJson(row.chemical_treatment_json, []),
    preventativeMeasures: safeParseJson(row.preventative_measures_json, []),
    dosages: safeParseJson(row.dosages_json, {}),
    recoveryPeriod: row.recovery_period,
    idealWeatherConditions: safeParseJson(row.ideal_weather_json, {}),
    boundingBoxes: safeParseJson(row.bounding_boxes_json, [])
  };
}

function mapAgencyRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    badge: row.badge,
    licenseNo: row.license_no,
    rating: row.rating,
    reviewsCount: row.reviews_count,
    distanceKm: row.distance_km,
    address: row.address,
    phone: row.phone,
    openHours: row.open_hours,
    isOpenNow: Boolean(row.is_open_now),
    hasAgronomistOnsite: Boolean(row.has_agronomist_onsite),
    agronomistName: row.agronomist_name,
    paymentMethods: safeParseJson(row.payment_methods_json, []),
    medicinesStocked: safeParseJson(row.medicines_stocked_json, []),
    latOffset: row.lat_offset,
    lngOffset: row.lng_offset
  };
}

function mapHistoryRow(row) {
  if (!row) return null;
  return {
    dbId: row.id,
    id: row.disease_id || `scan-${row.id}`,
    crop: row.crop,
    category: row.category,
    diseaseName: row.disease_name,
    pathogen: row.pathogen,
    pathogenType: row.pathogen_type,
    severity: row.severity,
    confidence: row.confidence,
    isHealthy: Boolean(row.is_healthy),
    source: row.source,
    colabLabel: row.colab_label || undefined,
    sampleImage: row.sample_image,
    description: row.description,
    symptoms: safeParseJson(row.symptoms_json, []),
    causes: safeParseJson(row.causes_json, []),
    organicRemedy: safeParseJson(row.organic_remedy_json, []),
    chemicalTreatment: safeParseJson(row.chemical_treatment_json, []),
    preventativeMeasures: safeParseJson(row.preventative_measures_json, []),
    dosages: safeParseJson(row.dosages_json, {}),
    recoveryPeriod: row.recovery_period,
    idealWeatherConditions: safeParseJson(row.ideal_weather_json, {}),
    boundingBoxes: safeParseJson(row.bounding_boxes_json, []),
    topPredictions: safeParseJson(row.top_predictions_json, undefined),
    timestamp: row.timestamp
  };
}

function mapPrescriptionRow(row) {
  if (!row) return null;
  return {
    prescriptionCode: row.prescription_code,
    agencyId: row.agency_id,
    agencyName: row.agency_name,
    crop: row.crop,
    diseaseName: row.disease_name,
    recommendedChemical: row.recommended_chemical,
    dosagePerLiter: row.dosage_per_liter,
    sprayerVolumeLiters: row.sprayer_volume_liters,
    totalGrams: row.total_grams,
    safetyIntervalDays: row.safety_interval_days,
    farmerPhone: row.farmer_phone,
    createdAt: row.created_at
  };
}

export class SqliteDatabase {
  constructor(dbPath) {
    const resolved = path.resolve(__dirname, '../..', dbPath);
    fs.mkdirSync(path.dirname(resolved), { recursive: true });
    this.dbPath = resolved;
    this.db = new DatabaseSync(resolved);
    this.db.exec('PRAGMA foreign_keys = ON;');
    const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
    this.db.exec(schemaSql);
  }

  seed(crops, agencies) {
    const upsertCrop = this.db.prepare(`
      INSERT INTO crop_diseases (
        id, model_class_index, colab_label, crop, category, disease_name,
        pathogen, pathogen_type, severity, confidence, is_healthy, sample_image,
        description, symptoms_json, causes_json, organic_remedy_json,
        chemical_treatment_json, preventative_measures_json, dosages_json,
        recovery_period, ideal_weather_json, bounding_boxes_json
      ) VALUES (
        @id, @modelClassIndex, @colabLabel, @crop, @category, @diseaseName,
        @pathogen, @pathogenType, @severity, @confidence, @isHealthy, @sampleImage,
        @description, @symptomsJson, @causesJson, @organicRemedyJson,
        @chemicalTreatmentJson, @preventativeMeasuresJson, @dosagesJson,
        @recoveryPeriod, @idealWeatherJson, @boundingBoxesJson
      )
      ON CONFLICT(id) DO UPDATE SET
        model_class_index = excluded.model_class_index,
        colab_label = excluded.colab_label,
        crop = excluded.crop,
        category = excluded.category,
        disease_name = excluded.disease_name,
        pathogen = excluded.pathogen,
        pathogen_type = excluded.pathogen_type,
        severity = excluded.severity,
        confidence = excluded.confidence,
        is_healthy = excluded.is_healthy,
        sample_image = excluded.sample_image,
        description = excluded.description,
        symptoms_json = excluded.symptoms_json,
        causes_json = excluded.causes_json,
        organic_remedy_json = excluded.organic_remedy_json,
        chemical_treatment_json = excluded.chemical_treatment_json,
        preventative_measures_json = excluded.preventative_measures_json,
        dosages_json = excluded.dosages_json,
        recovery_period = excluded.recovery_period,
        ideal_weather_json = excluded.ideal_weather_json,
        bounding_boxes_json = excluded.bounding_boxes_json
    `);

    const upsertAgency = this.db.prepare(`
      INSERT INTO agro_agencies (
        id, name, type, badge, license_no, rating, reviews_count, distance_km,
        address, phone, open_hours, is_open_now, has_agronomist_onsite,
        agronomist_name, payment_methods_json, medicines_stocked_json,
        lat_offset, lng_offset
      ) VALUES (
        @id, @name, @type, @badge, @licenseNo, @rating, @reviewsCount, @distanceKm,
        @address, @phone, @openHours, @isOpenNow, @hasAgronomistOnsite,
        @agronomistName, @paymentMethodsJson, @medicinesStockedJson,
        @latOffset, @lngOffset
      )
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        type = excluded.type,
        badge = excluded.badge,
        license_no = excluded.license_no,
        rating = excluded.rating,
        reviews_count = excluded.reviews_count,
        distance_km = excluded.distance_km,
        address = excluded.address,
        phone = excluded.phone,
        open_hours = excluded.open_hours,
        is_open_now = excluded.is_open_now,
        has_agronomist_onsite = excluded.has_agronomist_onsite,
        agronomist_name = excluded.agronomist_name,
        payment_methods_json = excluded.payment_methods_json,
        medicines_stocked_json = excluded.medicines_stocked_json,
        lat_offset = excluded.lat_offset,
        lng_offset = excluded.lng_offset
    `);

    this.db.exec('BEGIN;');
    try {
      for (const c of crops) {
        upsertCrop.run({
          id: c.id,
          modelClassIndex: c.modelClassIndex ?? null,
          colabLabel: c.colabLabel ?? null,
          crop: c.crop,
          category: c.category,
          diseaseName: c.diseaseName,
          pathogen: c.pathogen || 'None',
          pathogenType: c.pathogenType || 'Unknown',
          severity: c.severity || 'None',
          confidence: c.confidence ?? 95.0,
          isHealthy: c.isHealthy ? 1 : 0,
          sampleImage: c.sampleImage || '',
          description: c.description || '',
          symptomsJson: JSON.stringify(c.symptoms || []),
          causesJson: JSON.stringify(c.causes || []),
          organicRemedyJson: JSON.stringify(c.organicRemedy || []),
          chemicalTreatmentJson: JSON.stringify(c.chemicalTreatment || []),
          preventativeMeasuresJson: JSON.stringify(c.preventativeMeasures || []),
          dosagesJson: JSON.stringify(c.dosages || {}),
          recoveryPeriod: c.recoveryPeriod || '',
          idealWeatherJson: JSON.stringify(c.idealWeatherConditions || {}),
          boundingBoxesJson: JSON.stringify(c.boundingBoxes || [])
        });
      }

      for (const a of agencies) {
        upsertAgency.run({
          id: a.id,
          name: a.name,
          type: a.type,
          badge: a.badge || '',
          licenseNo: a.licenseNo || '',
          rating: a.rating ?? 4.5,
          reviewsCount: a.reviewsCount ?? 0,
          distanceKm: a.distanceKm ?? 1.0,
          address: a.address,
          phone: a.phone,
          openHours: a.openHours || '',
          isOpenNow: a.isOpenNow ? 1 : 0,
          hasAgronomistOnsite: a.hasAgronomistOnsite ? 1 : 0,
          agronomistName: a.agronomistName || '',
          paymentMethodsJson: JSON.stringify(a.paymentMethods || []),
          medicinesStockedJson: JSON.stringify(a.medicinesStocked || []),
          latOffset: a.latOffset ?? 0,
          lngOffset: a.lngOffset ?? 0
        });
      }
      this.db.exec('COMMIT;');
    } catch (err) {
      this.db.exec('ROLLBACK;');
      throw err;
    }
  }

  getStats() {
    const crops = this.db.prepare('SELECT COUNT(*) as count FROM crop_diseases').get().count;
    const agencies = this.db.prepare('SELECT COUNT(*) as count FROM agro_agencies').get().count;
    const history = this.db.prepare('SELECT COUNT(*) as count FROM scan_history').get().count;
    const prescriptions = this.db.prepare('SELECT COUNT(*) as count FROM prescriptions').get().count;
    const chats = this.db.prepare('SELECT COUNT(*) as count FROM chat_messages').get().count;
    return { crops, agencies, history, prescriptions, chats };
  }

  listCrops({ category, crop, search } = {}) {
    const clauses = [];
    const params = [];
    if (category) {
      clauses.push('LOWER(category) = LOWER(?)');
      params.push(category);
    }
    if (crop) {
      clauses.push('LOWER(crop) LIKE LOWER(?)');
      params.push(`%${crop}%`);
    }
    if (search) {
      clauses.push('(LOWER(crop) LIKE LOWER(?) OR LOWER(disease_name) LIKE LOWER(?) OR LOWER(COALESCE(colab_label, "")) LIKE LOWER(?))');
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const rows = this.db.prepare(`SELECT * FROM crop_diseases ${where} ORDER BY COALESCE(model_class_index, 9999), crop`).all(...params);
    return rows.map(mapCropRow);
  }

  getCropById(id) {
    const row = this.db.prepare('SELECT * FROM crop_diseases WHERE id = ? OR colab_label = ?').get(id, id);
    return mapCropRow(row);
  }

  listAgencies() {
    const rows = this.db.prepare('SELECT * FROM agro_agencies ORDER BY distance_km ASC').all();
    return rows.map(mapAgencyRow);
  }

  listHistory(limit = 20) {
    const rows = this.db.prepare('SELECT * FROM scan_history ORDER BY timestamp DESC LIMIT ?').all(limit);
    return rows.map(mapHistoryRow);
  }

  addHistory(record) {
    const stmt = this.db.prepare(`
      INSERT INTO scan_history (
        disease_id, crop, category, disease_name, pathogen, pathogen_type,
        severity, confidence, is_healthy, source, colab_label, sample_image,
        description, symptoms_json, causes_json, organic_remedy_json,
        chemical_treatment_json, preventative_measures_json, dosages_json,
        recovery_period, ideal_weather_json, bounding_boxes_json,
        top_predictions_json, timestamp
      ) VALUES (
        @diseaseId, @crop, @category, @diseaseName, @pathogen, @pathogenType,
        @severity, @confidence, @isHealthy, @source, @colabLabel, @sampleImage,
        @description, @symptomsJson, @causesJson, @organicRemedyJson,
        @chemicalTreatmentJson, @preventativeMeasuresJson, @dosagesJson,
        @recoveryPeriod, @idealWeatherJson, @boundingBoxesJson,
        @topPredictionsJson, @timestamp
      )
    `);
    const info = stmt.run({
      diseaseId: record.id || null,
      crop: record.crop || 'Unknown',
      category: record.category || 'Produce',
      diseaseName: record.diseaseName || 'Diagnosis',
      pathogen: record.pathogen || 'None',
      pathogenType: record.pathogenType || 'Unknown',
      severity: record.severity || 'Moderate',
      confidence: record.confidence ?? 95.0,
      isHealthy: record.isHealthy ? 1 : 0,
      source: record.source || 'BACKEND_API',
      colabLabel: record.colabLabel || null,
      sampleImage: record.sampleImage || '',
      description: record.description || '',
      symptomsJson: JSON.stringify(record.symptoms || []),
      causesJson: JSON.stringify(record.causes || []),
      organicRemedyJson: JSON.stringify(record.organicRemedy || []),
      chemicalTreatmentJson: JSON.stringify(record.chemicalTreatment || []),
      preventativeMeasuresJson: JSON.stringify(record.preventativeMeasures || []),
      dosagesJson: JSON.stringify(record.dosages || {}),
      recoveryPeriod: record.recoveryPeriod || '',
      idealWeatherJson: JSON.stringify(record.idealWeatherConditions || {}),
      boundingBoxesJson: JSON.stringify(record.boundingBoxes || []),
      topPredictionsJson: record.topPredictions ? JSON.stringify(record.topPredictions) : null,
      timestamp: record.timestamp || Date.now()
    });
    const inserted = this.db.prepare('SELECT * FROM scan_history WHERE id = ?').get(info.lastInsertRowid);
    return mapHistoryRow(inserted);
  }

  deleteHistoryItem(dbId) {
    this.db.prepare('DELETE FROM scan_history WHERE id = ?').run(dbId);
  }

  clearHistory() {
    this.db.prepare('DELETE FROM scan_history').run();
  }

  createPrescription(data) {
    const code = data.prescriptionCode || `RX-${Date.now().toString(36).toUpperCase()}`;
    const stmt = this.db.prepare(`
      INSERT INTO prescriptions (
        prescription_code, agency_id, agency_name, crop, disease_name,
        recommended_chemical, dosage_per_liter, sprayer_volume_liters,
        total_grams, safety_interval_days, farmer_phone
      ) VALUES (
        @prescriptionCode, @agencyId, @agencyName, @crop, @diseaseName,
        @recommendedChemical, @dosagePerLiter, @sprayerVolumeLiters,
        @totalGrams, @safetyIntervalDays, @farmerPhone
      )
      ON CONFLICT(prescription_code) DO UPDATE SET
        agency_id = excluded.agency_id,
        agency_name = excluded.agency_name
    `);
    stmt.run({
      prescriptionCode: code,
      agencyId: data.agencyId || null,
      agencyName: data.agencyName || 'Certified Agro-Agency',
      crop: data.crop,
      diseaseName: data.diseaseName,
      recommendedChemical: data.recommendedChemical,
      dosagePerLiter: data.dosagePerLiter ?? 2.0,
      sprayerVolumeLiters: data.sprayerVolumeLiters ?? 15,
      totalGrams: data.totalGrams ?? ((data.dosagePerLiter ?? 2.0) * (data.sprayerVolumeLiters ?? 15)),
      safetyIntervalDays: data.safetyIntervalDays ?? 7,
      farmerPhone: data.farmerPhone || null
    });
    return mapPrescriptionRow(
      this.db.prepare('SELECT * FROM prescriptions WHERE prescription_code = ?').get(code)
    );
  }

  listPrescriptions(limit = 20) {
    const rows = this.db.prepare('SELECT * FROM prescriptions ORDER BY created_at DESC LIMIT ?').all(limit);
    return rows.map(mapPrescriptionRow);
  }

  logChat({ crop, diseaseName, language, userQuery, botReply, source }) {
    this.db.prepare(`
      INSERT INTO chat_messages (crop, disease_name, language, user_query, bot_reply, source)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(crop || null, diseaseName || null, language || 'en', userQuery, botReply, source || 'gemini');
  }

  listChats(limit = 30) {
    const rows = this.db.prepare('SELECT * FROM chat_messages ORDER BY id DESC LIMIT ?').all(limit);
    return rows.map(r => ({
      id: r.id,
      crop: r.crop,
      diseaseName: r.disease_name,
      language: r.language,
      userQuery: r.user_query,
      botReply: r.bot_reply,
      source: r.source,
      createdAt: r.created_at
    }));
  }
}
