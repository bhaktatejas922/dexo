import type { OnboardingPath } from "./types";

const SHARED_STEPS = [
  "name",
  "email",
  "dob",
  "sex",
  "measurements",
  "activity",
] as const;

const HEALTHMAXX_STEPS = [
  "health-goals",
  "health-context",
  "health-preview",
] as const;

const LOOKSMAXX_STEPS = [
  "aesthetic-goals",
  "golden-ratio",
  "dexa-input",
  "projection",
] as const;

const END_STEPS = ["payment", "confirmation"] as const;

export type StepId =
  | "fork"
  | (typeof SHARED_STEPS)[number]
  | (typeof HEALTHMAXX_STEPS)[number]
  | (typeof LOOKSMAXX_STEPS)[number]
  | (typeof END_STEPS)[number];

export function getStepOrder(path: OnboardingPath | null): StepId[] {
  if (!path) return ["fork"];
  const pathSteps =
    path === "healthmaxx"
      ? [...HEALTHMAXX_STEPS]
      : [...LOOKSMAXX_STEPS];
  return ["fork", ...SHARED_STEPS, ...pathSteps, ...END_STEPS];
}

export function getNextStep(
  current: StepId,
  path: OnboardingPath
): StepId | null {
  const order = getStepOrder(path);
  const idx = order.indexOf(current);
  return idx < order.length - 1 ? order[idx + 1] : null;
}

export function getPrevStep(
  current: StepId,
  path: OnboardingPath
): StepId | null {
  const order = getStepOrder(path);
  const idx = order.indexOf(current);
  return idx > 0 ? order[idx - 1] : null;
}

export function getProgress(
  current: StepId,
  path: OnboardingPath
): number {
  const order = getStepOrder(path);
  const idx = order.indexOf(current);
  if (idx <= 0) return 0;
  return idx / (order.length - 1);
}
