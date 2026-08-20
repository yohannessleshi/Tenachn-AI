export type ConditionType = 
  | 'Type 2 Diabetes'
  | 'Hypertension'
  | 'Cardiovascular Illness'
  | 'Gluten Allergy'
  | 'Kidney Disease';

export type ThemeType = 'dark' | 'midnight' | 'light' | 'high-contrast';

export interface PatientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  weightKg: number;
  heightCm: number;
  bmi: number;
  location: string;
  conditions: ConditionType[];
  streakDays: number;
  complianceRating: number; // percentage
  lastMeal?: string;
  fastingGlucoseMgDl?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  healthScore?: number; // 0-100
}

export interface MacroBreakdown {
  calories: number;
  carbs: string;
  sugars: string;
  proteins: string;
  fat: string;
  sodium: string;
  fiber?: string;
  glycemicIndex?: number;
}

export interface MealAnalysisResult {
  dishName: string;
  dishNameAmharic?: string;
  dishNameOromo?: string;
  healthAlert: string;
  riskLevel: 'high' | 'medium' | 'low';
  glycemicImpact: string;
  localContext: string;
  macros: MacroBreakdown;
  recommendations: string[];
  audioGuideText?: string;
}

export interface EthiopianDishPreset {
  id: string;
  name: string;
  nameAmharic: string;
  nameOromo: string;
  description: string;
  category: 'Wot & Stew' | 'Vegetarian Fasting' | 'Meat & Protein' | 'Breakfast & Grain';
  calories: number;
  carbs: string;
  sugars: string;
  proteins: string;
  fat: string;
  sodium: string;
  fiber: string;
  glycemicIndex: number; // Low (<55), Med (56-69), High (70+)
  defaultAlert: string;
  riskLevel: 'high' | 'medium' | 'low';
  glycemicImpact: string;
  image: string;
  recommendations: string[];
}

export interface HospitalFacility {
  id: string;
  name: string;
  nameAmharic?: string;
  subcity: string;
  distanceKm: number;
  etaMins: number;
  phone: string;
  icuAvailable: boolean;
  emergencySpecialty: string;
  lat: number;
  lng: number;
  rating: number;
}

export interface PharmacyFacility {
  id: string;
  name: string;
  subcity: string;
  distanceKm: number;
  etaMins: number;
  phone: string;
  open24Hours: boolean;
  insulinInStock: boolean;
  bpMetersInStock: boolean;
  glucoseStripsInStock: boolean;
  metforminInStock: boolean;
  lat: number;
  lng: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: string;
  emergencyCard?: {
    level: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'STABLE';
    condition: string;
    urgentAction: string;
    recommendedFacility?: HospitalFacility;
    recommendedPharmacy?: PharmacyFacility;
  };
}

export interface DailyAnalytics {
  day: string;
  date: string;
  glucoseLevel: number;
  caloricIntake: number;
  caloricCeiling: number;
  compliant: boolean;
  spikeReason?: string;
}

export interface AdminIncident {
  id: string;
  patientName: string;
  patientId: string;
  location: string;
  diseaseProfile: string;
  severity: 'CRITICAL' | 'HIGH' | 'WARNING';
  issue: string;
  timestamp: string;
  resolved: boolean;
}

export interface LeaderboardUser {
  id?: string;
  rank: number;
  name: string;
  location: string;
  condition?: string;
  streak?: number;
  totalStreakDays: number;
  compliance?: string;
  avgComplianceScore: number; // percentage number (e.g. 98, 88)
  healthScore: number; // 0-100 scale
  avgGlucose: number;
  avgBP?: string;
  mealsLoggedCount?: number;
  badge: string;
  badgeType?: 'gold' | 'silver' | 'bronze' | 'elite' | 'active';
  isCurrentUser?: boolean;
  complianceDeltaVsCohort?: number; // e.g. +6%
  streakDeltaVsCohort?: number; // e.g. +3.5 days
}

export interface ScannedMealRecord {
  id: string;
  dishName: string;
  dishNameAmharic?: string;
  dishNameOromo?: string;
  timestamp: string;
  image: string;
  calories: number;
  carbs: string;
  glycemicIndex?: number;
  riskLevel: 'high' | 'medium' | 'low';
  healthAlert: string;
  portionNotes?: string;
  fullAnalysis: MealAnalysisResult;
}

