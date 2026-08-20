import React, { useState } from 'react';
import { 
  History, 
  Flame, 
  Wheat, 
  Activity, 
  ArrowRight, 
  Clock, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Eye,
  X
} from 'lucide-react';
import { ScannedMealRecord, MealAnalysisResult } from '../types';
import { useApp } from '../context/AppContext';
import VoiceGuideButton from './VoiceGuideButton';

interface RecentScannedMealsProps {
  onSelectMeal: (mealRecord: ScannedMealRecord) => void;
  selectedMealId?: string;
}

export default function RecentScannedMeals({ onSelectMeal, selectedMealId }: RecentScannedMealsProps) {
  const { scannedMeals, language, t, speakText } = useApp();
  const [modalMeal, setModalMeal] = useState<ScannedMealRecord | null>(null);

  // Take the last 3 meal scans
  const recent3 = scannedMeals.slice(0, 3);

  const getRiskBadge = (risk: 'high' | 'medium' | 'low') => {
    switch (risk) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[11px] font-bold">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>High Risk</span>
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
            <Activity className="w-3 h-3 text-amber-300" />
            <span>Moderate</span>
          </span>
        );
      case 'low':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Low Risk</span>
          </span>
        );
    }
  };

  const getLocalizedName = (m: ScannedMealRecord) => {
    if (language === 'am' && m.dishNameAmharic) return m.dishNameAmharic;
    if (language === 'om' && m.dishNameOromo) return m.dishNameOromo;
    return m.dishName;
  };

  const handleReadAloud = (e: React.MouseEvent, meal: ScannedMealRecord) => {
    e.stopPropagation();
    const textToRead = `${meal.dishName}. Scanned at ${meal.timestamp}. Contains ${meal.calories} calories, ${meal.carbs} carbs, with glycemic index of ${meal.glycemicIndex || 'standard'}. ${meal.healthAlert}`;
    speakText(textToRead);
  };

  if (recent3.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-sm shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2">
              <span>{t.recentScansTitle || 'Recent Scanned Meals'}</span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/10">
                Last 3 Scans
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              {t.recentScansSubtitle || 'Quickly re-access past Ethiopian meal glycemic & nutritional analysis'}
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-400 hidden sm:block">
          Click any card to re-inspect past analysis
        </div>
      </div>

      {/* 3 Horizontal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {recent3.map((meal, index) => {
          const isSelected = selectedMealId === meal.id;
          return (
            <div
              key={meal.id || index}
              onClick={() => onSelectMeal(meal)}
              className={`group relative flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                  : 'bg-slate-950/70 hover:bg-slate-900 border-white/10 hover:border-emerald-500/40'
              }`}
            >
              {/* Left Compact Meal Image */}
              <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-900">
                <img
                  src={meal.image}
                  alt={meal.dishName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-xs text-[9px] font-mono font-bold text-slate-200">
                  #{index + 1}
                </span>
              </div>

              {/* Right Content Details */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                    <span className="truncate">{meal.timestamp}</span>
                  </span>
                  {getRiskBadge(meal.riskLevel)}
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                    {getLocalizedName(meal)}
                  </h4>
                  {language !== 'en' && (
                    <p className="text-[10px] text-slate-400 truncate">{meal.dishName}</p>
                  )}
                </div>

                {/* Macro summary pills */}
                <div className="flex items-center flex-wrap gap-1.5 text-[10px]">
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-900 border border-white/10 text-amber-300 font-semibold">
                    <Flame className="w-2.5 h-2.5" />
                    {meal.calories} kcal
                  </span>
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-900 border border-white/10 text-sky-300 font-semibold">
                    <Wheat className="w-2.5 h-2.5" />
                    {meal.carbs}
                  </span>
                  {meal.glycemicIndex && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-900 border border-white/10 text-purple-300 font-semibold">
                      GI {meal.glycemicIndex}
                    </span>
                  )}
                </div>

                {/* Action buttons footer */}
                <div className="flex items-center justify-between pt-0.5">
                  <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 group-hover:underline">
                    <span>{t.reaccessBtn || 'View Analysis'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => handleReadAloud(e, meal)}
                      title="Read scan details aloud"
                      className="p-1 rounded-md text-slate-400 hover:text-emerald-300 hover:bg-white/5 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalMeal(meal);
                      }}
                      title="Quick inspection dialog"
                      className="p-1 rounded-md text-slate-400 hover:text-emerald-300 hover:bg-white/5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* QUICK INSPECTION MODAL DIALOG */}
      {modalMeal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-5 text-slate-100 shadow-2xl relative">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={modalMeal.image}
                  alt={modalMeal.dishName}
                  className="w-14 h-14 rounded-xl object-cover border border-white/20 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-[11px] text-slate-400 font-mono">{modalMeal.timestamp}</span>
                  <h3 className="text-lg font-extrabold text-white">
                    {getLocalizedName(modalMeal)}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {getRiskBadge(modalMeal.riskLevel)}
                    <span className="text-xs text-slate-300">
                      GI: <strong className="text-white">{modalMeal.glycemicIndex || 50}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalMeal(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Health Alert */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/10 space-y-1">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                {t.healthRiskAlert || 'Clinical Health Alert'}
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                {modalMeal.healthAlert}
              </p>
              {modalMeal.portionNotes && (
                <p className="text-xs text-slate-400 italic pt-1">
                  Note: {modalMeal.portionNotes}
                </p>
              )}
            </div>

            {/* Nutrition Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block">Calories</span>
                <span className="text-base font-black text-amber-400">{modalMeal.calories} kcal</span>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block">Carbs</span>
                <span className="text-base font-black text-sky-400">{modalMeal.carbs}</span>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block">Protein</span>
                <span className="text-base font-black text-emerald-400">{modalMeal.fullAnalysis.macros.proteins}</span>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block">Fiber</span>
                <span className="text-base font-black text-teal-400">{modalMeal.fullAnalysis.macros.fiber || '12g'}</span>
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                {t.recommendationsTitle || 'Clinical Dietary Recommendations'}
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {modalMeal.fullAnalysis.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-950/50 p-2 rounded-lg border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <VoiceGuideButton
                textToRead={`${modalMeal.dishName}. ${modalMeal.healthAlert}. ${modalMeal.fullAnalysis.recommendations.join('. ')}`}
                customLabel="Listen to Full Analysis"
              />

              <button
                type="button"
                onClick={() => {
                  onSelectMeal(modalMeal);
                  setModalMeal(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
              >
                <span>Load into Main Scanner View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
