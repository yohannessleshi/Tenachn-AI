'use client';

import React, { useState } from 'react';
import { 
  Stethoscope, 
  Users, 
  AlertTriangle, 
  ShieldAlert, 
  Search, 
  PhoneCall, 
  CheckCircle2, 
  Activity, 
  HeartPulse, 
  Building2,
  Ambulance,
  Filter,
  Check,
  X
} from 'lucide-react';
import { ADMIN_PATIENTS, ADMIN_INCIDENTS, ADDIS_HOSPITALS, ADDIS_PHARMACIES } from '../../data';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../../components/VoiceGuideButton';
import NavigationControls from '../../components/NavigationControls';
import ThemeSelector from '../../components/ThemeSelector';

export default function AdminPage() {
  const { language, t, navigateTo } = useApp();

  const [incidents, setIncidents] = useState(ADMIN_INCIDENTS);
  const [patients, setPatients] = useState(ADMIN_PATIENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  const handleResolveIncident = (id: string) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, resolved: true } : inc));
  };

  const filteredIncidents = incidents.filter(inc => {
    const matchesSearch = inc.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inc.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'ALL' || inc.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const voiceAdminText = `Tenachin AI Clinical Command Center. There are currently ${incidents.filter(i => !i.resolved).length} active unresolved clinical incidents in Addis Ababa, including 1 critical glucose spike in Bole subcity.`;

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Ministry of Health • Addis Ababa Clinical Command Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <ShieldAlert className="w-7 h-7 text-emerald-400" />
              {t.navAdmin}
            </h1>
            <p className="text-xs text-slate-400">
              Live chronic disease telemetry, automated glycemic alarm dispatch, and pharmacy stock monitoring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <VoiceGuideButton 
              textToRead={voiceAdminText} 
              customLabel="🔊 Read System Status" 
            />
            <ThemeSelector />
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Active Monitored Patients
            </span>
            <span className="text-2xl font-black text-white block mt-1">1,248</span>
            <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">Across 10 Addis Subcities</span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider block">
              Critical Incidents (24h)
            </span>
            <span className="text-2xl font-black text-rose-400 block mt-1">
              {incidents.filter(i => !i.resolved).length} Unresolved
            </span>
            <span className="text-[10px] text-slate-400 font-medium block mt-0.5">Automated triage dispatched</span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
              Average Cohort Glycemia
            </span>
            <span className="text-2xl font-black text-white block mt-1">122 mg/dL</span>
            <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">84% in target range</span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider block">
              24/7 Pharmacies Online
            </span>
            <span className="text-2xl font-black text-white block mt-1">5 Verified</span>
            <span className="text-[10px] text-teal-400 font-bold block mt-0.5">Insulin Stock: 100% Ready</span>
          </div>
        </div>

        {/* INCIDENT DISPATCH QUEUE */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Live Incident Dispatch & Crisis Stream
              </h3>
              <p className="text-[11px] text-slate-400">Real-time alerts triggered by high glycemic meals or BP surges</p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient or subcity..."
                className="bg-slate-950/60 border border-white/10 rounded-xl py-1.5 px-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredIncidents.map((inc) => (
              <div
                key={inc.id}
                className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 transition-all ${
                  inc.resolved
                    ? 'bg-slate-950/30 border-white/5 opacity-60'
                    : inc.severity === 'CRITICAL'
                    ? 'bg-rose-500/10 border-rose-500/40 shadow-md'
                    : 'bg-amber-500/10 border-amber-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-xl border shrink-0 ${
                    inc.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border-rose-500/40' : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  }`}>
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-white">{inc.patientName} ({inc.patientId})</h4>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold border border-white/10">
                        {inc.location}
                      </span>
                      <span className="text-[10px] text-slate-400">• {inc.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-200">{inc.issue}</p>
                    <span className="text-[10px] text-slate-400">Profile: {inc.diseaseProfile}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!inc.resolved ? (
                    <>
                      <a
                        href="tel:+251911234567"
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 border border-white/10"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Call Patient</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleResolveIncident(inc.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-xs flex items-center gap-1.5 shadow-sm"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Resolve</span>
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Incident Resolved
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PATIENT REGISTRY TABLE */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                Addis Ababa Chronic Patient Registry
              </h3>
              <p className="text-[11px] text-slate-400">Registry of patients with active food scanner & vitals logging</p>
            </div>
            <span className="text-xs font-bold text-emerald-400">{patients.length} Enrolled Profiles</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-[10px] uppercase tracking-wider">
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-3">Subcity</th>
                  <th className="py-2.5 px-3">Conditions</th>
                  <th className="py-2.5 px-3">Glucose / BP</th>
                  <th className="py-2.5 px-3">Last Logged Meal</th>
                  <th className="py-2.5 px-3">Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {patients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-950/40 transition-colors">
                    <td className="py-3 px-3">
                      <p className="font-bold text-white">{p.name}</p>
                      <p className="text-[10px] text-slate-400">{p.id} • {p.phone}</p>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{p.location}</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        {p.conditions.map((c, i) => (
                          <span key={i} className="text-[9px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/10">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-3 font-semibold">
                      <span className={p.fastingGlucoseMgDl && p.fastingGlucoseMgDl > 140 ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                        {p.fastingGlucoseMgDl} mg/dL
                      </span>
                      <span className="text-slate-400 text-[10px] block">
                        BP: {p.bloodPressureSystolic}/{p.bloodPressureDiastolic} mmHg
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-300 max-w-[160px] truncate">
                      {p.lastMeal || 'Injera with Misir'}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`font-black ${p.complianceRating >= 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {p.complianceRating}%
                      </span>
                      <span className="text-[10px] text-slate-400 block">🔥 {p.streakDays}d streak</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* NAVIGATION: BACK TO TRIAGE */}
        <NavigationControls
          backLabel="← 5. Emergency Symptom Triage SOS"
          showNext={false}
          onBack={() => navigateTo('/triage')}
        />

      </div>
    </div>
  );
}
