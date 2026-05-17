"use client";

import { motion } from "motion/react";
import { useOnboarding } from "./onboarding-context";
import { getStepOrder } from "@/lib/step-config";
import type { StepId } from "@/lib/step-config";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const STEP_LABELS: Partial<Record<StepId, string>> = {
  name: "Name",
  email: "Email",
  dob: "Birthday",
  sex: "Sex",
  measurements: "Body",
  activity: "Activity",
  "health-goals": "Goals",
  "health-context": "History",
  "health-preview": "Preview",
  "aesthetic-goals": "Goals",
  "golden-ratio": "Method",
  "dexa-input": "DEXA",
  projection: "Roadmap",
  payment: "Payment",
};

export function JourneyPath() {
  const { state } = useOnboarding();

  if (!state.data.path) return null;
  if (state.step === "fork" || state.step === "confirmation") return null;

  const allSteps = getStepOrder(state.data.path).filter(
    (s) => s !== "fork" && s !== "confirmation"
  );
  const currentIndex = allSteps.indexOf(state.step);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center">
      {allSteps.map((step, i) => {
        const completed = i < currentIndex;
        const current = i === currentIndex;
        const future = i > currentIndex;
        const label = STEP_LABELS[step] || step;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              {/* Connector line above (except first) */}
              {i > 0 && (
                <motion.div
                  className="w-px h-5"
                  initial={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                  animate={{
                    backgroundColor: completed || current
                      ? "rgba(249,115,22,0.3)"
                      : "rgba(255,255,255,0.04)",
                  }}
                  transition={{ duration: 0.4, ease }}
                />
              )}

              {/* Node */}
              <div className="relative flex items-center">
                <motion.div
                  className="rounded-full"
                  animate={{
                    width: current ? 10 : 6,
                    height: current ? 10 : 6,
                    backgroundColor: completed
                      ? "#f97316"
                      : current
                        ? "#f97316"
                        : "rgba(255,255,255,0.08)",
                    boxShadow: current
                      ? "0 0 16px rgba(249,115,22,0.4)"
                      : "none",
                  }}
                  transition={{ duration: 0.4, ease }}
                />

                {/* Pulse ring on current */}
                {current && (
                  <motion.div
                    className="absolute inset-0 rounded-full border border-orange-500/30"
                    animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    style={{ width: 10, height: 10 }}
                  />
                )}

                {/* Label */}
                <motion.span
                  className="absolute left-5 whitespace-nowrap text-[10px] font-medium"
                  animate={{
                    color: current
                      ? "rgba(249,115,22,0.9)"
                      : completed
                        ? "rgba(249,115,22,0.4)"
                        : "rgba(255,255,255,0.12)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {label}
                </motion.span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
