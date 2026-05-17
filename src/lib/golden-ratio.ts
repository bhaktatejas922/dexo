import type {
  DexaData,
  BiologicalSex,
  ActivityLevel,
  RegionalData,
  GoldenRatioProjection,
} from "./types";

const PHI = 1.618;

const TARGET_BF: Record<BiologicalSex, number> = {
  male: 0.12,
  female: 0.2,
};

const MUSCLE_GAIN_RATE: Record<ActivityLevel, number> = {
  sedentary: 0.25,
  lightly_active: 0.35,
  moderately_active: 0.5,
  very_active: 0.5,
};

function regionPcts(data: RegionalData, total: number): RegionalData {
  return {
    leftArm: data.leftArm / total,
    rightArm: data.rightArm / total,
    trunk: data.trunk / total,
    leftLeg: data.leftLeg / total,
    rightLeg: data.rightLeg / total,
  };
}

function scaleRegion(pcts: RegionalData, total: number): RegionalData {
  return {
    leftArm: +(pcts.leftArm * total).toFixed(1),
    rightArm: +(pcts.rightArm * total).toFixed(1),
    trunk: +(pcts.trunk * total).toFixed(1),
    leftLeg: +(pcts.leftLeg * total).toFixed(1),
    rightLeg: +(pcts.rightLeg * total).toFixed(1),
  };
}

export function calculateProjection(
  dexa: DexaData,
  sex: BiologicalSex,
  activity: ActivityLevel
): GoldenRatioProjection {
  const upperLean =
    dexa.leanMass.leftArm + dexa.leanMass.rightArm + dexa.leanMass.trunk;
  const lowerLean = dexa.leanMass.leftLeg + dexa.leanMass.rightLeg;
  const currentRatio = upperLean / lowerLean;

  const targetBF = TARGET_BF[sex];
  const currentLean = dexa.totalLeanMass;
  const currentFat = dexa.totalFatMass;

  // Determine target lean mass to achieve phi upper:lower ratio.
  // We scale the deficient side up while keeping the dominant side.
  let targetLean: number;

  if (currentRatio < PHI) {
    // Need more upper body relative to lower.
    // Keep lower, scale upper: targetUpper = lowerLean * PHI
    const targetUpper = lowerLean * PHI;
    targetLean = targetUpper + lowerLean;
  } else {
    // Need more lower body relative to upper.
    // Keep upper, scale lower: targetLower = upperLean / PHI
    const targetLower = upperLean / PHI;
    targetLean = upperLean + targetLower;
  }

  // Ensure target lean is at least current (don't lose muscle)
  targetLean = Math.max(targetLean, currentLean);

  const totalMuscleGain = +(targetLean - currentLean).toFixed(1);

  // Distribute muscle gain proportionally to existing lean distribution
  const leanPcts = regionPcts(dexa.leanMass, currentLean);
  const muscleGainByRegion = scaleRegion(leanPcts, totalMuscleGain);

  // Fat loss: calculate target fat mass at goal BF%
  const targetFatMass = +(targetLean * (targetBF / (1 - targetBF))).toFixed(1);
  const totalFatLoss = +Math.max(0, currentFat - targetFatMass).toFixed(1);

  // Distribute fat loss proportionally to current fat distribution
  const fatPcts = regionPcts(dexa.fatMass, currentFat);
  const fatLossByRegion = scaleRegion(fatPcts, totalFatLoss);

  const targetWeight = +(targetLean + targetFatMass).toFixed(1);
  const targetUpperLean =
    currentRatio < PHI ? lowerLean * PHI : upperLean;
  const targetLowerLean =
    currentRatio < PHI ? lowerLean : upperLean / PHI;
  const targetRatio = +(targetUpperLean / targetLowerLean).toFixed(3);

  // Timeline: concurrent muscle gain + fat loss
  const weeksForMuscle =
    totalMuscleGain > 0
      ? Math.ceil(totalMuscleGain / MUSCLE_GAIN_RATE[activity])
      : 0;
  const weeksForFat =
    totalFatLoss > 0 ? Math.ceil(totalFatLoss / 1) : 0;
  const estimatedWeeks = Math.max(weeksForMuscle, weeksForFat);

  return {
    current: {
      totalLean: currentLean,
      totalFat: currentFat,
      bodyFatPct: dexa.bodyFatPercentage,
      upperToLowerRatio: +currentRatio.toFixed(3),
    },
    target: {
      totalLean: +targetLean.toFixed(1),
      totalFat: targetFatMass,
      bodyFatPct: +(targetBF * 100).toFixed(1),
      upperToLowerRatio: targetRatio,
      totalWeight: targetWeight,
    },
    muscleGain: { total: totalMuscleGain, byRegion: muscleGainByRegion },
    fatLoss: { total: totalFatLoss, byRegion: fatLossByRegion },
    timeline: { estimatedWeeks },
  };
}
