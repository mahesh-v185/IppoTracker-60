
import { Phase, Exercise } from './types';

export interface ScalableExercise extends Exercise {
  scalingKey?: 'pushups' | 'squats' | 'runDistance';
  baseMultiplier: number;
}

export interface ScaledPhase extends Phase {
  exercises: ScalableExercise[];
  gymExercises: ScalableExercise[];
}

export const PHASES: ScaledPhase[] = [
  {
    id: 1,
    name: "Phase 1: Foundation (Wk 1-2)",
    range: [1, 14],
    distanceBase: 1.0,
    exercises: [
      { id: 'pushups', name: 'Push-ups', reps: '3 sets', description: 'Basic push away', form: 'Keep back flat, chest to floor', breathing: 'Inhale down, exhale up', mistakes: 'Sagging hips', scalingKey: 'pushups', baseMultiplier: 0.6 },
      { id: 'squats', name: 'Squats', reps: '3 sets', description: 'Bodyweight squat', form: 'Weight on heels, chest up', breathing: 'Inhale down, exhale up', mistakes: 'Knees caving in', scalingKey: 'squats', baseMultiplier: 0.8 },
      { id: 'plank', name: 'Plank', reps: '30s', description: 'Core hold', form: 'Forearms on ground, body straight', breathing: 'Steady breaths', mistakes: 'Holding breath', baseMultiplier: 1.0 },
      { id: 'shadowboxing', name: 'Shadowboxing', reps: '5 min', description: 'Punching air', form: 'Stay light on feet', breathing: 'Exhale with every punch', mistakes: 'Staying flat-footed', baseMultiplier: 1.0 },
    ],
    gymExercises: [
      { id: 'g_squat', name: 'Goblet Squats', reps: '3x12', description: 'Hold weight at chest', form: 'Dumbbell close to chest', breathing: 'Deep breaths', mistakes: 'Rounding back', baseMultiplier: 1.0 },
      { id: 'g_lat', name: 'Lat Pulldown', reps: '3x12', description: 'Pull bar to upper chest', form: 'Squeeze shoulder blades', breathing: 'Exhale as you pull', mistakes: 'Leaning back too much', baseMultiplier: 1.0 },
      { id: 'g_chest', name: 'Chest Press', reps: '3x10', description: 'Dumbbell or Machine', form: 'Control the descent', breathing: 'Exhale as you push', mistakes: 'Locking elbows too hard', baseMultiplier: 1.0 },
    ]
  },
  {
    id: 2,
    name: "Phase 2: Stamina (Wk 3-4)",
    range: [15, 30],
    distanceBase: 2.0,
    exercises: [
      { id: 'pushups', name: 'Push-ups', reps: '4 sets', description: 'Controlled push', form: 'Full range of motion', breathing: 'Sharp exhales', mistakes: 'Short reps', scalingKey: 'pushups', baseMultiplier: 0.8 },
      { id: 'squats', name: 'Squats', reps: '4 sets', description: 'Deep squats', form: 'Below parallel', breathing: 'Deep inhales', mistakes: 'Looking at floor', scalingKey: 'squats', baseMultiplier: 1.0 },
      { id: 'plank', name: 'Plank', reps: '45s', description: 'Static hold', form: 'Tighten glutes', breathing: 'Rhythmic', mistakes: 'Butt in the air', baseMultiplier: 1.0 },
      { id: 'shadowboxing', name: 'Shadowboxing', reps: '8 min', description: 'Footwork focus', form: 'Always moving', breathing: 'Fast breaths', mistakes: 'Dropping hands', baseMultiplier: 1.0 },
    ],
    gymExercises: [
      { id: 'g_row', name: 'Seated Rows', reps: '3x12', description: 'Pull handle to waist', form: 'Pull with elbows', breathing: 'Exhale on pull', mistakes: 'Shrugging shoulders', baseMultiplier: 1.0 },
      { id: 'g_press', name: 'Shoulder Press', reps: '3x12', description: 'Dumbbells overhead', form: 'Core engaged', breathing: 'Exhale up', mistakes: 'Arching lower back', baseMultiplier: 1.0 },
      { id: 'g_finish', name: 'Treadmill Incline', reps: '10 min', description: 'Fast walk', form: 'Don\'t hold rails', breathing: 'Deep belly breaths', mistakes: 'Slouching', baseMultiplier: 1.0 },
    ]
  },
  {
    id: 3,
    name: "Phase 3: Burn (Wk 5-6)",
    range: [31, 45],
    distanceBase: 3.5,
    exercises: [
      { id: 'pushups', name: 'Diamond Push-ups', reps: '4 sets', description: 'Hands together', form: 'Elbows tucked', breathing: 'Power exhales', mistakes: 'Flaring elbows', scalingKey: 'pushups', baseMultiplier: 1.0 },
      { id: 'squats', name: 'Jump Squats', reps: '4 sets', description: 'Explosive jump', form: 'Soft landing', breathing: 'Inhale mid-air', mistakes: 'Hard landing', scalingKey: 'squats', baseMultiplier: 1.2 },
      { id: 'situps', name: 'Leg Raises', reps: '4 sets', description: 'Lower abs', form: 'Don\'t arch back', breathing: 'Exhale on lift', mistakes: 'Moving too fast', scalingKey: 'pushups', baseMultiplier: 1.8 },
    ],
    gymExercises: [
      { id: 'g_squat_h', name: 'Heavy Goblet Squats', reps: '4x10', description: 'Increase weight', form: 'Stay upright', breathing: 'Brace core', mistakes: 'Knees over toes', baseMultiplier: 1.2 },
      { id: 'g_lat_h', name: 'Heavy Lat Pulldown', reps: '4x10', description: 'Controlled pull', form: 'Wide grip', breathing: 'Full range', mistakes: 'Using momentum', baseMultiplier: 1.2 },
      { id: 'g_curls', name: 'Bicep Curls', reps: '3x15', description: 'Dumbbells', form: 'No swinging', breathing: 'Exhale up', mistakes: 'Using shoulders', baseMultiplier: 1.0 },
    ]
  },
  {
    id: 4,
    name: "Phase 4: High Effort (Wk 7-8)",
    range: [46, 60],
    distanceBase: 5.0,
    exercises: [
      { id: 'pushups', name: 'Clap Push-ups', reps: '5 sets', description: 'Explosive', form: 'Push hard!', breathing: 'Forceful exhale', mistakes: 'Short air time', scalingKey: 'pushups', baseMultiplier: 1.2 },
      { id: 'squats', name: 'Pistol Squats', reps: '5 sets', description: 'Single leg', form: 'Use chair for balance', breathing: 'Hold breath down', mistakes: 'Heel lifting', scalingKey: 'squats', baseMultiplier: 1.5 },
      { id: 'boxing_int', name: 'Boxing Intervals', reps: '15 min', description: 'HIIT boxing', form: 'All out intensity', breathing: 'Short sharp breaths', mistakes: 'Gazing at floor', baseMultiplier: 1.0 },
    ],
    gymExercises: [
      { id: 'g_chest_h', name: 'Heavy Bench Press', reps: '4x8', description: 'Barbell or DB', form: 'Feet planted', breathing: 'Brace core', mistakes: 'Unstable path', baseMultiplier: 1.3 },
      { id: 'g_tri', name: 'Triceps Pushdown', reps: '3x12', description: 'Cables', form: 'Elbows locked at sides', breathing: 'Exhale down', mistakes: 'Shoulder movement', baseMultiplier: 1.0 },
      { id: 'g_finish_h', name: 'Incline Run', reps: '15 min', description: 'Max effort', form: 'Pump arms', breathing: 'Rhythmic', mistakes: 'Heel striking', baseMultiplier: 1.0 },
    ]
  }
];

