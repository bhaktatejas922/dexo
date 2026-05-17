export type OnboardingPath = "healthmaxx" | "looksmaxx";
export type BiologicalSex = "male" | "female";
export type ActivityLevel =
  | "sedentary"
  | "lightly_active"
  | "moderately_active"
  | "very_active";

export type HealthGoal =
  | "longevity"
  | "heart_health"
  | "hormonal_balance"
  | "energy_performance"
  | "weight_management"
  | "disease_prevention"
  | "sleep_quality";

export type AestheticGoal =
  | "build_muscle"
  | "lose_fat"
  | "recomp"
  | "proportion_optimization";

export type BodyRegion =
  | "leftArm"
  | "rightArm"
  | "trunk"
  | "leftLeg"
  | "rightLeg";

export interface RegionalData {
  leftArm: number;
  rightArm: number;
  trunk: number;
  leftLeg: number;
  rightLeg: number;
}

export interface DexaData {
  leanMass: RegionalData;
  fatMass: RegionalData;
  totalLeanMass: number;
  totalFatMass: number;
  bodyFatPercentage: number;
}

export interface GoldenRatioProjection {
  current: {
    totalLean: number;
    totalFat: number;
    bodyFatPct: number;
    upperToLowerRatio: number;
  };
  target: {
    totalLean: number;
    totalFat: number;
    bodyFatPct: number;
    upperToLowerRatio: number;
    totalWeight: number;
  };
  muscleGain: {
    total: number;
    byRegion: RegionalData;
  };
  fatLoss: {
    total: number;
    byRegion: RegionalData;
  };
  timeline: {
    estimatedWeeks: number;
  };
}

export interface OnboardingData {
  path: OnboardingPath | null;
  firstName: string;
  email: string;
  dateOfBirth: string;
  sex: BiologicalSex | null;
  heightInches: number | null;
  weightLbs: number | null;
  activityLevel: ActivityLevel | null;
  healthGoals: HealthGoal[];
  familyHistory: string[];
  healthNotes: string;
  aestheticGoal: AestheticGoal | null;
  dexaData: DexaData | null;
  hasDexaScan: boolean | null;
  projection: GoldenRatioProjection | null;
}
