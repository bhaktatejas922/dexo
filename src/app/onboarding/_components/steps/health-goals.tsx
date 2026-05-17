"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { HealthGoal } from "@/lib/types";

const goals: { id: HealthGoal; label: string; icon: string }[] = [
  { id: "longevity", label: "Longevity", icon: "⏳" },
  { id: "heart_health", label: "Heart health", icon: "♡" },
  { id: "hormonal_balance", label: "Hormonal balance", icon: "◎" },
  { id: "energy_performance", label: "Energy & performance", icon: "⚡" },
  { id: "weight_management", label: "Weight management", icon: "⊘" },
  { id: "disease_prevention", label: "Disease prevention", icon: "✦" },
  { id: "sleep_quality", label: "Sleep quality", icon: "☾" },
];

export function HealthGoalsStep() {
  const { state, dispatch } = useOnboarding();
  const selected = state.data.healthGoals;

  function toggle(id: HealthGoal) {
    const next = selected.includes(id)
      ? selected.filter((g) => g !== id)
      : selected.length < 3
        ? [...selected, id]
        : selected;
    dispatch({ type: "UPDATE", fields: { healthGoals: next } });
  }

  return (
    <StepWrapper
      title="What matters most to you?"
      subtitle="Pick up to 3. We'll prioritize your biomarker panel accordingly."
      canContinue={selected.length >= 1}
    >
      <div className="grid grid-cols-2 gap-3">
        {goals.map((g) => {
          const active = selected.includes(g.id);
          return (
            <button
              key={g.id}
              onClick={() => toggle(g.id)}
              className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                active
                  ? "border-orange-500/40 bg-orange-500/[0.06]"
                  : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12] hover:bg-white/[0.03]"
              }`}
            >
              <span className="block text-lg mb-1 opacity-60">{g.icon}</span>
              <span
                className={`text-[13px] font-medium ${
                  active ? "text-white" : "text-zinc-400"
                }`}
              >
                {g.label}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-center text-[12px] text-zinc-600 mt-4">
        {selected.length}/3 selected
      </p>
    </StepWrapper>
  );
}
