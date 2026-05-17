"use client";

import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import type { OnboardingPath } from "@/lib/types";

const paths = [
  {
    id: "healthmaxx" as OnboardingPath,
    title: "Healthmaxx",
    subtitle: "Optimize from the inside out",
    description:
      "Biomarkers, longevity protocols, and disease prevention. Track 100+ markers year over year.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 8c-3-5-10-5-12 1s2 12 12 19c10-7 14-13 12-19s-9-6-12-1z" />
      </svg>
    ),
    gradient: "from-rose-500/10 via-orange-500/5 to-transparent",
    borderHover: "hover:border-orange-500/30",
  },
  {
    id: "looksmaxx" as OnboardingPath,
    title: "Looksmaxx",
    subtitle: "Build your ideal physique",
    description:
      "DEXA-powered body composition analysis mapped to the golden ratio. A precise roadmap in pounds.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="10" r="5" />
        <path d="M12 35V24a8 8 0 0116 0v11" />
        <path d="M16 28h8" />
      </svg>
    ),
    gradient: "from-amber-500/10 via-yellow-500/5 to-transparent",
    borderHover: "hover:border-amber-500/30",
  },
];

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

export function ForkStep() {
  const { dispatch } = useOnboarding();

  function choose(path: OnboardingPath) {
    dispatch({ type: "UPDATE", fields: { path } });
    dispatch({ type: "SET_STEP", step: "name", direction: 1 });
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="text-center mb-12"
      >
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-[-0.03em] leading-tight mb-3">
          Choose your path
        </h1>
        <p className="text-zinc-500 text-[15px]">
          Different goals, different journeys. Pick yours.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
        {paths.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
            onClick={() => choose(p.id)}
            className={`group relative text-left p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] ${p.borderHover} transition-all duration-300 hover:bg-white/[0.03] hover:scale-[1.02] active:scale-[0.98] overflow-hidden`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

            <div className="relative">
              <div className="text-zinc-600 group-hover:text-orange-400 transition-colors duration-300 mb-6">
                {p.icon}
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight mb-1">
                {p.title}
              </h2>
              <p className="text-orange-500/80 text-[13px] font-medium mb-3">
                {p.subtitle}
              </p>
              <p className="text-zinc-500 text-[13px] leading-relaxed">
                {p.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-[13px] text-zinc-600 group-hover:text-zinc-400 transition-colors">
                <span>Select</span>
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
