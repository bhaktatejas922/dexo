"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import { saveOnboarding } from "../../actions";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const included = [
  "100+ biomarker blood test",
  "Personalized health protocol",
  "24/7 private care team",
  "Year-over-year tracking",
];

const looksmaxxIncluded = [
  "DEXA body composition scan",
  "Golden ratio physique roadmap",
  "Regional muscle gain targets",
  "Progress tracking per region",
];

export function PaymentStep() {
  const { state, dispatch } = useOnboarding();
  const [saving, setSaving] = useState(false);
  const isLooksmaxx = state.data.path === "looksmaxx";
  const features = isLooksmaxx ? looksmaxxIncluded : included;

  async function handleCheckout() {
    setSaving(true);
    try {
      await saveOnboarding(state.data);
    } catch {}
    dispatch({ type: "SET_STEP", step: "confirmation", direction: 1 });
  }

  return (
    <StepWrapper title="Your membership" hideContinue>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="p-8 rounded-2xl border border-orange-500/20 bg-gradient-to-b from-orange-500/[0.04] to-transparent overflow-hidden relative"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-semibold tracking-wide uppercase mb-4">
            {isLooksmaxx ? "Looksmaxx" : "Healthmaxx"} membership
          </span>

          <div className="flex items-baseline justify-center gap-1.5">
            <span className="font-display text-5xl font-bold tracking-tight">
              $199
            </span>
            <span className="text-zinc-500 text-lg">/year</span>
          </div>
          <p className="text-[12px] text-zinc-500 mt-1.5">
            HSA / FSA eligible &middot; Cancel anytime
          </p>
        </div>

        <div className="space-y-3 mb-8">
          {features.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08, ease }}
              className="flex items-center gap-3"
            >
              <svg
                className="w-4 h-4 text-orange-500 shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8l3.5 3.5L13 5" />
              </svg>
              <span className="text-[14px] text-zinc-300">{item}</span>
            </motion.div>
          ))}
        </div>

        <button
          onClick={handleCheckout}
          className="w-full px-8 py-4 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]"
        >
          Start membership
        </button>

        <p className="text-center text-[11px] text-zinc-600 mt-4">
          30-day satisfaction guarantee. No questions asked.
        </p>
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-4 text-[11px] text-zinc-700">
        <span className="flex items-center gap-1">
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <rect x="1" y="4" width="10" height="7" rx="1" />
            <path d="M3 4V3a3 3 0 016 0v1" />
          </svg>
          Secured by Stripe
        </span>
        <span>256-bit encryption</span>
      </div>
    </StepWrapper>
  );
}
