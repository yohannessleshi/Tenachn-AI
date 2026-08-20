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
  Clock, 
  MapPin, 
  Ambulance, 
  Mic, 
  Volume2, 
  Activity, 
  Sparkles,
  Bot
} from 'lucide-react';
import { ADDIS_HOSPITALS, ADDIS_PHARMACIES } from '../../data';
import { ChatMessage } from '../../types';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../VoiceGuideButton';

export default function SymptomChatbotView() {
  const { language, t } = useApp();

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

  const quickSymptoms = [
    { label: 'Severe Dizziness & Sweating (Hypoglycemia risk)', text: 'I am experiencing severe dizziness, cold sweating, shaking hands, and lightheadedness after skipping breakfast.' },
    { label: 'Pounding Headache & Blurred Vision (BP Crisis)', text: 'Pounding occipital headache, blurred vision, and high blood pressure reading of 165/100 mmHg.' },
    { label: 'Extreme Thirst & High Sugar (DKA Risk)', text: 'Excessive thirst, frequent urination, dry mouth, and blood sugar over 260 mg/dL.' },
    { label: 'Chest Pressure & Shortness of Breath', text: 'Chest tightness, difficulty catching breath, and left arm numbness.' }
  ];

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
    } catch (err) {
      console.error('Triage error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner with SOS Ambulance hotline */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500 flex items-center justify-center text-gray-950 font-black shrink-0 animate-pulse">
            <Ambulance className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Addis Ababa 24/7 Emergency Dispatch
            </h3>
            <p className="text-xs text-rose-200/80">
              For immediate life-threatening events, call 907 (Addis Ambulance) or 920 (Red Cross)
            </p>
          </div>
        </div>
        <a
          href="tel:907"
          className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-gray-950 font-black text-xs shadow-lg shadow-rose-500/25 flex items-center gap-2 shrink-0 transition-transform active:scale-95"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Call 907 Dispatch</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* CHATBOT MAIN CONTAINER */}
        <div className="lg:col-span-8 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col h-[640px]">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{t.triageTitle}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Grounded with Addis Ababa Hospital ICU Beds & Pharmacy Stock
                </p>
              </div>
            </div>

            <VoiceGuideButton 
              textToRead="Addis Ababa Emergency AI Triage. You can describe symptoms or high glucose readings to receive instant clinical guidance."
              customLabel="🔊 Read Intro"
            />
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm space-y-2 ${
                  msg.sender === 'user'
                    ? 'bg-emerald-500 text-gray-950 font-semibold rounded-tr-none'
                    : 'bg-slate-950/80 border border-white/10 text-slate-200 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                  
                  {/* Emergency Triage Card Output */}
                  {msg.emergencyCard && (
                    <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-rose-500/40 text-slate-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-black uppercase">
                          🚨 {msg.emergencyCard.level} RISK ASSESSMENT
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Addis Protocol
                        </span>
                      </div>

                      <div className="text-xs font-bold text-white">
                        {msg.emergencyCard.condition}
                      </div>

                      <p className="text-xs text-amber-300">
                        <strong>Urgent Action:</strong> {msg.emergencyCard.urgentAction}
                      </p>

                      {/* Hospital Link */}
                      {msg.emergencyCard.recommendedFacility && (
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-white/5 space-y-1.5 mt-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-emerald-400 flex items-center gap-1">
                              <Building2 className="w-3.5 h-3.5" />
                              {msg.emergencyCard.recommendedFacility.name}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              ETA {msg.emergencyCard.recommendedFacility.etaMins} mins
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-300">
                            <span>
                              ICU: {msg.emergencyCard.recommendedFacility.icuAvailable ? 'Available' : 'Limited'}
                            </span>
                            <a
                              href={`tel:${msg.emergencyCard.recommendedFacility.phone}`}
                              className="text-emerald-400 font-bold hover:underline flex items-center gap-1"
                            >
                              <PhoneCall className="w-3 h-3" />
                              {msg.emergencyCard.recommendedFacility.phone}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <span className={`text-[9px] block text-right font-mono ${
                    msg.sender === 'user' ? 'text-gray-800' : 'text-slate-500'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-950/60 border border-white/5 text-xs text-slate-400 max-w-[60%]">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                <span>AI Clinical Assistant evaluating clinical risk...</span>
              </div>
            )}
          </div>

          {/* Quick Symptoms Prompt Pills */}
          <div className="py-2 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {t.quickSymptomsLabel}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {quickSymptoms.map((qs, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendMessage(qs.text)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-emerald-400 whitespace-nowrap transition-colors"
                >
                  {qs.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 pt-2 border-t border-white/10"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold transition-all shadow-md disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

        {/* RIGHT SIDE: QUICK ADDIS ABABA EMERGENCY RADAR */}
        <div className="lg:col-span-4 space-y-4">
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Nearby Emergency Centers
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">24/7 Verified</span>
            </div>

            <div className="space-y-2.5">
              {ADDIS_HOSPITALS.slice(0, 3).map((hosp) => (
                <div
                  key={hosp.id}
                  className="p-3 rounded-xl bg-slate-950/60 border border-white/5 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white truncate">{hosp.name}</h4>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                      {hosp.etaMins} mins
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">{hosp.subcity} • {hosp.icuAvailable ? 'ICU Beds Available' : 'Limited Beds'}</p>
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={`tel:${hosp.phone}`}
                      className="text-xs font-bold text-emerald-400 flex items-center gap-1 hover:underline"
                    >
                      <PhoneCall className="w-3 h-3" />
                      {hosp.phone}
                    </a>
                    <span className="text-[10px] text-slate-500">{hosp.distanceKm} km away</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
