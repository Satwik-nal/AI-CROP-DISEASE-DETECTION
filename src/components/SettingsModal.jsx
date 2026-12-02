import React, { useState, useEffect } from 'react';
import { 
  X, 
  Key, 
  Cpu, 
  ShieldCheck, 
  ExternalLink, 
  Sliders, 
  Save, 
  Info,
  Sparkles
} from 'lucide-react';

export default function SettingsModal({ 
  isOpen, 
  onClose, 
  userApiKey, 
  onSaveApiKey, 
  t 
}) {
  const [keyInput, setKeyInput] = useState(userApiKey || '');
  const [threshold, setThreshold] = useState(85);

  useEffect(() => {
    setKeyInput(userApiKey || '');
  }, [userApiKey, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(keyInput.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-700 to-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Cpu className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">{t.settingsTitle}</h3>
              <p className="text-xs text-emerald-200">Vision Model Configuration & Keys</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Gemini API Key Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                <Key className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                {t.geminiKeyLabel}
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center space-x-1"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder={t.geminiKeyPlaceholder}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
            
            <p className="text-xs text-slate-500 leading-relaxed">
              * Stored securely in your browser's local memory (or loaded from `.env.local`). When provided, allows diagnosing ANY custom fruit, vegetable, or crop photo via Gemini 3.5 Flash Vision. If blank, our Colab MobileNetV2 &amp; local database engine operates seamlessly.
            </p>
          </div>

          {/* Inference Mode Indicator */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Active Inference Engine:</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                keyInput.length > 15
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}>
                {keyInput.length > 15 ? 'Gemini 3.5 Flash Multimodal' : 'Colab + Hybrid Engine'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {keyInput.length > 15
                ? 'Cloud-accelerated computer vision diagnosing arbitrary real-world leaves with full taxonomy.'
                : 'Offline-ready agricultural classifier with instant disease-pathogen matching and treatment plans.'}
            </p>
          </div>

          {/* Confidence Filter Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center">
                <Sliders className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Confidence Acceptance Threshold
              </span>
              <span className="text-emerald-600 font-mono">{threshold}%</span>
            </div>
            <input
              type="range"
              min="70"
              max="99"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400">
              Filters predictions below this probability threshold to prevent false disease positives.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-200/70 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 flex items-center space-x-1.5 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{t.saveSettings}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