export const DIET_RULES = [
  "No sugar drinks or biscuits",
  "No deep fried foods",
  "Stop eating after 9 PM",
  "3-4 Liters of water daily",
  "Protein in every meal (Dal/Eggs/Soya)"
];

export const MEAL_PLANS = {
  low: {
    breakfast: ["Black Coffee + Dal", "Peanuts + Moong Dal", "2 Boiled Eggs"],
    lunch: ["Small Rice + 2 Bowls Dal + Veggies", "Soya Sabzi + Salad", "Lentil Soup + Peanuts"],
    dinner: ["Dal + Ragi Ball + Veggies", "Soya Chunks Stir-fry", "Light Lentil Stew"],
    snacks: ["Handful of Peanuts", "Roasted Chana", "Black Coffee"]
  },
  normal: {
    breakfast: ["Oats + Eggs", "Black Coffee + Greek Yogurt", "Peanut Butter Toast"],
    lunch: ["Grilled Chicken + Quinoa + Veggies", "Paneer Tikka + Salad", "Fish + Small Brown Rice"],
    dinner: ["Baked Fish + Steamed Veggies", "Lean Meat + Salad", "Vegetable Stir-fry with Tofu"],
    snacks: ["Almonds", "Apple", "Whey Protein"]
  }
};

// Fix: Added DIET_TIPS which was missing and caused a compilation error in TipsView.tsx
export const DIET_TIPS = [
  {
    title: "Protein Priority",
    text: "Aim for 1.6g to 2.2g of protein per kg of body weight. It keeps you full and protects your muscles during fat loss."
  },
  {
    title: "Hydration Logic",
    text: "Being even 2% dehydrated can significantly drop your performance. Drink 1L for every 20kg of body weight."
  },
  {
    title: "Sleep & Recovery",
    text: "Your muscles grow while you sleep, not while you train. Aim for 7-9 hours of quality rest every night."
  },
  {
    title: "Sugar & Processed Food",
    text: "Eliminate refined sugars and deep-fried foods to reduce inflammation and stabilize energy levels."
  },
  {
    title: "Consistency Over Perfection",
    text: "The key is getting back on the horse. One bad meal or missed workout doesn't end the program; quitting does."
  }
];
