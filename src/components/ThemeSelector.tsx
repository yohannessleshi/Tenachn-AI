import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe, Palette, Volume2, VolumeX } from 'lucide-react';
import { Language } from '../i18n/translations';
import { ThemeType } from '../types';

export default function ThemeSelector() {
  const { language, setLanguage, theme, setTheme, isSpeaking, stopSpeaking, t } = useApp();

  return (
    <div className="flex items-center flex-wrap gap-2 text-xs">
      
      {/* Language Switcher */}
      <div className="flex items-center bg-slate-900/80 border border-white/10 rounded-xl p-1 shadow-sm">
        <Globe className="w-3.5 h-3.5 text-emerald-400 ml-1.5 mr-1 shrink-0" />
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2 py-1 rounded-lg font-bold transition-all ${
              language === 'en'
                ? 'bg-emerald-500 text-gray-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('am')}
            className={`px-2 py-1 rounded-lg font-bold transition-all ${
              language === 'am'
                ? 'bg-emerald-500 text-gray-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            አማ
          </button>
          <button
            type="button"
            onClick={() => setLanguage('om')}
            className={`px-2 py-1 rounded-lg font-bold transition-all ${
              language === 'om'
                ? 'bg-emerald-500 text-gray-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Oro
          </button>
        </div>
      </div>

      {/* Theme Switcher (Available on all screens) */}
      <div className="flex items-center bg-slate-900/80 border border-white/10 rounded-xl p-1 shadow-sm">
        <Palette className="w-3.5 h-3.5 text-amber-400 ml-1.5 mr-1 shrink-0" />
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as ThemeType)}
          aria-label={t.themeLabel}
          className="bg-transparent text-slate-200 text-xs font-bold py-1 px-1 rounded-lg focus:outline-none cursor-pointer"
        >
          <option value="dark" className="bg-slate-900 text-white">🌙 Dark</option>
          <option value="midnight" className="bg-slate-900 text-white">🌌 Midnight</option>
          <option value="light" className="bg-white text-slate-900">☀️ Light</option>
          <option value="high-contrast" className="bg-black text-yellow-300">👁️ Contrast</option>
        </select>
      </div>

      {/* Stop speaking audio button if active */}
      {isSpeaking && (
        <button
          type="button"
          onClick={stopSpeaking}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-bold animate-pulse"
        >
          <VolumeX className="w-3.5 h-3.5" />
          <span>{t.voiceStop}</span>
        </button>
      )}

    </div>
  );
}
