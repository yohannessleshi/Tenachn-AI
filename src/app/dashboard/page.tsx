'use client';

import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  MessageSquareHeart, 
  Trophy, 
  BarChart3, 
  HeartHandshake, 
  LayoutDashboard, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Flame, 
  ChevronRight,
  Stethoscope
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../../components/VoiceGuideButton';
import ThemeSelector from '../../components/ThemeSelector';
import NavigationControls from '../../components/NavigationControls';

// 5 Sub-View Components
import FoodScannerView from '../../components/dashboard/FoodScannerView';
import SymptomChatbotView from '../../components/dashboard/SymptomChatbotView';
import HealthLeaderboardView from '../../components/dashboard/HealthLeaderboardView';
import HealthAnalyticsView from '../../components/dashboard/HealthAnalyticsView';
import RecommendationsView from '../../components/dashboard/RecommendationsView';
import TasksView from '../../components/dashboard/TasksView';

interface DashboardPageProps {
  onNavigate?: (route: string) => void;
}

export type DashboardSection = 'scanner' | 'chatbot' | 'leaderboard' | 'analytics' | 'recommendations' | 'overview';

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { language, t, navigateTo, patientProfile } = useApp();
  const [activeSection, setActiveSection] = useState<DashboardSection>('scanner');

  const navSections = [
    {
      id: 'scanner' as DashboardSection,
      label: t.dashTabScanner || '1. Food Scanner',
      subtitle: 'Scan meals, glycemic risk, recent history',
      icon: UtensilsCrossed,
      badge: 'Vision AI',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    },
    {
      id: 'chatbot' as DashboardSection,
      label: t.dashTabChatbot || '2. AI Symptom Chatbot',
      subtitle: '24/7 symptom triage & emergency SOS',
      icon: MessageSquareHeart,
      badge: 'Live Triage',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30'
    },
    {
      id: 'leaderboard' as DashboardSection,
      label: t.dashTabLeaderboard || '3. Health Leaderboard',
      subtitle: 'Rank, score gauge, streak, peer cohort',
      icon: Trophy,
      badge: '#2 Addis',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
    },
    {
      id: 'analytics' as DashboardSection,
      label: t.dashTabAnalytics || '4. Health Analytics',
      subtitle: '7-day glucose & BP trend charts',
      icon: BarChart3,
      badge: '7D Ledger',
      badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/30'
    },
    {
      id: 'recommendations' as DashboardSection,
      label: t.dashTabRecommendations || '5. Health, Hospital & Pharmacy Recs',
      subtitle: 'Diet rules, ICU beds & medicine stock',
      icon: HeartHandshake,
      badge: 'Addis Network',
      badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30'
    }
    ,
    {
      id: 'tasks' as DashboardSection,
      label: '6. Tasks',
      subtitle: 'Daily patient tasks & meds',
      icon: Activity,
      badge: 'Today',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    }
  ];

  return (
    <div className="min-h-screen p-3 sm:p-5 lg:p-7 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Page 2 • Tenachin Chronic Care Command Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
              <LayoutDashboard className="w-7 h-7 text-emerald-400" />
              <span>Dashboard</span>
            </h1>
            <p className="text-xs text-slate-400">
              Personalized for {patientProfile.name} • {patientProfile.age} yrs • {patientProfile.condition} ({patientProfile.subCity}, Addis Ababa)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <VoiceGuideButton 
              textToRead={`Tenachin Health Dashboard for ${patientProfile.name}. Choose from the 5 navigation sections on the left: 1, Food Scanner. 2, AI Symptom Chatbot. 3, Health Leaderboard. 4, Health Analytics. 5, Health, Hospital and Pharmacy Recommendations.`}
              customLabel="🔊 Read Dashboard Overview"
            />
            <ThemeSelector />
          </div>
        </div>

        {/* MAIN DASHBOARD LAYOUT: LEFT SIDEBAR NAVIGATION + RIGHT CONTENT WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT SIDEBAR NAVIGATION (Contains the 5 core dashboard features) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="backdrop-blur-md bg-slate-900/70 border border-white/10 rounded-2xl p-4 shadow-xl space-y-3 sticky top-4">
              
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-black text-slate-300 uppercase tracking-wider">
                  Dashboard Modules
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">5 Sections</span>
              </div>

              {/* 5 Left Navigation Buttons */}
              <nav className="space-y-2">
                {navSections.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSection(sec.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-2 group ${
                        isActive
                          ? 'bg-emerald-950/80 border-emerald-500 shadow-md shadow-emerald-500/20 ring-1 ring-emerald-500'
                          : 'bg-slate-950/50 border-white/5 hover:border-emerald-500/40 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive ? 'bg-emerald-500 text-gray-950 font-black' : 'bg-slate-800 text-slate-300 group-hover:text-emerald-400'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className={`text-xs font-bold block truncate ${
                            isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                          }`}>
                            {sec.label}
                          </span>
                          <span className="text-[10px] text-slate-400 block truncate mt-0.5">
                            {sec.subtitle}
                          </span>
                        </div>
                      </div>

                      <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border shrink-0 ${sec.badgeColor}`}>
                        {sec.badge}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Quick Patient Snapshot in Sidebar */}
              <div className="pt-3 border-t border-white/10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Quick Patient Vitals
                </span>
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Fasting Sugar</span>
                    <span className="font-mono font-black text-emerald-400">118 mg/dL</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Resting BP</span>
                    <span className="font-mono font-black text-sky-400">128/82</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT WORKSPACE AREA (Displays the selected module) */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Active Section Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900/50 border border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Active View:</span>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold">
                  {navSections.find(s => s.id === activeSection)?.label}
                </span>
              </div>

              {/* Quick tabs bar for mobile & quick switching */}
              <div className="flex items-center gap-1 overflow-x-auto">
                {navSections.map(sec => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSection(sec.id)}
                    className={`text-[11px] px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap ${
                      activeSection === sec.id
                        ? 'bg-emerald-500 text-gray-950'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {sec.label.split('.')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* RENDER ACTIVE MODULE COMPONENT */}
            {activeSection === 'scanner' && (
              <div id="section-food-scanner">
                <FoodScannerView />
              </div>
            )}

            {activeSection === 'chatbot' && (
              <div id="section-symptom-chatbot">
                <SymptomChatbotView />
              </div>
            )}

            {activeSection === 'leaderboard' && (
              <div id="section-health-leaderboard">
                <HealthLeaderboardView />
              </div>
            )}

            {activeSection === 'analytics' && (
              <div id="section-health-analytics">
                <HealthAnalyticsView />
              </div>
            )}

            {activeSection === 'recommendations' && (
              <div id="section-recommendations">
                <RecommendationsView />
              </div>
            )}

            {activeSection === 'tasks' && (
              <div id="section-tasks">
                <TasksView />
              </div>
            )}

            {/* BOTTOM NAVIGATION CONTROLS */}
            <div className="pt-4 border-t border-white/10">
              <NavigationControls
                showBack={true}
                backLabel="Back to Login (Page 1)"
                onBack={() => onNavigate ? onNavigate('/login') : navigateTo('/login')}
                nextLabel="Next: View Clinical Admin (Page 3)"
                onNext={() => onNavigate ? onNavigate('/admin') : navigateTo('/admin')}
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
