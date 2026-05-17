"use client";

import { motion } from "motion/react";
import { useOnboarding } from "./onboarding-context";
import { getProgress } from "@/lib/step-config";

export function ProgressBar() {
  const { state } = useOnboarding();

  if (state.step === "fork" || state.step === "confirmation") return null;

  const progress = state.data.path
    ? getProgress(state.step, state.data.path)
    : 0;

  return (
    <div className="fixed top-14 inset-x-0 z-40 h-[2px] bg-white/[0.04]">
      <motion.div
        className="h-full bg-orange-500"
        initial={{ width: 0 }}
        animate={{ width: `${progress * 100}%` }}
        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      />
    </div>
  );
}
