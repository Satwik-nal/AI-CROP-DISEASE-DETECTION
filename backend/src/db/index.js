import mongoose from 'mongoose';
import { CROP_DISEASES } from '../../../src/data/cropDiseases.js';
import { AGRO_AGENCIES } from '../../../src/data/agroAgenciesData.js';
import { SqliteDatabase } from './sqliteDb.js';
import {
  CropDiseaseModel,
  AgroAgencyModel,
  ScanHistoryModel,
  PrescriptionModel,
  ChatMessageModel
} from './mongoModels.js';

let activeEngine = 'sqlite';
let sqliteInstance = null;

class MongoDatabaseAdapter {
  async seed(crops, agencies) {
    await Promise.all([
      ...crops.map(c =>
        CropDiseaseModel.findOneAndUpdate({ id: c.id }, c, { upsert: true, new: true })
      ),
      ...agencies.map(a =>
        AgroAgencyModel.findOneAndUpdate({ id: a.id }, a, { upsert: true, new: true })
      )
    ]);
  }

  async getStats() {
    const [crops, agencies, history, prescriptions, chats] = await Promise.all([
      CropDiseaseModel.countDocuments(),
      AgroAgencyModel.countDocuments(),
      ScanHistoryModel.countDocuments(),
      PrescriptionModel.countDocuments(),
      ChatMessageModel.countDocuments()
    ]);
    return { crops, agencies, history, prescriptions, chats };
  }

  async listCrops({ category, crop, search } = {}) {
    const query = {};
    if (category) query.category = new RegExp(`^${category}$`, 'i');
    if (crop) query.crop = new RegExp(crop, 'i');
    if (search) {
      const rx = new RegExp(search, 'i');
      query.$or = [{ crop: rx }, { diseaseName: rx }, { colabLabel: rx }];
    }
    return CropDiseaseModel.find(query).sort({ modelClassIndex: 1, crop: 1 }).lean();
  }

  async getCropById(id) {
    return CropDiseaseModel.findOne({ $or: [{ id }, { colabLabel: id }] }).lean();
  }

  async listAgencies() {
    return AgroAgencyModel.find().sort({ distanceKm: 1 }).lean();
  }

  async listHistory(limit = 20) {
    const rows = await ScanHistoryModel.find().sort({ timestamp: -1 }).limit(limit).lean();
    return rows.map(r => ({ ...r, dbId: String(r._id), id: r.diseaseId || String(r._id) }));
  }

  async addHistory(record) {
    const doc = await ScanHistoryModel.create({
      ...record,
      diseaseId: record.id,
      timestamp: record.timestamp || Date.now()
    });
    const obj = doc.toObject();
    return { ...obj, dbId: String(obj._id), id: obj.diseaseId || String(obj._id) };
  }

  async deleteHistoryItem(dbId) {
    await ScanHistoryModel.findByIdAndDelete(dbId);
  }

  async clearHistory() {
    await ScanHistoryModel.deleteMany({});
  }

  async createPrescription(data) {
    const code = data.prescriptionCode || `RX-${Date.now().toString(36).toUpperCase()}`;
    return PrescriptionModel.findOneAndUpdate(
      { prescriptionCode: code },
      { ...data, prescriptionCode: code },
      { upsert: true, new: true }
    ).lean();
  }

  async listPrescriptions(limit = 20) {
    return PrescriptionModel.find().sort({ createdAt: -1 }).limit(limit).lean();
  }

  async logChat(entry) {
    return ChatMessageModel.create(entry);
  }

  async listChats(limit = 30) {
    return ChatMessageModel.find().sort({ createdAt: -1 }).limit(limit).lean();
  }
}

class DualDatabaseAdapter {
  constructor(mongo, sqlite) {
    this.mongo = mongo;
    this.sqlite = sqlite;
  }

  async seed(crops, agencies) {
    await this.mongo.seed(crops, agencies);
    this.sqlite.seed(crops, agencies);
  }

  async getStats() {
    return this.mongo.getStats();
  }

  async listCrops(filters) {
    return this.mongo.listCrops(filters);
  }

  async getCropById(id) {
    return this.mongo.getCropById(id);
  }

  async listAgencies() {
    return this.mongo.listAgencies();
  }

  async listHistory(limit = 20) {
    return this.mongo.listHistory(limit);
  }

  async addHistory(record) {
    const saved = await this.mongo.addHistory(record);
    try {
      this.sqlite.addHistory({ ...record, timestamp: saved.timestamp });
    } catch (err) {
      console.warn('SQLite mirror addHistory warning:', err.message);
    }
    return saved;
  }

  async deleteHistoryItem(dbId) {
    await this.mongo.deleteHistoryItem(dbId);
    try {
      this.sqlite.deleteHistoryItem(dbId);
    } catch {
      // ignore if Mongo ObjectId doesn't match SQLite integer id
    }
  }

  async clearHistory() {
    await this.mongo.clearHistory();
    this.sqlite.clearHistory();
  }

  async createPrescription(data) {
    const code = data.prescriptionCode || `RX-${Date.now().toString(36).toUpperCase()}`;
    const payload = { ...data, prescriptionCode: code };
    const saved = await this.mongo.createPrescription(payload);
    try {
      this.sqlite.createPrescription(payload);
    } catch (err) {
      console.warn('SQLite mirror createPrescription warning:', err.message);
    }
    return saved;
  }

  async listPrescriptions(limit = 20) {
    return this.mongo.listPrescriptions(limit);
  }

  async logChat(entry) {
    const saved = await this.mongo.logChat(entry);
    try {
      this.sqlite.logChat(entry);
    } catch (err) {
      console.warn('SQLite mirror logChat warning:', err.message);
    }
    return saved;
  }

  async listChats(limit = 30) {
    return this.mongo.listChats(limit);
  }
}

let dbAdapter = null;

export async function initDatabase() {
  const sqlitePath = process.env.SQLITE_DB_PATH || './data/agrivision.db';
  sqliteInstance = new SqliteDatabase(sqlitePath);
  sqliteInstance.seed(CROP_DISEASES, AGRO_AGENCIES);

  const mongoUri = (process.env.MONGO_URI || '').trim();
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
      activeEngine = 'mongodb';
      const mongoAdapter = new MongoDatabaseAdapter();
      const counts = await mongoAdapter.getStats();
      if (counts.crops < CROP_DISEASES.length || counts.agencies < AGRO_AGENCIES.length) {
        await mongoAdapter.seed(CROP_DISEASES, AGRO_AGENCIES);
      }
      dbAdapter = new DualDatabaseAdapter(mongoAdapter, sqliteInstance);
      console.log('Connected to MongoDB DBMS successfully (mirrored to SQLite).');
      return { engine: activeEngine, db: dbAdapter };
    } catch (err) {
      console.warn('MongoDB unavailable, falling back to local SQLite DBMS:', err.message);
    }
  }

  activeEngine = 'sqlite';
  dbAdapter = sqliteInstance;
  console.log(`Connected to SQLite DBMS (${sqliteInstance.dbPath}).`);
  return { engine: activeEngine, db: dbAdapter };
}

export function getDb() {
  if (!dbAdapter) throw new Error('Database not initialized');
  return dbAdapter;
}

export function getDbEngine() {
  return activeEngine;
}
