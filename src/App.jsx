import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { TRANSLATIONS } from './data/translations';
import { CROP_DISEASES, generateDynamicCropProfile } from './data/cropDiseases';
import { diagnoseCropLeaf } from './services/geminiService';

// Components
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DetectionStudio from './components/DetectionStudio';
import DiagnosisResult from './components/DiagnosisResult';
import AdvisoryPanel from './components/AdvisoryPanel';
import AgroAgenciesMap from './components/AgroAgenciesMap';
import WeatherRiskAdvisory from './components/WeatherRiskAdvisory';
import AgronomistChat from './components/AgronomistChat';
import ScanHistory from './components/ScanHistory';
import SettingsModal from './components/SettingsModal';

export default function App() {
  const [currentLang, setCurrentLang] = useState('en');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('agrivision_dark_mode');
    if (saved !== null) {
      return JSON.parse(saved);
    }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }

    return false;
  });
  const [userApiKey, setUserApiKey] = useState(() => localStorage.getItem('agrivision_gemini_api_key') || '');
  const [currentDiagnosis, setCurrentDiagnosis] = useState(CROP_DISEASES[0]); // Start with rich initial diagnosis (Tomato Late Blight)
  const [selectedPresetId, setSelectedPresetId] = useState('tomato-late-blight');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeSection, setActiveSection] = useState('scanner');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('agrivision_scan_history');
      return saved ? JSON.parse(saved) : [
        {
          ...CROP_DISEASES[0],
          timestamp: Date.now() - 3600000 * 2
        },
        {
          ...CROP_DISEASES[1],
          timestamp: Date.now() - 3600000 * 24
        }
      ];
    } catch {
      return [];
    }
  });

  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  // Apply dark mode class to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkMode);
    root.style.colorScheme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('agrivision_dark_mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('agrivision_scan_history', JSON.stringify(history));
    } catch (err) {
      console.warn('Could not save history to localStorage:', err);
    }
  }, [history]);

  // Handle Save API key
  const handleSaveApiKey = (newKey) => {
    setUserApiKey(newKey);
    localStorage.setItem('agrivision_gemini_api_key', newKey);
  };

  // Perform Analysis
  const handleAnalyze = async (imageSrc, presetId = null, metadata = {}) => {
    setIsAnalyzing(true);
    try {
      const result = await diagnoseCropLeaf(imageSrc, userApiKey, presetId, metadata);
      setCurrentDiagnosis(result);

      // Trigger celebration if plant is healthy!
      if (result.isHealthy) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      }

      // Add to audit history
      const newRecord = {
        ...result,
        timestamp: Date.now()
      };
      setHistory(prev => [newRecord, ...prev.slice(0, 19)]); // keep last 20 scans

      // Smooth scroll down to diagnosis result
      setTimeout(() => {
        const el = document.getElementById('advisory');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 500);

    } catch (err) {
      console.error('Diagnosis failed:', err);
      alert('Diagnostic analysis error. Please check your image or try another sample.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectSamplePreset = (presetId) => {
    setSelectedPresetId(presetId);
    if (!presetId) return; // Don't trigger if preset is just being cleared for upload
    const found = CROP_DISEASES.find(d => d.id === presetId);
    if (found) {
      handleAnalyze(found.sampleImage, presetId);
    }
  };

  const handleSelectHistoricalRecord = (record) => {
    setCurrentDiagnosis(record);
    setSelectedPresetId(record.id);
    const el = document.getElementById('advisory');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear all historical crop scans from this device?')) {
      setHistory([]);
      localStorage.removeItem('agrivision_scan_history');
    }
  };

  const handleScrollToScanner = () => {
    const el = document.getElementById('scanner');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSwitchCrop = (newCropName) => {
    const cropKey = newCropName.toLowerCase().split(' ')[0].replace(/[^a-z]/g, '');
    const matchingProfiles = CROP_DISEASES.filter(d => d.crop.toLowerCase().includes(cropKey));
    let newProfile = null;

    if (matchingProfiles.length > 0) {
      newProfile = currentDiagnosis?.isHealthy
        ? (matchingProfiles.find(d => d.isHealthy) || matchingProfiles[0])
        : (matchingProfiles.find(d => !d.isHealthy) || matchingProfiles[0]);
    } else {
      newProfile = generateDynamicCropProfile(newCropName, currentDiagnosis?.isHealthy ? 'Healthy' : 'Diseased');
    }

    if (newProfile) {
      setCurrentDiagnosis(prev => ({
        ...newProfile,
        sampleImage: prev?.sampleImage || newProfile.sampleImage,
        source: prev?.source || 'HYBRID_ENGINE'
      }));
    }
  };

  const handleAskAgronomist = (diag) => {
    const el = document.getElementById('chatbot');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col selection:bg-emerald-500 selection:text-white transition-colors duration-300">
      
      {/* Navigation */}
      <Navbar
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        t={t}
        onOpenSettings={() => setIsSettingsOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        hasApiKey={userApiKey.length > 15}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(prev => !prev)}
      />

      {/* Hero Header */}
      <HeroSection
        t={t}
        onScrollToScanner={handleScrollToScanner}
        onSelectPreset={handleSelectSamplePreset}
      />

      {/* Main Content Area */}
      <main className="flex-1 space-y-12 dark:bg-slate-950">
        
        {/* Detection Studio (Input, Camera & Scanner) */}
        <DetectionStudio
          t={t}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          currentDiagnosis={currentDiagnosis}
          onSelectSamplePreset={handleSelectSamplePreset}
          selectedPresetId={selectedPresetId}
        />

        {/* Diagnostic Result Bulletin */}
        {currentDiagnosis && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <DiagnosisResult
              diagnosis={currentDiagnosis}
              t={t}
              currentLang={currentLang}
              onAskAgronomist={handleAskAgronomist}
              onSwitchCrop={handleSwitchCrop}
            />
          </div>
        )}

        {/* Advisory Panel (Organic, Chemical & Dosage Calculator) */}
        {currentDiagnosis && (
          <AdvisoryPanel
            diagnosis={currentDiagnosis}
            t={t}
          />
        )}

        {/* Nearby Agro-Agencies Map & Prescription Slip */}
        {currentDiagnosis && (
          <AgroAgenciesMap
            diagnosis={currentDiagnosis}
            t={t}
          />
        )}

        {/* Weather-based Risk Warning & Outbreak Forecaster */}
        <WeatherRiskAdvisory
          t={t}
        />

        {/* Interactive Dr. Kisan Agronomist Chatbot */}
        <AgronomistChat
          currentDiagnosis={currentDiagnosis}
          t={t}
          userApiKey={userApiKey}
          currentLang={currentLang}
        />

        {/* Audit Scan History */}
        <ScanHistory
          history={history}
          onSelectHistoricalRecord={handleSelectHistoricalRecord}
          onClearHistory={handleClearHistory}
          t={t}
        />

      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userApiKey={userApiKey}
        onSaveApiKey={handleSaveApiKey}
        t={t}
      />

      {/* Professional Agricultural Footer */}
      <footer className="mt-20 bg-slate-900 text-slate-400 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-white font-bold text-lg">
                <span className="text-emerald-400">🌱</span>
                <span>{t.appTitle}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Autonomous Computer Vision and Multimodal Advisory System for precision crop health management.
              </p>
              <div className="text-xs text-emerald-400 font-semibold">
                Kisan Helpline: 1800-180-1551 (Toll Free)
              </div>
            </div>


            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Agricultural Disclaimer</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Diagnostic predictions are generated for educational and decision-support guidance. Verify high-risk chemical treatments with your local agricultural extension service or certified agronomist before large-scale application.
              </p>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>© {new Date().getFullYear()} AgriVision AI Systems. Built for Full Stack AI Precision Agriculture.</p>
            <p className="mt-2 sm:mt-0">Precision Agronomy • Zero Crop Loss</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
