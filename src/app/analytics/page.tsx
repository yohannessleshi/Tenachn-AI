'use client';

import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  Legend, 
  ReferenceLine 
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  Share2, 
  FileSpreadsheet, 
  Activity,
  HeartPulse,
  Flame,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';
import { ANALYTICS_7_DAYS } from '../../data';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../../components/VoiceGuideButton';
import HealthScoreGauge from '../../components/HealthScoreGauge';
import NavigationControls from '../../components/NavigationControls';
import ThemeSelector from '../../components/ThemeSelector';

export default function AnalyticsPage() {
  const { language, t, navigateTo } = useApp();

  const [timeRange, setTimeRange] = useState('7d');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Overall calculations
  const avgGlucose = Math.round(
    ANALYTICS_7_DAYS.reduce((acc, curr) => acc + curr.glucoseLevel, 0) / ANALYTICS_7_DAYS.length
  );
  const avgCalories = Math.round(
    ANALYTICS_7_DAYS.reduce((acc, curr) => acc + curr.caloricIntake, 0) / ANALYTICS_7_DAYS.length
  );
  const compliantDays = ANALYTICS_7_DAYS.filter(d => d.compliant).length;

  const handleDownloadPDF = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const analyticsSummaryVoice = `7-Day Clinical Ledger for Abebe Bikila. Your average fasting glucose is ${avgGlucose} milligrams per deciliter, with 6 out of 7 compliant days. 1 glycemic spike was recorded on Thursday following a high carb meal. Overall Addis health score is 85 out of 100.`;

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>Metabolic Ledger • Ministry of Health Standards</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <BarChart3 className="w-7 h-7 text-emerald-400" />
              {t.navAnalytics}
            </h1>
            <p className="text-xs text-slate-400">
              Continuous 7-day glycemic patterns, calorie thresholds, and dietary adherence in Addis Ababa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <VoiceGuideButton 
              textToRead={analyticsSummaryVoice} 
              customLabel="🔊 Read 7-Day Trend" 
            />
            <ThemeSelector />
          </div>
        </div>

        {/* TOP METRIC SCORE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              7-Day Avg Glucose
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-white">{avgGlucose}</span>
              <span className="text-xs text-slate-400">mg/dL</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold block mt-1">
              ✓ In Safe Target Zone (70-130)
            </span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Dietary Compliance
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-emerald-400">86%</span>
              <span className="text-xs text-slate-400">({compliantDays}/7 Days)</span>
            </div>
            <span className="text-[10px] text-slate-300 font-medium block mt-1">
              1 moderate spike recorded
            </span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Average Daily Intake
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-white">{avgCalories}</span>
              <span className="text-xs text-slate-400">kcal / day</span>
            </div>
            <span className="text-[10px] text-teal-400 font-bold block mt-1">
              Target Ceiling: 2,000 kcal
            </span>
          </div>

          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Clinical Export
            </span>
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="mt-2 w-full bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF / CSV</span>
            </button>
            {downloadSuccess && (
              <span className="text-[9px] text-emerald-400 font-bold block text-center mt-1">
                ✓ Report Generated for Doctor
              </span>
            )}
          </div>

        </div>

        {/* CHARTS CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* GLUCOSE SPIKE GRAPH (lg:col-span-7) */}
          <div className="lg:col-span-7 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  7-Day Fasting Glucose Curve (mg/dL)
                </h3>
                <p className="text-[11px] text-slate-400">Continuous morning fasting glucose trend line</p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Safe Upper Limit: 140 mg/dL
              </span>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ANALYTICS_7_DAYS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[80, 200]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <ReferenceLine y={140} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Elevated Risk (140+)', fill: '#ef4444', fontSize: 10, position: 'insideTopRight' }} />
                  <Line 
                    type="monotone" 
                    dataKey="glucoseLevel" 
                    name="Glucose (mg/dL)" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ fill: '#10b981', r: 5 }}
                    activeDot={{ r: 8, stroke: '#ffffff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl flex items-start gap-2.5 text-xs text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <div>
                <span className="font-bold uppercase block text-[10px]">Thursday Glucose Surge (168 mg/dL):</span>
                Associated with high sugar Chechebsa and Kuanta Firfir feast. Recommendation: reduce honey and salt.
              </div>
            </div>
          </div>

          {/* CALORIC INTAKE & CEILING (lg:col-span-5) */}
          <div className="lg:col-span-5 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-amber-400" />
                Caloric Intake vs Threshold
              </h3>
              <p className="text-[11px] text-slate-400">Total daily calories vs 2,000 kcal target</p>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANALYTICS_7_DAYS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 2600]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                  />
                  <ReferenceLine y={2000} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Target 2000', fill: '#f59e0b', fontSize: 10 }} />
                  <Bar dataKey="caloricIntake" name="Calories (kcal)" fill="#14b8a6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Health Score Gauge */}
            <HealthScoreGauge 
              score={85}
              title="Addis Clinical Health Score"
              subtitle="Comparing glycemic stability, compliance, and BP control."
            />
          </div>

        </div>

        {/* STEP NAVIGATION: BACK TO DASHBOARD / NEXT TO TRIAGE */}
        <NavigationControls
          backLabel="← 3. Smart Food Scanner"
          nextLabel="5. Emergency Symptom Triage SOS →"
          onBack={() => navigateTo('/dashboard')}
          onNext={() => navigateTo('/triage')}
        />

      </div>
    </div>
  );
}
