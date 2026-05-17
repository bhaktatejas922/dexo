"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { AestheticGoal } from "@/lib/types";

const goals: { id: AestheticGoal; label: string; desc: string }[] = [
  {
    id: "build_muscle",
    label: "Build muscle",
    desc: "Add lean mass while staying relatively lean",
  },
  {
    id: "lose_fat",
    label: "Lose fat",
    desc: "Cut body fat while preserving muscle",
  },
  {
    id: "recomp",
    label: "Recomposition",
    desc: "Lose fat and build muscle simultaneously",
  },
  {
    id: "proportion_optimization",
    label: "Proportion optimization",
    desc: "Sculpt toward the golden ratio ideal",
  },
];

export function AestheticGoalsStep() {
  const { state, dispatch } = useOnboarding();

  return (
    <StepWrapper
      title="What's your goal?"
      canContinue={!!state.data.aestheticGoal}
    >
      <div className="space-y-3">
        {goals.map((g) => {
          const active = state.data.aestheticGoal === g.id;
          return (
            <button
              key={g.id}
              onClick={() =>
                dispatch({
                  type: "UPDATE",
                  fields: { aestheticGoal: g.id },
                })
              }
              className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                active
                  ? "border-orange-500/40 bg-orange-500/[0.06]"
                  : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12] hover:bg-white/[0.03]"
              }`}
            >
              <p
                className={`text-[15px] font-medium ${
                  active ? "text-white" : "text-zinc-300"
                }`}
              >
                {g.label}
              </p>
              <p className="text-[13px] text-zinc-500 mt-0.5">{g.desc}</p>
            </button>
          );
        })}
      </div>
    </StepWrapper>
  );
}
