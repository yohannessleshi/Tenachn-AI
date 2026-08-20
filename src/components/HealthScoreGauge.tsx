import React from 'react';
import { Activity, ShieldCheck, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface HealthScoreGaugeProps {
  score: number; // 0-100
  title?: string;
  subtitle?: string;
  rank?: number;
  totalPeers?: number;
}

export default function HealthScoreGauge({
  score,
  title = 'Health Condition Score',
  subtitle = 'Comparing diabetic & BP control vs Addis Ababa clinical cohort',
  rank = 3,
  totalPeers = 240
}: HealthScoreGaugeProps) {
  // Score interpretation
  const getScoreStatus = (val: number) => {
    if (val >= 85) return { label: 'Optimal Control', color: 'text-emerald-400', stroke: '#10b981', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
    if (val >= 70) return { label: 'Good Stability', color: 'text-teal-400', stroke: '#14b8a6', bg: 'bg-teal-500/10', border: 'border-teal-500/30' };
    if (val >= 50) return { label: 'Moderate Risk', color: 'text-amber-400', stroke: '#f59e0b', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
    return { label: 'Critical Intervention Needed', color: 'text-rose-400', stroke: '#ef4444', bg: 'bg-rose-500/10', border: 'border-rose-500/30' };
  };

  const status = getScoreStatus(score);
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`backdrop-blur-md rounded-2xl p-5 border shadow-xl ${status.bg} ${status.border} space-y-4`}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
            Addis Ababa Cohort Index
          </span>
          <h4 className="text-sm font-extrabold text-white">{title}</h4>
        </div>
        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${status.bg} ${status.border} ${status.color}`}>
          {status.label}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 pt-1">
        {/* Circular SVG Gauge */}
        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#1e293b"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke={status.stroke}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-white leading-none">{score}</span>
            <span className="text-[9px] text-slate-400 font-semibold">/100</span>
          </div>
        </div>

        {/* Breakdown comparison metrics */}
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-[11px]">Peer Standing:</span>
            <span className="text-emerald-400 font-extrabold">Top 12% (Rank #{rank} of {totalPeers})</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-[11px]">Fasting Glucose:</span>
            <span className="text-white font-bold">118 mg/dL (Target &lt;120)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-[11px]">Blood Pressure:</span>
            <span className="text-white font-bold">128/82 mmHg (Controlled)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-[11px]">Logging Streak:</span>
            <span className="text-amber-400 font-bold">🔥 6 Days Active</span>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-300 leading-snug border-t border-white/10 pt-2.5">
        {subtitle}
      </p>
    </div>
  );
}
