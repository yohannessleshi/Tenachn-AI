import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './app/login/page';
import OnboardPage from './app/onboard/page';
import DashboardPage from './app/dashboard/page';
import AnalyticsPage from './app/analytics/page';
import TriagePage from './app/triage/page';
import AdminPage from './app/admin/page';
import ThemeSelector from './components/ThemeSelector';
import { 
  LogIn, 
  UserPlus, 
  LayoutDashboard, 
  BarChart3, 
  MessageSquareHeart, 
  Stethoscope, 
  HeartPulse 
} from 'lucide-react';

function AppContent() {
  const { currentRoute, navigateTo, theme, t } = useApp();

  // Theme styling classes on container
  const getThemeClass = () => {
    switch (theme) {
      case 'midnight':
        return 'bg-[#0b1120] text-slate-100 theme-midnight';
      case 'light':
        return 'bg-slate-100 text-slate-900 theme-light';
      case 'high-contrast':
        return 'bg-black text-yellow-300 theme-high-contrast font-bold';
      case 'dark':
      default:
        return 'bg-[#111827] text-slate-100 theme-dark';
    }
  };

  const navItems = [
    { route: '/login', label: t.navLogin, icon: LogIn },
    { route: '/dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { route: '/analytics', label: t.navAnalytics, icon: BarChart3 },
    { route: '/triage', label: t.navTriage, icon: MessageSquareHeart },
    { route: '/admin', label: t.navAdmin, icon: Stethoscope },
    { route: '/onboard', label: t.navOnboard, icon: UserPlus }
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${getThemeClass()}`}>
      
      {/* GLOBAL TOP NAVIGATION HEADER */}
      <header className="bg-slate-950/90 border-b border-white/10 px-4 py-2.5 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between gap-2">
        <div 
          onClick={() => navigateTo('/dashboard')} 
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-gray-950 font-black shadow-md shadow-emerald-500/20">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <span className="text-sm font-extrabold text-white tracking-tight">{t.appName}</span>
            <span className="text-[10px] text-emerald-400 font-medium block">Addis Ababa Health Tech • ጤናችን</span>
          </div>
        </div>

        {/* Route Quick Bar Tabs */}
        <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-1 max-w-[65vw]">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateTo(item.route)}
                className={`py-1.5 px-2.5 sm:px-3 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{idx + 1}. {item.label}</span>
                <span className="md:hidden">{idx + 1}</span>
              </button>
            );
          })}
        </nav>

        {/* Theme and Language Switcher */}
        <div className="shrink-0">
          <ThemeSelector />
        </div>
      </header>

      {/* ACTIVE PAGE CONTENT */}
      <main className="flex-1">
        {currentRoute === '/login' && <LoginPage onNavigate={navigateTo} />}
        {currentRoute === '/onboard' && <OnboardPage onNavigate={navigateTo} />}
        {currentRoute === '/dashboard' && <DashboardPage onNavigate={navigateTo} />}
        {currentRoute === '/analytics' && <AnalyticsPage onNavigate={navigateTo} />}
        {currentRoute === '/triage' && <TriagePage />}
        {currentRoute === '/admin' && <AdminPage />}
      </main>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
