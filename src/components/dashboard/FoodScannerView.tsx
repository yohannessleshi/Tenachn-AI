import React, { useState } from 'react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  Flame, 
  UtensilsCrossed, 
  CheckCircle2, 
  Activity, 
  Volume2, 
  Mic, 
  Layers, 
  Info,
  Wheat,
  ShieldAlert
} from 'lucide-react';
import { ETHIOPIAN_DISH_PRESETS } from '../../data';
import { MealAnalysisResult, EthiopianDishPreset, ScannedMealRecord } from '../../types';
import { useApp } from '../../context/AppContext';
import VoiceGuideButton from '../VoiceGuideButton';
import RecentScannedMeals from '../RecentScannedMeals';

interface FoodScannerViewProps {
  onAnalyzeSuccess?: (record: ScannedMealRecord) => void;
}

export default function FoodScannerView({ onAnalyzeSuccess }: FoodScannerViewProps) {
  const { language, t, addScannedMeal } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('misir-wat');
  const [selectedRecentMealId, setSelectedRecentMealId] = useState<string | undefined>('scan-01');
  const [extraDetails, setExtraDetails] = useState('Added 2 spoons of Niter Kibbeh & 1 extra roll of teff injera');
  const [uploadedImage, setUploadedImage] = useState<string | null>(ETHIOPIAN_DISH_PRESETS[0].image);

  // AI Output State
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<MealAnalysisResult>({
    dishName: ETHIOPIAN_DISH_PRESETS[0].name,
    dishNameAmharic: ETHIOPIAN_DISH_PRESETS[0].nameAmharic,
    dishNameOromo: ETHIOPIAN_DISH_PRESETS[0].nameOromo,
    healthAlert: ETHIOPIAN_DISH_PRESETS[0].defaultAlert,
    riskLevel: ETHIOPIAN_DISH_PRESETS[0].riskLevel,
    glycemicImpact: ETHIOPIAN_DISH_PRESETS[0].glycemicImpact,
    localContext: ETHIOPIAN_DISH_PRESETS[0].description,
    macros: {
      calories: ETHIOPIAN_DISH_PRESETS[0].calories,
      carbs: ETHIOPIAN_DISH_PRESETS[0].carbs,
      sugars: ETHIOPIAN_DISH_PRESETS[0].sugars,
      proteins: ETHIOPIAN_DISH_PRESETS[0].proteins,
      fat: ETHIOPIAN_DISH_PRESETS[0].fat,
      sodium: ETHIOPIAN_DISH_PRESETS[0].sodium,
      fiber: ETHIOPIAN_DISH_PRESETS[0].fiber,
      glycemicIndex: ETHIOPIAN_DISH_PRESETS[0].glycemicIndex
    },
    recommendations: ETHIOPIAN_DISH_PRESETS[0].recommendations,
    audioGuideText: 'Health risk alert. High glycemic spike detected for Injera with Misir Wat. Limit injera portion to half roll and add extra collard greens.'
  });

  const categories = ['All', 'Wot & Stew', 'Vegetarian Fasting', 'Meat & Protein', 'Breakfast & Grain'];
  const filteredDishes = activeCategory === 'All' 
    ? ETHIOPIAN_DISH_PRESETS 
    : ETHIOPIAN_DISH_PRESETS.filter(d => d.category === activeCategory);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: EthiopianDishPreset) => {
    setSelectedPresetId(preset.id);
    setUploadedImage(preset.image);
    setAnalysisResult({
      dishName: preset.name,
      dishNameAmharic: preset.nameAmharic,
      dishNameOromo: preset.nameOromo,
      healthAlert: preset.defaultAlert,
      riskLevel: preset.riskLevel,
      glycemicImpact: preset.glycemicImpact,
      localContext: preset.description,
      macros: {
        calories: preset.calories,
        carbs: preset.carbs,
        sugars: preset.sugars,
        proteins: preset.proteins,
        fat: preset.fat,
        sodium: preset.sodium,
        fiber: preset.fiber,
        glycemicIndex: preset.glycemicIndex
      },
      recommendations: preset.recommendations,
      audioGuideText: `Analysis for ${preset.name}. ${preset.defaultAlert}`
    });
  };

  const handleSelectRecentMeal = (mealRecord: ScannedMealRecord) => {
    setSelectedRecentMealId(mealRecord.id);
    setUploadedImage(mealRecord.image);
    setAnalysisResult(mealRecord.fullAnalysis);
    if (mealRecord.portionNotes) {
      setExtraDetails(mealRecord.portionNotes);
    }
  };

  const currentPreset = ETHIOPIAN_DISH_PRESETS.find(p => p.id === selectedPresetId);

  const handleRunAnalysis = async () => {
    setAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-meal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dishName: currentPreset?.name || 'Ethiopian Traditional Meal',
          portionNotes: extraDetails,
          patientConditions: 'Type 2 Diabetes & Hypertension',
          language
        })
      });
      const data = await res.json();
      setAnalysisResult(data);

      const newScan: ScannedMealRecord = {
        id: `scan-${Date.now()}`,
        dishName: data.dishName || currentPreset?.name || 'Ethiopian Traditional Meal',
        dishNameAmharic: data.dishNameAmharic || currentPreset?.nameAmharic,
        dishNameOromo: data.dishNameOromo || currentPreset?.nameOromo,
        timestamp: 'Today • Just now',
        image: uploadedImage || currentPreset?.image || ETHIOPIAN_DISH_PRESETS[0].image,
        calories: data.macros.calories,
        carbs: data.macros.carbs,
        glycemicIndex: data.macros.glycemicIndex || 50,
        riskLevel: data.riskLevel,
        healthAlert: data.healthAlert,
        portionNotes: extraDetails,
        fullAnalysis: data
      };
      addScannedMeal(newScan);
      setSelectedRecentMealId(newScan.id);
      if (onAnalyzeSuccess) onAnalyzeSuccess(newScan);
    } catch (err) {
      console.error('Error analyzing meal:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const getLocalizedDishTitle = () => {
    if (language === 'am' && analysisResult.dishNameAmharic) {
      return analysisResult.dishNameAmharic;
    }
    if (language === 'om' && analysisResult.dishNameOromo) {
      return analysisResult.dishNameOromo;
    }
    return analysisResult.dishName;
  };

  return (
    <div className="space-y-6">
      {/* 1. RECENT SCANNED MEALS HISTORY COMPONENT */}
      <RecentScannedMeals 
        onSelectMeal={handleSelectRecentMeal}
        selectedMealId={selectedRecentMealId}
      />

      {/* 2. DUAL-COLUMN WORKSPACE: SCANNER ON LEFT, AI ANALYSIS ON RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: SCANNER INPUT & PRESET DISH SELECTOR */}
        <div className="lg:col-span-7 space-y-6">
          <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {t.snapUploadTitle}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Camera scan or select traditional Ethiopian dish
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                AI Vision + Nutrition Engine
              </span>
            </div>

            {/* Photo Capture & Upload Box */}
            <div className="relative border-2 border-dashed border-white/15 hover:border-emerald-500/50 rounded-2xl p-4 bg-slate-950/40 text-center transition-colors group">
              {uploadedImage ? (
                <div className="relative rounded-xl overflow-hidden max-h-56 w-full mx-auto">
                  <img 
                    src={uploadedImage} 
                    alt="Scanned Ethiopian Meal" 
                    className="w-full h-56 object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3 justify-between">
                    <span className="text-xs font-semibold text-white bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                      {currentPreset?.name || 'Uploaded Meal Photo'}
                    </span>
                    <label className="cursor-pointer bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 transition-transform active:scale-95">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Change Photo</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-emerald-400 group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">
                      {t.dropPhotoText}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {t.supportedFoods}
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-md">
                    <Upload className="w-4 h-4" />
                    <span>Upload Meal Photo</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              )}
            </div>

            {/* ETHIOPIAN DISH PRESET LIBRARY */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {t.selectPresetLabel}
                </label>
                <span className="text-[10px] text-slate-400">10 Dishes with GI Data</span>
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                      activeCategory === cat
                        ? 'bg-emerald-500 text-gray-950 shadow-sm shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Horizontal / Grid presets selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
                {filteredDishes.map(preset => {
                  const isSelected = selectedPresetId === preset.id;
                  const localizedName = language === 'am' ? preset.nameAmharic : language === 'om' ? preset.nameOromo : preset.name;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all ${
                        isSelected 
                          ? 'bg-emerald-950/70 border-emerald-500 shadow-sm shadow-emerald-500/20 ring-1 ring-emerald-500' 
                          : 'bg-slate-950/60 border-white/10 hover:border-emerald-500/40 hover:bg-slate-800/60'
                      }`}
                    >
                      <img 
                        src={preset.image} 
                        alt={preset.name} 
                        className="w-9 h-9 rounded-lg object-cover shrink-0 border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-white block truncate">
                          {localizedName}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400">
                          <span className={preset.riskLevel === 'high' ? 'text-rose-400 font-bold' : preset.riskLevel === 'medium' ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                            GI: {preset.glycemicIndex}
                          </span>
                          <span>•</span>
                          <span>{preset.calories} kcal</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Extra Meal Context & Voice Dictation */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">
                  {t.extraDetailsLabel}
                </label>
                <span className="text-[10px] text-emerald-400 font-medium">Auto-calibrated for Diabetes/BP</span>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  value={extraDetails}
                  onChange={(e) => setExtraDetails(e.target.value)}
                  placeholder="e.g., Ate 1.5 rolls of teff injera, with side salad & black coffee"
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            {/* Submit Action Button */}
            <button
              type="button"
              onClick={handleRunAnalysis}
              disabled={analyzing}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-gray-950 font-black text-sm tracking-wide shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 fill-gray-950" />
              <span>{analyzing ? t.analyzingText : t.analyzeButton}</span>
            </button>

          </div>
        </div>

        {/* RIGHT COLUMN: AI CLINICAL ANALYSIS OUTPUT */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`backdrop-blur-md bg-slate-900/60 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 border ${
            analysisResult.riskLevel === 'high' ? 'border-rose-500/50' : 
            analysisResult.riskLevel === 'medium' ? 'border-amber-500/50' : 'border-emerald-500/50'
          }`}>

            {/* Header & Voice Read-Aloud */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${
                    analysisResult.riskLevel === 'high' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    analysisResult.riskLevel === 'medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {analysisResult.riskLevel === 'high' ? '🔴 High Risk' : analysisResult.riskLevel === 'medium' ? '🟡 Moderate Risk' : '🟢 Safe Diabetic Profile'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    GI: {analysisResult.macros.glycemicIndex || 55}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-white mt-1">
                  {getLocalizedDishTitle()}
                </h3>
                {language !== 'en' && (
                  <p className="text-xs text-slate-400 font-medium">{analysisResult.dishName}</p>
                )}
              </div>

              <VoiceGuideButton 
                textToRead={`${analysisResult.dishName}. ${analysisResult.healthAlert}. ${analysisResult.recommendations.join('. ')}`}
                customLabel="🔊 Read Aloud"
              />
            </div>

            {/* Health Alert Callout */}
            <div className={`p-4 rounded-xl border ${
              analysisResult.riskLevel === 'high' ? 'bg-rose-950/40 border-rose-500/30 text-rose-200' :
              analysisResult.riskLevel === 'medium' ? 'bg-amber-950/40 border-amber-500/30 text-amber-200' :
              'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
            }`}>
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider block">
                    {t.healthRiskAlert}
                  </span>
                  <p className="text-xs sm:text-sm font-medium mt-1 leading-relaxed">
                    {analysisResult.healthAlert}
                  </p>
                </div>
              </div>
            </div>

            {/* Itemized Nutritional Grid */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {t.itemizedNutrients}
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 text-center">
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.calories}</span>
                  <span className="text-sm font-black text-amber-400">{analysisResult.macros.calories} kcal</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.carbs}</span>
                  <span className="text-sm font-black text-sky-400">{analysisResult.macros.carbs}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.proteins}</span>
                  <span className="text-sm font-black text-emerald-400">{analysisResult.macros.proteins}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.fiber}</span>
                  <span className="text-sm font-black text-teal-400">{analysisResult.macros.fiber || '14g'}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.sodium}</span>
                  <span className="text-sm font-black text-rose-400">{analysisResult.macros.sodium}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.fat}</span>
                  <span className="text-sm font-black text-yellow-300">{analysisResult.macros.fat}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.sugars}</span>
                  <span className="text-sm font-black text-purple-400">{analysisResult.macros.sugars}</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">{t.glycemicIndex}</span>
                  <span className="text-sm font-black text-cyan-400">{analysisResult.macros.glycemicIndex}</span>
                </div>
              </div>
            </div>

            {/* Ethiopian Local Context */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                {t.localContextTitle}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {analysisResult.localContext}
              </p>
            </div>

            {/* Recommendations */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {t.recommendationsTitle}
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                {analysisResult.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-950/40 p-2.5 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
