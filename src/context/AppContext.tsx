import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { ThemeType, PatientProfile, ScannedMealRecord } from '../types';
import { ADMIN_PATIENTS, DEFAULT_RECENT_SCANNED_MEALS } from '../data';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof TRANSLATIONS['en'];
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  currentRoute: string;
  navigateTo: (route: string) => void;
  goNext: () => void;
  goBack: () => void;
  // Accessibility & Voice Guide
  isSpeaking: boolean;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
  isListening: boolean;
  startVoiceInput: (onResult: (text: string) => void) => void;
  stopVoiceInput: () => void;
  // Patient Profile state
  patientProfile: PatientProfile;
  updateProfile: (profile: Partial<PatientProfile>) => void;
  // Scanned Meals History
  scannedMeals: ScannedMealRecord[];
  addScannedMeal: (meal: ScannedMealRecord) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ROUTE_SEQUENCE = [
  '/login',
  '/dashboard',
  '/analytics',
  '/triage',
  '/admin',
  '/onboard'
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setThemeState] = useState<ThemeType>('dark');
  const [currentRoute, setCurrentRoute] = useState<string>('/login');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(ADMIN_PATIENTS[0]);
  const [scannedMeals, setScannedMeals] = useState<ScannedMealRecord[]>(DEFAULT_RECENT_SCANNED_MEALS);

  // Load from localStorage if present
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('tenachin_lang') as Language;
      if (savedLang && (savedLang === 'en' || savedLang === 'am' || savedLang === 'om')) {
        setLanguageState(savedLang);
      }
      const savedTheme = localStorage.getItem('tenachin_theme') as ThemeType;
      if (savedTheme) {
        setThemeState(savedTheme);
      }
      const savedScans = localStorage.getItem('tenachin_recent_scans');
      if (savedScans) {
        const parsed = JSON.parse(savedScans);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setScannedMeals(parsed);
        }
      }
      const path = window.location.pathname;
      if (path && ROUTE_SEQUENCE.includes(path) && path !== '/') {
        setCurrentRoute(path);
      }
    } catch (e) {
      console.warn('Storage read warning:', e);
    }
  }, []);

  const addScannedMeal = (newMeal: ScannedMealRecord) => {
    setScannedMeals(prev => {
      // Avoid duplicate ID if re-saving
      const filtered = prev.filter(m => m.dishName !== newMeal.dishName);
      const updated = [newMeal, ...filtered].slice(0, 10);
      try {
        localStorage.setItem('tenachin_recent_scans', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('tenachin_lang', lang);
    } catch (e) {}
  };

  const setTheme = (thm: ThemeType) => {
    setThemeState(thm);
    try {
      localStorage.setItem('tenachin_theme', thm);
    } catch (e) {}
  };

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    // Announce navigation to screen reader / voice guide if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goNext = () => {
    const currentIndex = ROUTE_SEQUENCE.indexOf(currentRoute);
    if (currentIndex >= 0 && currentIndex < ROUTE_SEQUENCE.length - 1) {
      navigateTo(ROUTE_SEQUENCE[currentIndex + 1]);
    }
  };

  const goBack = () => {
    const currentIndex = ROUTE_SEQUENCE.indexOf(currentRoute);
    if (currentIndex > 0) {
      navigateTo(ROUTE_SEQUENCE[currentIndex - 1]);
    }
  };

  // Text-To-Speech for visually impaired / blind users
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#🔴🟢🟡⚠️🔥]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Choose voice based on language
    if (language === 'am') {
      utterance.lang = 'am-ET';
    } else if (language === 'om') {
      utterance.lang = 'om-ET';
    } else {
      utterance.lang = 'en-US';
    }
    
    utterance.rate = 0.95; // Slightly slower for crisp medical comprehension
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Speech Recognition (Voice Input)
  const startVoiceInput = (onResult: (text: string) => void) => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'am' ? 'am-ET' : language === 'om' ? 'om-ET' : 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
        setIsListening(false);
      };
      recognition.onerror = (e: any) => {
        console.error('Speech recognition error:', e);
        setIsListening(false);
      };
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (err) {
      console.error('Error starting recognition:', err);
      setIsListening(false);
    }
  };

  const stopVoiceInput = () => {
    setIsListening(false);
  };

  const updateProfile = (profile: Partial<PatientProfile>) => {
    setPatientProfile(prev => ({ ...prev, ...profile }));
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        theme,
        setTheme,
        currentRoute,
        navigateTo,
        goNext,
        goBack,
        isSpeaking,
        speakText,
        stopSpeaking,
        isListening,
        startVoiceInput,
        stopVoiceInput,
        patientProfile,
        updateProfile,
        scannedMeals,
        addScannedMeal
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
