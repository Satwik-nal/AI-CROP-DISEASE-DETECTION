# AgriVision AI — AI Crop Disease Detection and Advisory System 🌾🌱

An advanced, full-stack precision agriculture application designed to diagnose plant pathology from leaf imagery, forecast meteorological disease risk, and provide farmers with actionable organic and chemical advisory protocols.

---

## 🌟 Key Features

1. **🌿 Multi-Modal Pathology Diagnostic Studio**
   - **File Upload & Drag-and-Drop**: Supports high-resolution JPG, PNG, and WebP leaf photos.
   - **Real-Time Live Camera Capture**: Direct webcam/mobile camera capture with on-screen framing guidelines.
   - **1-Click Sample Leaf Presets**: Instant demonstration with pre-calibrated specimens (Tomato Late Blight, Potato Early Blight, Corn Common Rust, Rice Blast, Apple Scab, Healthy Bell Pepper).
   - **Visual Pathogen Heatmap**: Dual-view toggle displaying original leaf specimen vs. **Grad-CAM attention heatmap** and infected region bounding boxes.

2. **🧪 Comprehensive Advisory & Treatment Engine**
   - **Organic & Biological Remedies**: Eco-friendly bio-fungicides (*Trichoderma viride*, *Bacillus subtilis*, cold-pressed neem formulations).
   - **Chemical Treatments & PHI Alerts**: Specific certified fungicides (Mancozeb, Ridomil Gold, Chlorothalonil, Propiconazole) with strict Pre-Harvest Interval (PHI) safety alerts.
   - **Preventative Cultural Controls**: Drip irrigation management, canopy airflow pruning, 3-year Solanaceae crop rotation.
   - **⚖️ Interactive Chemical Dosage Calculator**: Calibrate knapsack (15L) or tractor sprayers to dynamically calculate the exact grams/milliliters required.

3. **🌦️ Weather-Based Disease Risk Forecaster**
   - Outbreak risk matrix calculating fungal spore escalation based on ambient temperature, relative humidity (>80%), and precipitation probability.
   - Location switcher (Punjab, Maharashtra, UP Gangetic Plain, Andhra Paddy Zone, Himachal Apple Belt, California Valley).
   - Interactive microclimate simulation sliders.

4. **🤖 Dr. Kisan — Senior AI Agronomist Chatbot**
   - Agricultural Q&A powered by Google Gemini and a specialized agronomic rule-engine.
   - **Voice Input**: Web Speech API speech-to-text recognition for hands-free farmer queries.
   - Context-aware answers tailored to the currently diagnosed crop specimen.

5. **🔊 Multilingual Support & Audio Reader**
   - **7 Languages Supported**: English, हिन्दी (Hindi), ਪੰਜਾਬੀ (Punjabi), తెలుగు (Telugu), தமிழ் (Tamil), বাংলা (Bengali), and Español (Spanish).
   - **Voice Text-to-Speech**: In-browser audio synthesis to read the diagnostic summary aloud.

6. **📄 Official PDF Diagnostic Report Generator**
   - 1-Click generation of a downloadable, printable PDF report containing crop metadata, pathogen details, organic/chemical treatment matrix, sprayer dosage, and digital certification.

7. **⚡ Dual Inference Architecture**
   - **Hybrid Simulation Engine**: 100% offline-ready, instant demonstration with accurate agricultural knowledge.
   - **Live Gemini 1.5 Flash Vision Multimodal API**: Optional configuration in Settings to diagnose live photos of any crop leaf.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24)
- **npm** or **yarn**

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
fsd/
├── index.html                   # HTML entry with agricultural fonts & meta
├── package.json                 # Project dependencies (React 18, Tailwind, Lucide, jsPDF)
├── tailwind.config.js           # Agriculture color theme palette
├── vite.config.js               # Vite bundler configuration (port 3000)
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # Main application state & orchestration
    ├── index.css                # Tailwind directives & scanner animations
    ├── data/
    │   ├── cropDiseases.js      # Plant pathology dataset & weather risk matrix
    │   └── translations.js      # 7-language localization dictionary
    ├── services/
    │   ├── geminiService.js     # Gemini 1.5 Flash Vision API & Agronomist chatbot service
    │   └── pdfReportGenerator.js# jsPDF diagnostic report builder
    └── components/
        ├── Navbar.jsx           # Responsive header, language switch & hotline
        ├── HeroSection.jsx      # High-impact statistics & quick start
        ├── DetectionStudio.jsx  # Drag/drop, camera, sample presets & laser scanner
        ├── DiagnosisResult.jsx  # Disease summary, Grad-CAM toggle & voice reader
        ├── AdvisoryPanel.jsx    # Organic/chemical tabs & sprayer dosage calculator
        ├── WeatherRiskAdvisory.jsx # Real-time weather pathogen risk forecaster
        ├── AgronomistChat.jsx   # Dr. Kisan chatbot with voice recognition
        ├── ScanHistory.jsx      # LocalStorage-backed field inspection diary
        └── SettingsModal.jsx    # Gemini API key & confidence settings
```

---

## 🌾 Supported Crops & Diseases (Sample Set)

| Crop | Disease / Condition | Pathogen | Severity |
| :--- | :--- | :--- | :--- |
| **Tomato** | Late Blight | *Phytophthora infestans* | Severe |
| **Potato** | Early Blight | *Alternaria solani* | Moderate |
| **Corn (Maize)** | Common Rust | *Puccinia sorghi* | Moderate |
| **Rice (Paddy)** | Rice Blast | *Magnaporthe oryzae* | Severe |
| **Apple** | Apple Scab | *Venturia inaequalis* | Moderate |
| **Bell Pepper** | Healthy Crop | Normal flora | None (Healthy) |

---

## 🛡️ License & Disclaimer
This application is created for Full Stack Precision Agriculture development and educational purposes. Always verify chemical pesticide recommendations with local certified agricultural extension officers.
