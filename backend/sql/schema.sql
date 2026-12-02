-- AgriVision AI — Relational DBMS Schema (SQLite / MySQL Compatible)

CREATE TABLE IF NOT EXISTS crop_diseases (
  id TEXT PRIMARY KEY,
  model_class_index INTEGER,
  colab_label TEXT,
  crop TEXT NOT NULL,
  category TEXT NOT NULL,
  disease_name TEXT NOT NULL,
  pathogen TEXT NOT NULL,
  pathogen_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  confidence REAL NOT NULL DEFAULT 95.0,
  is_healthy INTEGER NOT NULL DEFAULT 0,
  sample_image TEXT,
  description TEXT,
  symptoms_json TEXT NOT NULL,
  causes_json TEXT NOT NULL,
  organic_remedy_json TEXT NOT NULL,
  chemical_treatment_json TEXT NOT NULL,
  preventative_measures_json TEXT NOT NULL,
  dosages_json TEXT NOT NULL,
  recovery_period TEXT,
  ideal_weather_json TEXT NOT NULL,
  bounding_boxes_json TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_crop_diseases_crop ON crop_diseases(crop);
CREATE INDEX IF NOT EXISTS idx_crop_diseases_category ON crop_diseases(category);

CREATE TABLE IF NOT EXISTS agro_agencies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  badge TEXT,
  license_no TEXT,
  rating REAL NOT NULL DEFAULT 4.5,
  reviews_count INTEGER NOT NULL DEFAULT 0,
  distance_km REAL NOT NULL DEFAULT 1.0,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  open_hours TEXT,
  is_open_now INTEGER NOT NULL DEFAULT 1,
  has_agronomist_onsite INTEGER NOT NULL DEFAULT 0,
  agronomist_name TEXT,
  payment_methods_json TEXT NOT NULL,
  medicines_stocked_json TEXT NOT NULL,
  lat_offset REAL NOT NULL DEFAULT 0,
  lng_offset REAL NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS scan_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  disease_id TEXT,
  crop TEXT NOT NULL,
  category TEXT,
  disease_name TEXT NOT NULL,
  pathogen TEXT,
  pathogen_type TEXT,
  severity TEXT,
  confidence REAL,
  is_healthy INTEGER NOT NULL DEFAULT 0,
  source TEXT,
  colab_label TEXT,
  sample_image TEXT,
  description TEXT,
  symptoms_json TEXT,
  causes_json TEXT,
  organic_remedy_json TEXT,
  chemical_treatment_json TEXT,
  preventative_measures_json TEXT,
  dosages_json TEXT,
  recovery_period TEXT,
  ideal_weather_json TEXT,
  bounding_boxes_json TEXT,
  top_predictions_json TEXT,
  timestamp INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_scan_history_timestamp ON scan_history(timestamp DESC);

CREATE TABLE IF NOT EXISTS prescriptions (
  prescription_code TEXT PRIMARY KEY,
  agency_id TEXT,
  agency_name TEXT,
  crop TEXT NOT NULL,
  disease_name TEXT NOT NULL,
  recommended_chemical TEXT NOT NULL,
  dosage_per_liter REAL NOT NULL DEFAULT 2.0,
  sprayer_volume_liters REAL NOT NULL DEFAULT 15,
  total_grams REAL NOT NULL DEFAULT 30,
  safety_interval_days INTEGER NOT NULL DEFAULT 7,
  farmer_phone TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agency_id) REFERENCES agro_agencies(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  crop TEXT,
  disease_name TEXT,
  language TEXT DEFAULT 'en',
  user_query TEXT NOT NULL,
  bot_reply TEXT NOT NULL,
  source TEXT DEFAULT 'gemini',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
