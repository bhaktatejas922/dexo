"use client";

import { AnimatePresence, motion } from "motion/react";
import { useOnboarding } from "./onboarding-context";
import { JourneyPath } from "./journey-path";

import { ForkStep } from "./steps/fork";
import { BasicsStep } from "./steps/basics";
import { BodyStep } from "./steps/body";
import { HealthGoalsStep } from "./steps/health-goals";
import { HealthPreviewStep } from "./steps/health-preview";
import { LooksmaxxGoalsStep } from "./steps/looksmaxx-goals";
import { DexaInputStep } from "./steps/dexa-input";
import { ProjectionStep } from "./steps/projection";
import { PaymentStep } from "./steps/payment";
import { ConfirmationStep } from "./steps/confirmation";

const STEP_MAP: Record<string, React.ComponentType> = {
  fork: ForkStep,
  basics: BasicsStep,
  body: BodyStep,
  "health-goals": HealthGoalsStep,
  "health-preview": HealthPreviewStep,
  "looksmaxx-goals": LooksmaxxGoalsStep,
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
      <JourneyPath />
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
