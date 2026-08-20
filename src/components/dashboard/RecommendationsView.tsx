import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Building2, 
  Pill, 
  PhoneCall, 
  Navigation, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MapPin, 
  Activity, 
  ShieldCheck, 
  Search, 
  Sparkles
} from 'lucide-react';
import { ADDIS_HOSPITALS, ADDIS_PHARMACIES } from '../../data';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../VoiceGuideButton';

export default function RecommendationsView() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<'health' | 'hospitals' | 'pharmacies'>('health');
  const [facilitySearch, setFacilitySearch] = useState('');

  const healthRecommendations = [
    {
      title: 'Teff Injera Proportion Control',
      category: 'Dietary',
      tag: 'Type 2 Diabetes',
      description: 'Prioritize 100% pure black or brown Teff over mixed wheat/rice flour. Limit portion to 1/2 to 3/4 roll per meal to prevent rapid glycemic excursions.',
      action: 'Target fiber: ≥ 15g per meal'
    },
    {
      title: 'Niter Kibbeh (Spiced Butter) & Salt Moderation',
      category: 'Cardiovascular',
      tag: 'Hypertension',
      description: 'Reduce spiced clarified butter in Shiro and Tibs. Replace with cold-pressed olive or sesame oil to prevent blood pressure surges.',
      action: 'Limit sodium: < 1500mg daily'
    },
    {
      title: 'Vegetarian Gomen & Misir Pairing',
      category: 'Metabolic',
      tag: 'Glycemic Stability',
      description: 'Always combine starchy dishes with high-fiber Ethiopian collard greens (Gomen), spiced lentils (Misir), and split peas to slow carbohydrate absorption.',
      action: 'Soluble plant protein balance'
    },
    {
      title: 'Post-Meal Walking in Addis Altitude',
      category: 'Lifestyle',
      tag: 'Insulin Sensitivity',
      description: 'A 15-minute gentle walk around your sub-city (Bole, CMC, Arada) after lunch or dinner activates GLUT-4 glucose transporters without medication adjustments.',
      action: '15-20 min post-meal activity'
    },
    {
      title: 'Hydration & Sugar-Free Ethiopian Coffee',
      category: 'Daily Habit',
      tag: 'Renal & BP Protection',
      description: 'Enjoy traditional Ethiopian Buna (coffee) ceremony without added refined sugars. Drink 2–2.5 liters of clean water daily to assist renal filtration.',
      action: 'Zero refined sugar intake'
    }
  ];

  const filteredHospitals = ADDIS_HOSPITALS.filter(h => 
    h.name.toLowerCase().includes(facilitySearch.toLowerCase()) ||
    h.subcity.toLowerCase().includes(facilitySearch.toLowerCase())
  );

  const filteredPharmacies = ADDIS_PHARMACIES.filter(p => 
    p.name.toLowerCase().includes(facilitySearch.toLowerCase()) ||
    p.subcity.toLowerCase().includes(facilitySearch.toLowerCase())
  );

  const voiceSummary = `Clinical Recommendations for Addis Ababa. For diet, prioritize 100% brown teff and limit butter in Shiro and Tibs. Emergency hospitals Tikur Anbessa, St Pauls, and Kadisco have active ICU beds available. 24/7 Kenema pharmacies in Arada and Bole have insulin and metformin in stock.`;

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1.5">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Clinical Care Network • Addis Ababa</span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Health, Hospital & 24/7 Pharmacy Recommendations
          </h2>
          <p className="text-xs text-slate-400">
            Personalized medical guidance and verified emergency facilities with live supplies
          </p>
        </div>

        <VoiceGuideButton 
          textToRead={voiceSummary} 
          customLabel="🔊 Read Recommendations" 
        />
      </div>

      {/* 3 SUB-TABS: Health Recs, Emergency Hospitals, 24/7 Pharmacies */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('health')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'health'
              ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/25'
              : 'bg-slate-900/70 text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Clinical Health Guidance</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('hospitals')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'hospitals'
              ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/25'
              : 'bg-slate-900/70 text-slate-400 hover:text-white'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{t.hospitalsTab} ({ADDIS_HOSPITALS.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('pharmacies')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'pharmacies'
              ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/25'
              : 'bg-slate-900/70 text-slate-400 hover:text-white'
          }`}
        >
          <Pill className="w-3.5 h-3.5" />
          <span>{t.pharmaciesTab} ({ADDIS_PHARMACIES.length})</span>
        </button>
      </div>

      {/* TAB 1: CLINICAL HEALTH RECOMMENDATIONS */}
      {activeTab === 'health' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {healthRecommendations.map((rec, idx) => (
            <div
              key={idx}
              className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 flex flex-col justify-between hover:border-emerald-500/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    {rec.tag}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{rec.category}</span>
                </div>
                <h3 className="text-sm font-bold text-white leading-snug">{rec.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{rec.description}</p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {rec.action}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: EMERGENCY HOSPITALS */}
      {activeTab === 'hospitals' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={facilitySearch}
              onChange={(e) => setFacilitySearch(e.target.value)}
              placeholder="Search hospitals by name or sub-city (e.g., Tikur Anbessa, Lideta, Bole)..."
              className="w-full bg-slate-950 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHospitals.map((hosp) => (
              <div
                key={hosp.id}
                className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">{hosp.name}</h4>
                    <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {hosp.subcity} ({hosp.distanceKm} km)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {hosp.etaMins} mins
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">ICU Status:</span>
                    <span className={`font-bold ${hosp.icuAvailable ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {hosp.icuAvailable ? 'ICU Beds Available' : 'No ICU Beds'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Specialty:</span>
                    <span className="text-slate-200">{hosp.emergencySpecialty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hospital Rating:</span>
                    <span className="text-amber-400 font-bold">★ {hosp.rating}/5.0</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`tel:${hosp.phone}`}
                    className="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Facility</span>
                  </a>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(hosp.name + ' Addis Ababa')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 transition-colors"
                    title="Open in GPS Maps"
                  >
                    <Navigation className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 24/7 PHARMACIES */}
      {activeTab === 'pharmacies' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={facilitySearch}
              onChange={(e) => setFacilitySearch(e.target.value)}
              placeholder="Search 24/7 pharmacies (e.g., Kenema, Arada, Bole, Red Cross)..."
              className="w-full bg-slate-950 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPharmacies.map((pharm) => (
              <div
                key={pharm.id}
                className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">{pharm.name}</h4>
                    <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {pharm.subcity} ({pharm.distanceKm} km)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    24/7 Open
                  </span>
                </div>

                {/* Stock Badges */}
                <div className="space-y-1.5 p-2.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Insulin (Human & Glargine):</span>
                    {pharm.insulinInStock ? (
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> In Stock
                      </span>
                    ) : (
                      <span className="font-bold text-rose-400 flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Metformin 500/850mg:</span>
                    {pharm.metforminInStock ? (
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> In Stock
                      </span>
                    ) : (
                      <span className="font-bold text-rose-400 flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">BP Meters & Strips:</span>
                    {pharm.bpMetersInStock ? (
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Available
                      </span>
                    ) : (
                      <span className="font-bold text-rose-400 flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Unavailable
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`tel:${pharm.phone}`}
                    className="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Pharmacy</span>
                  </a>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(pharm.name + ' Addis Ababa')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 transition-colors"
                    title="Open in GPS Maps"
                  >
                    <Navigation className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
