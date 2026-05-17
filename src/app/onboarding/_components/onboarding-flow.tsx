"use client";

import { AnimatePresence, motion } from "motion/react";
import { useOnboarding } from "./onboarding-context";
import { ProgressBar } from "./progress-bar";

import { ForkStep } from "./steps/fork";
import { NameStep } from "./steps/name";
import { EmailStep } from "./steps/email";
import { DobStep } from "./steps/dob";
import { SexStep } from "./steps/sex";
import { MeasurementsStep } from "./steps/measurements";
import { ActivityStep } from "./steps/activity";
import { HealthGoalsStep } from "./steps/health-goals";
import { HealthContextStep } from "./steps/health-context";
import { HealthPreviewStep } from "./steps/health-preview";
import { AestheticGoalsStep } from "./steps/aesthetic-goals";
import { GoldenRatioStep } from "./steps/golden-ratio";
import { DexaInputStep } from "./steps/dexa-input";
import { ProjectionStep } from "./steps/projection";
import { PaymentStep } from "./steps/payment";
import { ConfirmationStep } from "./steps/confirmation";

const STEP_MAP: Record<string, React.ComponentType> = {
  fork: ForkStep,
  name: NameStep,
  email: EmailStep,
  dob: DobStep,
  sex: SexStep,
  measurements: MeasurementsStep,
  activity: ActivityStep,
  "health-goals": HealthGoalsStep,
  "health-context": HealthContextStep,
  "health-preview": HealthPreviewStep,
  "aesthetic-goals": AestheticGoalsStep,
  "golden-ratio": GoldenRatioStep,
  "dexa-input": DexaInputStep,
  projection: ProjectionStep,
  payment: PaymentStep,
  confirmation: ConfirmationStep,
};

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const variants = {
  enter: (d: number) => ({ opacity: 0, x: 60 * d }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: -60 * d }),
};

export function OnboardingFlow() {
  const { state } = useOnboarding();
  const Component = STEP_MAP[state.step];

  if (!Component) return null;

  return (
    <>
      <ProgressBar />
      <AnimatePresence mode="wait" custom={state.direction}>
        <motion.div
          key={state.step}
          custom={state.direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease }}
        >
          <Component />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
