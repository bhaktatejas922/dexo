"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

const features = [
  {
    label: "100+ biomarkers",
    desc: "Comprehensive blood panel covering metabolic, cardiovascular, hormonal, and inflammatory markers",
  },
  {
    label: "Personalized protocol",
    desc: "Supplements, lifestyle changes, and follow-ups tailored to your data",
  },
  {
    label: "24/7 care team",
    desc: "Message your private medical team anytime, no appointments needed",
  },
  {
    label: "Year-over-year tracking",
    desc: "See exactly how your biomarkers change with each annual test",
  },
];

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

export function HealthPreviewStep() {
  const { state } = useOnboarding();

  return (
    <StepWrapper
      title={`Here's what you get, ${state.data.firstName || "friend"}`}
      continueLabel="Continue to payment"
    >
      <div className="space-y-5">
        <div className="flex justify-center mb-2">
          <Image src="/svg/health-dashboard.svg" alt="Health dashboard" width={120} height={120} className="opacity-50" unoptimized />
        </div>
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease }}
            className="flex gap-4 p-5 rounded-xl border border-white/[0.06] bg-white/[0.015]"
          >
            <div className="shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-orange-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8l3.5 3.5L13 5" />
              </svg>
            </div>
            <div>
              <p className="text-[14px] font-medium text-white">{f.label}</p>
              <p className="text-[12px] text-zinc-500 mt-0.5 leading-relaxed">
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </StepWrapper>
  );
}
