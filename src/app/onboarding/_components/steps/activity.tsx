"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { ActivityLevel } from "@/lib/types";

const levels: { id: ActivityLevel; label: string; desc: string }[] = [
  {
    id: "sedentary",
    label: "Sedentary",
    desc: "Little to no exercise",
  },
  {
    id: "lightly_active",
    label: "Lightly active",
    desc: "Light exercise 1-3 days/week",
  },
  {
    id: "moderately_active",
    label: "Moderately active",
    desc: "Moderate exercise 3-5 days/week",
  },
  {
    id: "very_active",
    label: "Very active",
    desc: "Hard exercise 6-7 days/week",
  },
];

export function ActivityStep() {
  const { state, dispatch } = useOnboarding();

  return (
    <StepWrapper
      title="How active are you?"
      canContinue={!!state.data.activityLevel}
    >
      <div className="space-y-3">
        {levels.map((l) => {
          const selected = state.data.activityLevel === l.id;
          return (
            <button
              key={l.id}
              onClick={() =>
                dispatch({
                  type: "UPDATE",
                  fields: { activityLevel: l.id },
                })
              }
              className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                selected
                  ? "border-orange-500/40 bg-orange-500/[0.06]"
                  : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12] hover:bg-white/[0.03]"
              }`}
            >
              <p
                className={`text-[15px] font-medium ${
                  selected ? "text-white" : "text-zinc-300"
                }`}
              >
                {l.label}
              </p>
              <p className="text-[13px] text-zinc-500 mt-0.5">{l.desc}</p>
            </button>
          );
        })}
      </div>
    </StepWrapper>
  );
}
