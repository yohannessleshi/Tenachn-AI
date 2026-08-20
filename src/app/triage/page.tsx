'use client';

import React, { useState } from 'react';
import { 
  MessageSquareHeart, 
  Send, 
  PhoneCall, 
  Navigation, 
  ShieldAlert, 
  AlertTriangle, 
  Building2, 
  Pill, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MapPin, 
  Ambulance, 
  Mic, 
  Volume2, 
  Activity,
  HeartCrack,
  Search
} from 'lucide-react';
import { ADDIS_HOSPITALS, ADDIS_PHARMACIES } from '../../data';
import { ChatMessage, HospitalFacility, PharmacyFacility } from '../../types';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../../components/VoiceGuideButton';
import NavigationControls from '../../components/NavigationControls';
import ThemeSelector from '../../components/ThemeSelector';

export default function TriagePage() {
  const { language, t, navigateTo, speakText } = useApp();

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: language === 'am' 
        ? "ሰላም አበበ። የሚሰማዎትን ማንኛውንም የህመም ስሜት ወይም የስኳር / የደም ግፊት ልኬት ይንገሩኝ። የአዲስ አበባ ድንገተኛ ህክምና ረዳትዎ ነኝ።"
        : language === 'om'
        ? "Nagaa Abebe. Mallattoo isinitti dhaga'amu ykn lakkoofsa sukkaaraa/dhiibbaa dhiigaa naaf himaa. Ani gargaaraa balaa Finfinneetidha."
        : "Hello Abebe. Please describe any symptoms or share your current glucose / blood pressure readings. I am ready to triage your condition across the Addis Ababa emergency network.",
      timestamp: 'Just now'
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'hospitals' | 'pharmacies'>('hospitals');
  const [facilitySearch, setFacilitySearch] = useState('');

  // Quick symptom presets
  const quickSymptoms = [
    { label: 'Severe Dizziness & Sweating (Hypoglycemia risk)', text: 'I am experiencing severe dizziness, cold sweating, shaking hands, and lightheadedness after skipping breakfast.' },
    { label: 'Pounding Headache & Blurred Vision (BP Crisis)', text: 'Pounding occipital headache, blurred vision, and high blood pressure reading of 165/100 mmHg.' },
    { label: 'Extreme Thirst & Sweet Breath (Hyperglycemia / DKA)', text: 'Excessive thirst, frequent urination, dry mouth, and nausea with blood sugar over 260 mg/dL.' },
    { label: 'Chest Pressure & Shortness of Breath', text: 'Chest tightness, difficulty catching breath, and left arm numbness.' }
  ];

  // Send message to Gemini Triage API
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/triage-symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          patientHistory: 'Type 2 Diabetes & Hypertension',
          language
        })
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        emergencyCard: {
          level: data.emergencyLevel || 'HIGH',
          condition: data.detectedCondition || 'Potential Glycemic/Hypertensive Complication',
          urgentAction: data.urgentAction || 'Seek clinical evaluation immediately.',
          recommendedFacility: ADDIS_HOSPITALS[0],
          recommendedPharmacy: ADDIS_PHARMACIES[0]
        }
      };

      setMessages(prev => [...prev, aiMsg]);

      // Automatically speak emergency audio for visually impaired users if urgent
      if (data.audioGuideText) {
        speakText(data.audioGuideText);
      }
    } catch (err) {
      console.error('Triage error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter hospitals and pharmacies
  const filteredHospitals = ADDIS_HOSPITALS.filter(h => 
    h.name.toLowerCase().includes(facilitySearch.toLowerCase()) || 
    h.subcity.toLowerCase().includes(facilitySearch.toLowerCase())
  );

  const filteredPharmacies = ADDIS_PHARMACIES.filter(p => 
    p.name.toLowerCase().includes(facilitySearch.toLowerCase()) || 
    p.subcity.toLowerCase().includes(facilitySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Addis Ababa Emergency Clinical Network</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <MessageSquareHeart className="w-7 h-7 text-rose-400" />
              {t.triageTitle}
            </h1>
            <p className="text-xs text-slate-400">
              {t.triageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ThemeSelector />
          </div>
        </div>

        {/* SOS RED ALERT EMERGENCY BUTTON BANNER */}
        <div className="bg-gradient-to-r from-rose-900/60 via-red-950/60 to-slate-900/80 border-2 border-rose-500/60 rounded-2xl p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0 animate-pulse">
              <Ambulance className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                IMMEDIATE EMERGENCY DISPATCH (907 / Red Cross Ambulance)
              </h3>
              <p className="text-xs text-rose-200">
                Direct priority ambulance route to Tikur Anbessa (Black Lion) or St. Paul\'s ICU.
              </p>
            </div>
          </div>

          <a
            href="tel:907"
            className="w-full sm:w-auto bg-rose-500 hover:bg-rose-400 text-gray-950 font-black py-3 px-6 rounded-xl shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 text-sm transition-all transform hover:scale-105"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{t.dispatchAmbulance}</span>
          </a>
        </div>

        {/* MAIN DUAL-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN A: AI SYMPTOMS TRIAGE CHATBOT (lg:col-span-7) */}
          <div className="lg:col-span-7 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col h-[700px]">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  AI Clinical Triage Assistant
                </span>
              </div>
              <VoiceGuideButton 
                textToRead={messages[messages.length - 1]?.text} 
                customLabel="🔊 Read Last Response" 
              />
            </div>

            {/* Chat message stream */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl p-4 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-emerald-500 text-gray-950 font-bold rounded-tr-none'
                        : 'bg-slate-950/80 text-slate-200 border border-white/10 rounded-tl-none shadow-md'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className={`text-[9px] block mt-1.5 ${msg.sender === 'user' ? 'text-emerald-950 font-semibold' : 'text-slate-500'}`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Urgent Clinical Action Card */}
                  {msg.emergencyCard && (
                    <div className="mt-3 max-w-[95%] w-full rounded-2xl p-4 bg-rose-500/10 border-2 border-rose-500/40 shadow-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-rose-500 text-gray-950 uppercase tracking-wide">
                          LEVEL: {msg.emergencyCard.level}
                        </span>
                        <span className="text-xs font-extrabold text-rose-400">
                          {msg.emergencyCard.condition}
                        </span>
                      </div>

                      <div className="bg-slate-950/70 p-3 rounded-xl border border-white/10 text-xs text-slate-200">
                        <span className="text-[10px] text-amber-400 font-bold uppercase block mb-1">
                          Immediate Protocol:
                        </span>
                        {msg.emergencyCard.urgentAction}
                      </div>

                      {/* Recommended Hospital & Pharmacy preview */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-900 p-2.5 rounded-xl border border-white/10">
                          <span className="text-[10px] text-slate-400 block uppercase">Recommended Hospital:</span>
                          <span className="text-xs font-bold text-white block truncate">
                            {msg.emergencyCard.recommendedFacility?.name || 'Black Lion Hospital'}
                          </span>
                          <span className="text-[10px] text-emerald-400">
                            {msg.emergencyCard.recommendedFacility?.etaMins || 8} mins away • ICU Ready
                          </span>
                        </div>

                        <div className="bg-slate-900 p-2.5 rounded-xl border border-white/10">
                          <span className="text-[10px] text-slate-400 block uppercase">24/7 Pharmacy (Insulin In Stock):</span>
                          <span className="text-xs font-bold text-white block truncate">
                            {msg.emergencyCard.recommendedPharmacy?.name || 'Kenema Pharmacy Branch #1'}
                          </span>
                          <span className="text-[10px] text-emerald-400">
                            {msg.emergencyCard.recommendedPharmacy?.etaMins || 6} mins away • Open 24h
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-slate-400 italic bg-slate-950/60 p-3 rounded-xl w-fit">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>AI analyzing symptoms & matching Addis healthcare resources...</span>
                </div>
              )}
            </div>

            {/* Quick Symptom Chips */}
            <div className="pt-3 border-t border-white/10 mb-3">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">
                {t.quickSymptomsLabel}
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                {quickSymptoms.map((qs, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSendMessage(qs.text)}
                    className="text-[10px] bg-slate-950/60 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/40 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg transition-all text-left"
                  >
                    {qs.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input & Voice Dictation for Blind Users */}
            <div className="flex items-center gap-2">
              <VoiceGuideButton
                allowVoiceInput
                onVoiceInputResult={(transcript) => handleSendMessage(transcript)}
              />

              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t.chatPlaceholder}
                className="flex-1 bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:border-emerald-500"
              />

              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={loading || !inputMessage.trim()}
                aria-label="Send message"
                className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black p-2.5 rounded-xl transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* COLUMN B: ADDIS ABABA EMERGENCY HOSPITALS & PHARMACIES RADAR (lg:col-span-5) */}
          <div className="lg:col-span-5 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
            
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                {t.hospitalRadarTitle}
              </h3>
            </div>

            {/* Switchable Tabs: Hospitals vs 24/7 Pharmacies */}
            <div className="flex rounded-xl bg-slate-950/80 p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('hospitals')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'hospitals'
                    ? 'bg-emerald-500 text-gray-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>{t.hospitalsTab} ({ADDIS_HOSPITALS.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('pharmacies')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'pharmacies'
                    ? 'bg-emerald-500 text-gray-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Pill className="w-3.5 h-3.5" />
                <span>{t.pharmaciesTab} ({ADDIS_PHARMACIES.length})</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={facilitySearch}
                onChange={(e) => setFacilitySearch(e.target.value)}
                placeholder="Filter by name or subcity (e.g. Arada, Bole, Gerji)..."
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* TAB CONTENT: HOSPITALS LIST */}
            {activeTab === 'hospitals' ? (
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {filteredHospitals.map((hosp) => (
                  <div
                    key={hosp.id}
                    className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-emerald-500/40 transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-extrabold text-white">
                          {language === 'am' ? (hosp.nameAmharic || hosp.name) : hosp.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{hosp.subcity}</span>
                        </p>
                      </div>

                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${
                        hosp.icuAvailable
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border-white/10'
                      }`}>
                        {hosp.icuAvailable ? `✓ ${t.icuAvailable}` : 'Urgent Care'}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-snug bg-slate-900/80 p-2 rounded-lg border border-white/5">
                      {hosp.emergencySpecialty}
                    </p>

                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="text-[10px] text-emerald-400 font-bold">
                        🚗 {hosp.distanceKm} km • {hosp.etaMins} mins ETA
                      </span>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${hosp.phone}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-[10px] flex items-center gap-1 border border-white/10"
                        >
                          <PhoneCall className="w-3 h-3 text-emerald-400" />
                          <span>{t.callDirect}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => alert(`GPS Route initiated to ${hosp.name} (${hosp.etaMins} mins)`)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-[10px] flex items-center gap-1 shadow-sm"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{t.routeNow}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* TAB CONTENT: PHARMACIES LIST */
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {filteredPharmacies.map((pharm) => (
                  <div
                    key={pharm.id}
                    className="p-4 rounded-xl bg-slate-950/60 border border-white/5 hover:border-emerald-500/40 transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-extrabold text-white">
                          {pharm.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          <span>{pharm.subcity}</span>
                        </p>
                      </div>

                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {pharm.open24Hours ? '24/7 OPEN' : 'Open till 10 PM'}
                      </span>
                    </div>

                    {/* Stock Status Tags */}
                    <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                      <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 ${
                        pharm.insulinInStock ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-slate-900 border-white/5 text-slate-500'
                      }`}>
                        {pharm.insulinInStock ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3" />}
                        <span>Insulin (Regular & NPH)</span>
                      </div>

                      <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 ${
                        pharm.metforminInStock ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-slate-900 border-white/5 text-slate-500'
                      }`}>
                        {pharm.metforminInStock ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3" />}
                        <span>Metformin & Glimepiride</span>
                      </div>

                      <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 ${
                        pharm.glucoseStripsInStock ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-slate-900 border-white/5 text-slate-500'
                      }`}>
                        {pharm.glucoseStripsInStock ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3" />}
                        <span>Glucose Test Strips</span>
                      </div>

                      <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 ${
                        pharm.bpMetersInStock ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-slate-900 border-white/5 text-slate-500'
                      }`}>
                        {pharm.bpMetersInStock ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3" />}
                        <span>Digital BP Monitor</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="text-[10px] text-emerald-400 font-bold">
                        🚗 {pharm.distanceKm} km • {pharm.etaMins} mins
                      </span>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${pharm.phone}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-[10px] flex items-center gap-1 border border-white/10"
                        >
                          <PhoneCall className="w-3 h-3 text-emerald-400" />
                          <span>{t.callDirect}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => alert(`Navigating to ${pharm.name}`)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-[10px] flex items-center gap-1 shadow-sm"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{t.routeNow}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

        {/* STEP NAVIGATION: BACK TO ANALYTICS / NEXT TO ADMIN */}
        <NavigationControls
          backLabel="← 4. Health Analytics Ledger"
          nextLabel="6. Clinical Admin Command Center →"
          onBack={() => navigateTo('/analytics')}
          onNext={() => navigateTo('/admin')}
        />

      </div>
    </div>
  );
}
