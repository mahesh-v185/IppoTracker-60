
export type Gender = 'male' | 'female' | 'other';
export type BudgetLevel = 'normal' | 'low';
export type Goal = 'fat-loss' | 'stamina' | 'both';

export interface UserProfile {
  name: string;
  weight: number; // in kg
  height: number; // in cm
  age: number;
  gender: Gender;
  budget: BudgetLevel;
  hasGymAccess: boolean;
  initialStamina: {
    pushups: number;
    squats: number;
    runDistance: number;
  };
  startDate: string; // ISO string
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  distanceCompleted: number; // km
  distanceTarget: number; // km
  timeSpent: number; // in seconds
  waterLiters: number;
  dietRules: {
    noSugar: boolean;
    noFried: boolean;
    stopEating9PM: boolean;
    proteinMet: boolean;
  };
  tasks: { [key: string]: boolean };
  workoutType: 'home' | 'gym';
  weight?: number;
  waist?: number;
  energyLevel: number; // 1-10
  sleepHours: number;
  notes?: string;
  meals: string[];
}

export interface AppState {
  profile: UserProfile | null;
  logs: DailyLog[];
  currentDay: number;
  onboarded: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  reps: string;
  description: string;
  form?: string;
  breathing?: string;
  mistakes?: string;
}

export interface Phase {
  id: number;
  name: string;
  range: [number, number];
  exercises: Exercise[];
  gymExercises: Exercise[];
  distanceBase: number;
}
