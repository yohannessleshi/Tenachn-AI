'use client';

import React, { useState } from 'react';
import { 
  Shield, 
  HeartPulse, 
  User, 
  Lock, 
  Stethoscope, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Phone,
  KeyRound
} from 'lucide-react';
import NavigationControls from '../../components/NavigationControls';

interface LoginPageProps {
  onNavigate?: (route: string) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState<'patient' | 'admin'>('patient');
  
  // Patient Form State
  const [patientIdentifier, setPatientIdentifier] = useState('+251 91 123 4567');
  const [patientPassword, setPatientPassword] = useState('••••••••••••');
  const [rememberPatient, setRememberPatient] = useState(true);

  // Admin Form State
  const [adminLicense, setAdminLicense] = useState('ETH-MED-89421');
  const [adminPassword, setAdminPassword] = useState('••••••••••••');
  const [department, setDepartment] = useState('Tikur Anbessa Hospital - Endocrinology');

  const [loading, setLoading] = useState(false);

  const handlePatientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onNavigate) onNavigate('/dashboard');
    }, 600);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onNavigate) onNavigate('/admin');
    }, 600);
  };

  const fillPatientDemo = () => {
    setPatientIdentifier('+251 91 123 4567');
    setPatientPassword('Tenachin2026!');
  };

  const fillAdminDemo = () => {
    setAdminLicense('ETH-MED-89421');
    setAdminPassword('ClinicalAdmin2026!');
  };

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-hidden font-sans">
      {/* Background ambient radial glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT COLUMN: BRANDING VISUALS & TAGLINE */}
        <div className="lg:col-span-6 space-y-6 lg:pr-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Addis Ababa Health Tech Portal • ጤናችን AI</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <HeartPulse className="w-7 h-7 text-gray-950" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Tenachin AI
                </h1>
                <p className="text-xs text-emerald-400 font-medium tracking-widest uppercase">
                  Our Health AI • ጤናችን
                </p>
              </div>
            </div>

            <p className="text-xl sm:text-2xl font-bold text-slate-200 leading-snug">
              Personalized Preventative Healthcare Guard for Ethiopia
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Managing Type 2 Diabetes & Hypertension with hyper-local Ethiopian dish nutrition tracking, AI glycemic spike prediction, and instant emergency triage across Addis Ababa hospitals.
            </p>
          </div>

          {/* Key Feature Highlights */}
          <div className="space-y-3 pt-2">
            {[
              'Hyper-local Ethiopian nutrition tracking (Injera, Misir Wat, Shiro, Doro Wat)',
              'Live Glycemic Spike & Blood Pressure risk alerts for chronic illness',
              'Integrated emergency SOS & hospital routing to Black Lion & St. Paul\'s',
              'Encrypted patient records for clinical admin overview'
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Verification Badge */}
          <div className="pt-4 flex items-center gap-3 border-t border-white/10">
            <div className="w-8 h-8 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">HIPAA & MOH Standard Compliant</p>
              <p className="text-[11px] text-slate-400">256-Bit Encrypted Healthcare Node • Addis Ababa, ET</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE LOGIN FORM CARD */}
        <div className="lg:col-span-6">
          <div className="backdrop-blur-md bg-slate-900/70 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            
            {/* View Switcher Tabs */}
            <div className="flex bg-slate-950/80 p-1 rounded-xl border border-white/10 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('patient')}
                className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'patient'
                    ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Patient View</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'admin'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                <span>Clinical Admin Portal</span>
              </button>
            </div>

            {/* TAB 1: PATIENT LOGIN FORM */}
            {activeTab === 'patient' && (
              <form onSubmit={handlePatientSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address or Phone (+251)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={patientIdentifier}
                      onChange={(e) => setPatientIdentifier(e.target.value)}
                      placeholder="+251 91 123 4567 or user@tenachin.et"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-medium text-slate-300">
                      Password
                    </label>
                    <a href="#forgot" className="text-[11px] text-emerald-400 hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={patientPassword}
                      onChange={(e) => setPatientPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberPatient}
                      onChange={(e) => setRememberPatient(e.target.checked)}
                      className="rounded bg-slate-950 border-white/20 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-xs text-slate-300">Remember this device</span>
                  </label>

                  <button
                    type="button"
                    onClick={fillPatientDemo}
                    className="text-xs text-slate-400 hover:text-emerald-400 underline decoration-dotted"
                  >
                    Load Demo Patient
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  <span>{loading ? 'Authenticating Patient...' : 'Sign In as Patient'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-slate-400 pt-3">
                  First time on Tenachin AI?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('/onboard')}
                    className="text-emerald-400 font-semibold hover:underline"
                  >
                    Start Onboarding Wizard
                  </button>
                </p>
              </form>
            )}

            {/* TAB 2: CLINICAL ADMIN PORTAL FORM */}
            {activeTab === 'admin' && (
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Clinical License ID / Practitioner Code
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={adminLicense}
                      onChange={(e) => setAdminLicense(e.target.value)}
                      placeholder="e.g. ETH-MED-89421"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Hospital / Clinical Department
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
                    >
                      <option value="Tikur Anbessa Hospital - Endocrinology">
                        Tikur Anbessa (Black Lion) Hospital - Endocrinology
                      </option>
                      <option value="St. Paul's Hospital - Emergency Triage">
                        St. Paul's Hospital - Emergency Triage
                      </option>
                      <option value="Silk Road General Hospital - Internal Medicine">
                        Silk Road General Hospital - Internal Medicine
                      </option>
                      <option value="Yekatit 12 Hospital - Diabetes Care Unit">
                        Yekatit 12 Hospital - Diabetes Care Unit
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Administrator Security Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-rose-400 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Authorized Personnel Only
                  </span>

                  <button
                    type="button"
                    onClick={fillAdminDemo}
                    className="text-xs text-slate-400 hover:text-rose-400 underline decoration-dotted"
                  >
                    Load Demo Admin Credentials
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-rose-500 hover:bg-rose-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-rose-500/25 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  <span>{loading ? 'Verifying Credentials...' : 'Sign In as Clinical Admin'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="pt-2">
              <NavigationControls
                showBack={false}
                nextLabel="Skip to Dashboard (Page 2)"
                onNext={() => onNavigate && onNavigate('/dashboard')}
              />
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
