"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { BiologicalSex } from "@/lib/types";

const options: { id: BiologicalSex; label: string; icon: React.ReactNode }[] = [
  {
    id: "male",
    label: "Male",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="18" r="7" />
        <path d="M17 11l7-7M19 4h5v5" />
      </svg>
    ),
  },
  {
    id: "female",
    label: "Female",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="11" r="7" />
        <path d="M14 18v8M10 23h8" />
      </svg>
    ),
  },
];

export function SexStep() {
  const { state, dispatch } = useOnboarding();

  function select(sex: BiologicalSex) {
    dispatch({ type: "UPDATE", fields: { sex } });
  }

  return (
    <StepWrapper
      title="Biological sex"
      subtitle="Hormones affect reference ranges for biomarkers and body composition targets."
      canContinue={!!state.data.sex}
    >
      <div className="grid grid-cols-2 gap-4">
        {options.map((o) => {
          const selected = state.data.sex === o.id;
          return (
            <button
              key={o.id}
              onClick={() => select(o.id)}
              className={`group flex flex-col items-center gap-3 p-7 rounded-2xl border transition-all duration-200 ${
                selected
                  ? "border-orange-500/40 bg-orange-500/[0.06]"
                  : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12] hover:bg-white/[0.03]"
              }`}
            >
              <div
                className={`transition-colors duration-200 ${
                  selected ? "text-orange-400" : "text-zinc-600 group-hover:text-zinc-400"
                }`}
              >
                {o.icon}
              </div>
              <span
                className={`text-[15px] font-medium ${
                  selected ? "text-white" : "text-zinc-400"
                }`}
              >
                {o.label}
              </span>
            </button>
          );
        })}
      </div>
    </StepWrapper>
  );
}
