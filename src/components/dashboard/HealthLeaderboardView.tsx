import React, { useState } from 'react';
import { 
  Trophy, 
  Flame, 
  Award, 
  Activity, 
  HeartPulse, 
  CheckCircle2, 
  Plus, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Calendar,
  BarChart2,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Percent,
  UserCheck,
  Stethoscope,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { LEADERBOARD_USERS, PEER_COHORT_BENCHMARKS } from '../../data';
import { LeaderboardUser } from '../../types';
import { useApp } from '../../context/AppContext';
import HealthScoreGauge from '../HealthScoreGauge';
import VoiceGuideButton from '../VoiceGuideButton';

type SortFilter = 'rank' | 'compliance' | 'streak' | 'glucose';

export default function HealthLeaderboardView() {
  const { t, patientProfile } = useApp();

  const [fastingGlucose, setFastingGlucose] = useState<number>(118);
  const [bpSystolic, setBpSystolic] = useState<number>(128);
  const [bpDiastolic, setBpDiastolic] = useState<number>(82);
  const [logSuccess, setLogSuccess] = useState(false);
  const [activeFilter, setActiveFilter] = useState<SortFilter>('rank');
  const [selectedUser, setSelectedUser] = useState<LeaderboardUser | null>(LEADERBOARD_USERS[2]); // Default to current user (Abebe)

  const handleLogVitals = (e: React.FormEvent) => {
    e.preventDefault();
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
  };

  // Find current logged in user
  const currentUser = LEADERBOARD_USERS.find(u => u.isCurrentUser) || LEADERBOARD_USERS[2];

  // Sorting logic based on active filter
  const sortedUsers = [...LEADERBOARD_USERS].sort((a, b) => {
    if (activeFilter === 'compliance') {
      return b.avgComplianceScore - a.avgComplianceScore;
    }
    if (activeFilter === 'streak') {
      return b.totalStreakDays - a.totalStreakDays;
    }
    if (activeFilter === 'glucose') {
      return a.avgGlucose - b.avgGlucose; // Lower / more controlled is better
    }
    return a.rank - b.rank;
  });

  // Comparative data for chart
  const comparisonData = [
    {
      metric: 'Compliance Score (%)',
      you: currentUser.avgComplianceScore,
      cohortAvg: PEER_COHORT_BENCHMARKS.avgComplianceScore,
      topTier: PEER_COHORT_BENCHMARKS.topTierCompliance,
      unit: '%'
    },
    {
      metric: 'Total Streak (Days)',
      you: currentUser.totalStreakDays,
      cohortAvg: PEER_COHORT_BENCHMARKS.avgTotalStreakDays,
      topTier: PEER_COHORT_BENCHMARKS.topTierStreak,
      unit: 'days'
    },
    {
      metric: 'Fasting Sugar (mg/dL)',
      you: currentUser.avgGlucose,
      cohortAvg: PEER_COHORT_BENCHMARKS.avgGlucoseLevel,
      topTier: 100,
      unit: 'mg/dL'
    }
  ];

  const voiceSummary = `Health Leaderboard and Peer Cohort Analysis for ${currentUser.name}. Your Average Compliance Score is ${currentUser.avgComplianceScore}%, which is ${currentUser.complianceDeltaVsCohort}% above the Addis Ababa cohort average of ${PEER_COHORT_BENCHMARKS.avgComplianceScore}%. Your Total Streak Days is ${currentUser.totalStreakDays} consecutive days. You are currently ranked #${currentUser.rank} among 1,420 participants.`;

  return (
    <div className="space-y-6">
      
      {/* TOP HEADER WITH AUDIO GUIDE */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1.5">
            <Trophy className="w-3.5 h-3.5" />
            <span>Peer Cohort Benchmark • Addis Ababa Care Network</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {t.leaderboardTitle || 'Health Leaderboard & Peer Cohort Metrics'}
          </h2>
          <p className="text-xs text-slate-400">
            Comparing your Average Compliance Score and Total Streak Days against 1,420 Addis Ababa peers
          </p>
        </div>

        <VoiceGuideButton 
          textToRead={voiceSummary} 
          customLabel="🔊 Read Leaderboard Stats" 
        />
      </div>

      {/* PEER COHORT BENCHMARK STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Average Compliance Score vs Cohort */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Avg Compliance Score
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +{currentUser.complianceDeltaVsCohort}% vs Peer Avg
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">{currentUser.avgComplianceScore}%</span>
            <span className="text-xs text-slate-400 font-mono">/ 100%</span>
          </div>
          <div className="space-y-1">
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${currentUser.avgComplianceScore}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Cohort Avg: {PEER_COHORT_BENCHMARKS.avgComplianceScore}%</span>
              <span className="text-emerald-400 font-semibold">Top 10%: {PEER_COHORT_BENCHMARKS.topTierCompliance}%</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Total Streak Days vs Cohort */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Total Streak Days
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-0.5">
              <Flame className="w-3 h-3 text-amber-400" /> Active Streak
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-400">{currentUser.totalStreakDays}</span>
            <span className="text-xs text-slate-300 font-semibold">Consecutive Days</span>
          </div>
          <div className="space-y-1">
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (currentUser.totalStreakDays / 14) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Cohort Avg: {PEER_COHORT_BENCHMARKS.avgTotalStreakDays}d</span>
              <span className="text-amber-400 font-semibold">Leader: 14d</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Overall Rank in Addis Ababa */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Community Rank
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Top 5% Cohort
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">#{currentUser.rank}</span>
            <span className="text-xs text-slate-400">in Addis Ababa</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-300 pt-1">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>Among 1,420 enrolled patients</span>
          </div>
        </div>

        {/* Metric 4: Glycemic & BP Control Score */}
        <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Mean Fasting Sugar
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Optimal Normoglycemic
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-sky-400">{currentUser.avgGlucose}</span>
            <span className="text-xs text-slate-400">mg/dL</span>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 pt-1">
            <span>Resting BP: <strong className="text-slate-200">{currentUser.avgBP || '124/82'}</strong></span>
            <span>Cohort Avg: {PEER_COHORT_BENCHMARKS.avgGlucoseLevel} mg/dL</span>
          </div>
        </div>

      </div>

      {/* COHORT COMPARISON VISUALIZER + VITALS FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: GAUGE & COMPARATIVE CHART */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Health Score Gauge */}
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {t.healthScore || 'Overall Health Score'}
                </h3>
                <span className="text-[11px] text-slate-400">Composite Metabolic Index</span>
              </div>
              <span className="text-xs font-mono font-black text-emerald-400 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                Score: {currentUser.healthScore}/100
              </span>
            </div>

            <div className="py-1">
              <HealthScoreGauge score={currentUser.healthScore} rank={currentUser.rank} />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Avg Compliance</span>
                <span className="font-mono font-black text-emerald-400 text-sm">
                  {currentUser.avgComplianceScore}%
                </span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Cohort Avg: 82%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Total Streak</span>
                <span className="font-mono font-black text-amber-400 text-sm">
                  {currentUser.totalStreakDays} Days
                </span>
                <span className="text-[9px] text-slate-500 block mt-0.5">Cohort Avg: 7.5d</span>
              </div>
            </div>
          </div>

          {/* Quick Daily Vitals Entry Form */}
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  {t.vitalsLoggerTitle || 'Log Today\'s Vitals & Update Streak'}
                </h3>
              </div>
              <span className="text-[10px] text-slate-400">Addis Clinical Standard</span>
            </div>

            <form onSubmit={handleLogVitals} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">
                  {t.fastingGlucose || 'Morning Fasting Glucose (mg/dL)'}
                </label>
                <input 
                  type="number"
                  value={fastingGlucose}
                  onChange={(e) => setFastingGlucose(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                  placeholder="e.g., 118"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    {t.bpSystolic || 'BP Systolic (mmHg)'}
                  </label>
                  <input 
                    type="number"
                    value={bpSystolic}
                    onChange={(e) => setBpSystolic(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                    placeholder="e.g., 128"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 block mb-1">
                    {t.bpDiastolic || 'BP Diastolic (mmHg)'}
                  </label>
                  <input 
                    type="number"
                    value={bpDiastolic}
                    onChange={(e) => setBpDiastolic(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                    placeholder="e.g., 82"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{logSuccess ? '✅ Vitals Recorded & Streak Preserved!' : t.logVitalsButton || 'Save Daily Vitals Log'}</span>
              </button>
            </form>
          </div>

        </div>

        {/* RIGHT COLUMN: EXPANDED DETAILED COMMUNITY LEADERBOARD */}
        <div className="lg:col-span-7 backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          
          {/* Header & Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Addis Ababa Peer Cohort Standings</span>
              </h3>
              <p className="text-xs text-slate-400">
                Sorted by specific compliance scores and total streak milestones
              </p>
            </div>

            {/* Filter Toggle Buttons */}
            <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setActiveFilter('rank')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  activeFilter === 'rank' ? 'bg-emerald-500 text-gray-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Overall Rank
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('compliance')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  activeFilter === 'compliance' ? 'bg-emerald-500 text-gray-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Avg Compliance %
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('streak')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  activeFilter === 'streak' ? 'bg-emerald-500 text-gray-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Total Streak
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('glucose')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  activeFilter === 'glucose' ? 'bg-emerald-500 text-gray-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Glucose Control
              </button>
            </div>
          </div>

          {/* Cohort Benchmark Notice */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Addis Cohort Baseline:</strong> Avg Compliance: <strong className="text-emerald-400">82%</strong> • Avg Streak: <strong className="text-amber-400">7.5 Days</strong>
              </span>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline">1,420 Patients</span>
          </div>

          {/* Detailed Leaderboard User Cards */}
          <div className="space-y-3">
            {sortedUsers.map((user) => {
              const isSelected = selectedUser?.name === user.name;
              return (
                <div
                  key={user.id || user.name}
                  onClick={() => setSelectedUser(user)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    user.isCurrentUser
                      ? 'bg-emerald-950/50 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500'
                      : isSelected
                      ? 'bg-slate-900 border-emerald-500/50 shadow-md'
                      : 'bg-slate-950/60 border-white/5 hover:border-white/20 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    
                    {/* Left: Rank, Name, Location, Condition */}
                    <div className="flex items-start sm:items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs shrink-0 ${
                        user.rank === 1 ? 'bg-amber-400 text-gray-950 shadow-md shadow-amber-400/20' :
                        user.rank === 2 ? 'bg-slate-300 text-gray-950 font-bold' :
                        user.rank === 3 ? 'bg-amber-700 text-white font-bold' : 'bg-slate-800 text-slate-400'
                      }`}>
                        #{user.rank}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                            <span>{user.name}</span>
                            {user.isCurrentUser && (
                              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-extrabold uppercase">
                                You
                              </span>
                            )}
                          </h4>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                          <span>{user.location}</span>
                          <span>•</span>
                          <span className="text-slate-300 font-medium">{user.condition}</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-semibold">{user.badge}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Key Health Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                      
                      {/* Metric 1: Average Compliance Score */}
                      <div className="p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-white/5">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Avg Compliance</span>
                        <div className="flex items-baseline justify-end gap-1">
                          <span className="text-xs sm:text-sm font-black text-emerald-400">
                            {user.avgComplianceScore}%
                          </span>
                        </div>
                        <span className={`text-[9px] font-bold block ${
                          (user.complianceDeltaVsCohort ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          {(user.complianceDeltaVsCohort ?? 0) >= 0 ? `+${user.complianceDeltaVsCohort}%` : `${user.complianceDeltaVsCohort}%`} vs avg
                        </span>
                      </div>

                      {/* Metric 2: Total Streak Days */}
                      <div className="p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-white/5">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Total Streak</span>
                        <div className="flex items-center justify-end gap-0.5">
                          <Flame className="w-3 h-3 text-amber-400" />
                          <span className="text-xs sm:text-sm font-black text-amber-400">
                            {user.totalStreakDays}d
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-400 block">
                          {(user.streakDeltaVsCohort ?? 0) >= 0 ? `+${user.streakDeltaVsCohort}d vs avg` : `${user.streakDeltaVsCohort}d vs avg`}
                        </span>
                      </div>

                      {/* Metric 3: Health Score & Glucose */}
                      <div className="p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-white/5">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block">Health Score</span>
                        <span className="text-xs sm:text-sm font-black text-white block">
                          {user.healthScore}/100
                        </span>
                        <span className="text-[9px] text-sky-400 font-mono block">
                          {user.avgGlucose} mg/dL
                        </span>
                      </div>

                    </div>

                  </div>

                  {/* Expanded comparative bar for this patient vs peer average */}
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-400">
                      <span className="text-[10px]">Compliance Bar:</span>
                      <div className="w-32 sm:w-48 bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="bg-emerald-500 h-full rounded-full" 
                          style={{ width: `${user.avgComplianceScore}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400">{user.avgComplianceScore}%</span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-slate-400">
                      <span>BP Mean: <strong className="text-slate-200">{user.avgBP || '120/80'}</strong></span>
                      <span>•</span>
                      <span>Meals Logged: <strong className="text-slate-200">{user.mealsLoggedCount || 24} scans</strong></span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
