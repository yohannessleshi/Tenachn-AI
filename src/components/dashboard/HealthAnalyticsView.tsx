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
  ReferenceLine 
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  Activity, 
  HeartPulse, 
  Flame 
} from 'lucide-react';
import { ANALYTICS_7_DAYS } from '../../data';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../VoiceGuideButton';

export default function HealthAnalyticsView() {
  const { t } = useApp();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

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

  const analyticsSummaryVoice = `7-Day Clinical Ledger. Your average fasting glucose is ${avgGlucose} mg/dL, with ${compliantDays} out of 7 compliant days. Fasting blood pressure is well-controlled.`;

  return (
    <div className="space-y-6">
      
      {/* Top 4 Metric Summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">7-Day Avg Glucose</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-white">{avgGlucose}</span>
            <span className="text-xs text-slate-400">mg/dL</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Within Target &lt;130</span>
        </div>

        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Avg Daily Intake</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-white">{avgCalories}</span>
            <span className="text-xs text-slate-400">kcal</span>
          </div>
          <span className="text-[10px] text-amber-400 font-medium">Optimal Ethiopian Diet</span>
        </div>

        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Diet Compliance</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-emerald-400">{compliantDays}/7</span>
            <span className="text-xs text-slate-400">Days</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">85% Weekly Adherence</span>
        </div>

        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Blood Pressure Mean</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-black text-sky-400">122/80</span>
            <span className="text-xs text-slate-400">mmHg</span>
          </div>
          <span className="text-[10px] text-sky-400 font-medium">Optimal Normotensive</span>
        </div>
      </div>

      {/* CHARTS CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Fasting Glucose Line Chart */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>7-Day Glucose Trajectory (mg/dL)</span>
              </h3>
              <p className="text-xs text-slate-400">Target Range: 90 - 130 mg/dL</p>
            </div>
            <VoiceGuideButton textToRead={analyticsSummaryVoice} customLabel="🔊 Read" />
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ANALYTICS_7_DAYS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis domain={[80, 200]} stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <ReferenceLine y={130} stroke="#f43f5e" strokeDasharray="4 4" label={{ value: 'Target Max', fill: '#f43f5e', fontSize: 10 }} />
                <Line 
                  type="monotone" 
                  dataKey="glucoseLevel" 
                  name="Fasting Glucose"
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10b981' }}
                  activeDot={{ r: 6, fill: '#34d399' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Caloric Intake Bar Chart */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Daily Calories vs Diabetic Limit</span>
              </h3>
              <p className="text-xs text-slate-400">Daily threshold: 1,800 kcal</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_7_DAYS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#f59e0b' }}
                />
                <ReferenceLine y={1800} stroke="#fbbf24" strokeDasharray="4 4" label={{ value: 'Daily Limit', fill: '#fbbf24', fontSize: 10 }} />
                <Bar dataKey="caloricIntake" name="Calories (kcal)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 7-DAY LOG LEDGER TABLE */}
      <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>7-Day Clinical Ledger & Adherence Record</span>
            </h3>
            <p className="text-xs text-slate-400">
              Verified daily metabolic records adhering to Ethiopian health guidelines
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs shadow-md flex items-center gap-1.5 transition-all self-start sm:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>{downloadSuccess ? 'Report Downloaded!' : 'Export Clinical PDF'}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider font-mono">
                <th className="py-2.5 px-3">Day / Date</th>
                <th className="py-2.5 px-3">Glucose</th>
                <th className="py-2.5 px-3">Calories</th>
                <th className="py-2.5 px-3">Ceiling</th>
                <th className="py-2.5 px-3">Clinical Note</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {ANALYTICS_7_DAYS.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-white">{log.day} ({log.date})</td>
                  <td className="py-3 px-3">
                    <span className={`font-bold ${log.glucoseLevel > 140 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {log.glucoseLevel} mg/dL
                    </span>
                  </td>
                  <td className="py-3 px-3 text-amber-300">{log.caloricIntake} kcal</td>
                  <td className="py-3 px-3 text-slate-400">{log.caloricCeiling} kcal</td>
                  <td className="py-3 px-3 text-slate-300">{log.spikeReason || 'Stable glycemic baseline'}</td>
                  <td className="py-3 px-3 text-right">
                    {log.compliant ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" /> Compliant
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20">
                        <AlertTriangle className="w-3 h-3" /> Spike Alert
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
