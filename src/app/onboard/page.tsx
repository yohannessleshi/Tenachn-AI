'use client';

import React, { useState, useMemo } from 'react';
import { 
  User, 
  Scale, 
  Activity, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  AlertCircle,
  MapPin,
  HeartPulse
} from 'lucide-react';
import { ConditionType } from '../../types';

interface OnboardPageProps {
  onNavigate?: (route: string) => void;
}

export default function OnboardPage({ onNavigate }: OnboardPageProps) {
  const [currentStep, setCurrentStep] = useState<number>(2); // Default Step 2 Active as requested

  // Step 1: Basics
  const [fullName, setFullName] = useState('Abebe Bikila');
  const [gender, setGender] = useState('Male');
  const [subcity, setSubcity] = useState('Yeka, Addis Ababa');

  // Step 2: Body Metrics (Active Controls)
  const [age, setAge] = useState<number>(48);
  const [weightKg, setWeightKg] = useState<number>(82);
  const [heightCm, setHeightCm] = useState<number>(170);

  // Step 3: Medical Profile
  const [selectedConditions, setSelectedConditions] = useState<ConditionType[]>([
    'Type 2 Diabetes',
    'Hypertension'
  ]);

  // Reactive BMI Calculation
  const bmiData = useMemo(() => {
    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      return { value: 0, status: 'Invalid Input', color: 'text-slate-400', bg: 'bg-slate-800' };
    }
    const heightMeters = heightCm / 100;
    const bmiVal = Number((weightKg / (heightMeters * heightMeters)).toFixed(1));

    if (bmiVal < 18.5) {
      return {
        value: bmiVal,
        status: 'Underweight',
        color: 'text-rose-400',
        bg: 'bg-rose-500/10 border-rose-500/30'
      };
    } else if (bmiVal >= 18.5 && bmiVal < 25) {
      return {
        value: bmiVal,
        status: 'Normal Weight',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10 border-emerald-500/30'
      };
    } else if (bmiVal >= 25 && bmiVal < 30) {
      return {
        value: bmiVal,
        status: 'Overweight',
        color: 'text-amber-400',
        bg: 'bg-amber-500/10 border-amber-500/30'
      };
    } else {
      return {
        value: bmiVal,
        status: 'Obese',
        color: 'text-rose-400',
        bg: 'bg-rose-500/10 border-rose-500/30'
      };
    }
  }, [weightKg, heightCm]);

  const toggleCondition = (condition: ConditionType) => {
    if (selectedConditions.includes(condition)) {
      setSelectedConditions(selectedConditions.filter(c => c !== condition));
    } else {
      setSelectedConditions([...selectedConditions, condition]);
    }
  };

  const availableConditions: ConditionType[] = [
    'Type 2 Diabetes',
    'Hypertension',
    'Cardiovascular Illness',
    'Gluten Allergy',
    'Kidney Disease'
  ];

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      if (onNavigate) onNavigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-3xl backdrop-blur-md bg-slate-900/70 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative z-10">
        
        {/* Header Branding */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-gray-950 font-black">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Tenachin AI Onboarding</h1>
              <p className="text-xs text-slate-400">Personalized Clinical Profiling Wizard • ጤናችን</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 border border-white/10 text-emerald-400">
            Step {currentStep} of 3
          </span>
        </div>

        {/* HORIZONTAL PROGRESS TRACKER LINE */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            {/* Connecting Bar */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0" />
            <div 
              className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 z-0 transition-all duration-300" 
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            />

            {/* Step 1 Circle */}
            <div 
              onClick={() => setCurrentStep(1)}
              className={`relative z-10 cursor-pointer flex flex-col items-center gap-2`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                currentStep >= 1 
                  ? 'bg-emerald-500 border-emerald-400 text-gray-950 shadow-md shadow-emerald-500/30' 
                  : 'bg-slate-900 border-slate-700 text-slate-500'
              }`}>
                {currentStep > 1 ? <CheckCircle2 className="w-5 h-5" /> : '1'}
              </div>
              <span className={`text-xs font-medium ${currentStep === 1 ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
                Basics
              </span>
            </div>

            {/* Step 2 Circle [Active] */}
            <div 
              onClick={() => setCurrentStep(2)}
              className={`relative z-10 cursor-pointer flex flex-col items-center gap-2`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                currentStep >= 2 
                  ? 'bg-emerald-500 border-emerald-400 text-gray-950 shadow-md shadow-emerald-500/30 ring-4 ring-emerald-500/20' 
                  : 'bg-slate-900 border-slate-700 text-slate-500'
              }`}>
                {currentStep > 2 ? <CheckCircle2 className="w-5 h-5" /> : '2'}
              </div>
              <span className={`text-xs font-medium ${currentStep === 2 ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
                Body Metrics [Active]
              </span>
            </div>

            {/* Step 3 Circle */}
            <div 
              onClick={() => setCurrentStep(3)}
              className={`relative z-10 cursor-pointer flex flex-col items-center gap-2`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                currentStep === 3 
                  ? 'bg-emerald-500 border-emerald-400 text-gray-950 shadow-md shadow-emerald-500/30' 
                  : 'bg-slate-900 border-slate-700 text-slate-500'
              }`}>
                3
              </div>
              <span className={`text-xs font-medium ${currentStep === 3 ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
                Medical Profile
              </span>
            </div>
          </div>
        </div>

        {/* STEP 1 CONTROLS: BASICS */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-400" />
                Step 1: Patient Basic Information
              </h2>
              <p className="text-xs text-slate-400">Enter your full name and primary residence in Addis Ababa.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                Addis Ababa Subcity Residence
              </label>
              <select
                value={subcity}
                onChange={(e) => setSubcity(e.target.value)}
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Bole, Addis Ababa">Bole Subcity</option>
                <option value="Yeka, Addis Ababa">Yeka Subcity</option>
                <option value="Kirkos, Addis Ababa">Kirkos Subcity</option>
                <option value="Lideta, Addis Ababa">Lideta Subcity</option>
                <option value="Arada, Addis Ababa">Arada Subcity</option>
                <option value="Gullele, Addis Ababa">Gullele Subcity</option>
                <option value="Akaki Kality, Addis Ababa">Akaki Kality Subcity</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 2 CONTROLS: BODY METRICS [ACTIVE STEP] */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-400" />
                Step 2: Active Body Metrics & Real-time BMI
              </h2>
              <p className="text-xs text-slate-400">Adjust your age, weight, and height to compute live BMI status.</p>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Age Input */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10">
                <label className="block text-xs font-medium text-slate-300 mb-2">Age (Years)</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  min={1}
                  max={120}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg py-2 px-3 text-lg font-bold text-white text-center focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Weight Input */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10">
                <label className="block text-xs font-medium text-slate-300 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  min={20}
                  max={250}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg py-2 px-3 text-lg font-bold text-white text-center focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Height Input */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10">
                <label className="block text-xs font-medium text-slate-300 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  min={80}
                  max={230}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg py-2 px-3 text-lg font-bold text-white text-center focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* REACTIVE BMI WIDGET */}
            <div className={`p-5 rounded-2xl border transition-all ${bmiData.bg}`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Activity className={`w-5 h-5 ${bmiData.color}`} />
                    <span className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                      Live Calculated BMI Status
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-white">
                      BMI: {bmiData.value}
                    </span>
                    <span className={`text-base font-bold ${bmiData.color}`}>
                      — {bmiData.status}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-white/10 max-w-xs">
                  <span className="font-semibold text-slate-200 block mb-0.5">Clinical Classification:</span>
                  <span className="text-emerald-400">Normal: 18.5-24.9</span> |{' '}
                  <span className="text-amber-400">Overweight: 25-29.9</span> |{' '}
                  <span className="text-rose-400">Obese: ≥30</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 CONTROLS: MEDICAL PROFILE (CHRONIC CONDITIONS TOGGLES) */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                Step 3: Select Chronic Conditions & Risk Parameters
              </h2>
              <p className="text-xs text-slate-400">
                Tenachin AI tailors Ethiopian food recommendations based on your active conditions.
              </p>
            </div>

            {/* Selectable Pill-Shaped Toggle Buttons */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-3">
                Select your diagnosed or monitored chronic conditions:
              </label>

              <div className="flex flex-wrap gap-3">
                {availableConditions.map((condition) => {
                  const isSelected = selectedConditions.includes(condition);
                  return (
                    <button
                      key={condition}
                      type="button"
                      onClick={() => toggleCondition(condition)}
                      className={`py-3 px-5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 border ${
                        isSelected
                          ? 'bg-emerald-500 text-gray-950 border-emerald-400 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400/30'
                          : 'bg-slate-950/60 text-slate-300 border-white/10 hover:border-slate-500'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-gray-950' : 'text-slate-500'}`} />
                      <span>{condition}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Summary Card */}
            <div className="bg-slate-950/80 p-4 rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Active Profile Targets:</span>
                <span className="text-emerald-400 font-bold">{selectedConditions.length} Selected</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your AI meal scanner will automatically screen meals like <strong className="text-white">Injera, Misir Wat, Shiro</strong> for glycemic spikes and sodium surges relative to your profile.
              </p>
            </div>
          </div>
        )}

        {/* FOOTER ACTIONS BAR */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
              currentStep === 1 
                ? 'opacity-30 cursor-not-allowed text-slate-500' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 text-xs sm:text-sm"
          >
            <span>{currentStep === 3 ? 'Complete Profile & Launch Dashboard' : 'Continue to Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
