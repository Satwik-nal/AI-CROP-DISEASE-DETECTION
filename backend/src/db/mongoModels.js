import mongoose from 'mongoose';

const boundingBoxSchema = new mongoose.Schema(
  {
    x: Number,
    y: Number,
    width: Number,
    height: Number,
    label: String
  },
  { _id: false }
);

const cropDiseaseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    modelClassIndex: { type: Number, default: null },
    colabLabel: { type: String, default: null },
    crop: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    diseaseName: { type: String, required: true },
    pathogen: String,
    pathogenType: String,
    severity: String,
    confidence: Number,
    isHealthy: { type: Boolean, default: false },
    sampleImage: String,
    description: String,
    symptoms: [String],
    causes: [String],
    organicRemedy: [String],
    chemicalTreatment: [String],
    preventativeMeasures: [String],
    dosages: {
      sprayerVolumeLiters: Number,
      chemicalGramsPerLiter: Number,
      recommendedChemical: String,
      safetyIntervalDays: Number
    },
    recoveryPeriod: String,
    idealWeatherConditions: {
      temperature: String,
      humidity: String,
      riskLevel: String
    },
    boundingBoxes: [boundingBoxSchema]
  },
  { timestamps: true }
);

const agroAgencySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    badge: String,
    licenseNo: String,
    rating: Number,
    reviewsCount: Number,
    distanceKm: Number,
    address: String,
    phone: String,
    openHours: String,
    isOpenNow: { type: Boolean, default: true },
    hasAgronomistOnsite: { type: Boolean, default: false },
    agronomistName: String,
    paymentMethods: [String],
    medicinesStocked: [String],
    latOffset: Number,
    lngOffset: Number
  },
  { timestamps: true }
);

const scanHistorySchema = new mongoose.Schema(
  {
    diseaseId: String,
    crop: { type: String, required: true },
    category: String,
    diseaseName: { type: String, required: true },
    pathogen: String,
    pathogenType: String,
    severity: String,
    confidence: Number,
    isHealthy: { type: Boolean, default: false },
    source: String,
    colabLabel: String,
    sampleImage: String,
    description: String,
    symptoms: [String],
    causes: [String],
    organicRemedy: [String],
    chemicalTreatment: [String],
    preventativeMeasures: [String],
    dosages: mongoose.Schema.Types.Mixed,
    recoveryPeriod: String,
    idealWeatherConditions: mongoose.Schema.Types.Mixed,
    boundingBoxes: [boundingBoxSchema],
    topPredictions: [mongoose.Schema.Types.Mixed],
    timestamp: { type: Number, required: true, index: true }
  },
  { timestamps: true }
);

const prescriptionSchema = new mongoose.Schema(
  {
    prescriptionCode: { type: String, required: true, unique: true },
    agencyId: String,
    agencyName: String,
    crop: { type: String, required: true },
    diseaseName: { type: String, required: true },
    recommendedChemical: { type: String, required: true },
    dosagePerLiter: Number,
    sprayerVolumeLiters: Number,
    totalGrams: Number,
    safetyIntervalDays: Number,
    farmerPhone: String
  },
  { timestamps: true }
);

const chatMessageSchema = new mongoose.Schema(
  {
    crop: String,
    diseaseName: String,
    language: { type: String, default: 'en' },
    userQuery: { type: String, required: true },
    botReply: { type: String, required: true },
    source: { type: String, default: 'gemini' }
  },
  { timestamps: true }
);

export const CropDiseaseModel = mongoose.models.CropDisease || mongoose.model('CropDisease', cropDiseaseSchema);
export const AgroAgencyModel = mongoose.models.AgroAgency || mongoose.model('AgroAgency', agroAgencySchema);
export const ScanHistoryModel = mongoose.models.ScanHistory || mongoose.model('ScanHistory', scanHistorySchema);
export const PrescriptionModel = mongoose.models.Prescription || mongoose.model('Prescription', prescriptionSchema);
export const ChatMessageModel = mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);
