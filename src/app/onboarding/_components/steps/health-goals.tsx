"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { HealthGoal } from "@/lib/types";

const goals: { id: HealthGoal; label: string }[] = [
  { id: "longevity", label: "Longevity" },
  { id: "heart_health", label: "Heart health" },
  { id: "hormonal_balance", label: "Hormonal balance" },
  { id: "energy_performance", label: "Energy & performance" },
  { id: "weight_management", label: "Weight management" },
  { id: "disease_prevention", label: "Disease prevention" },
  { id: "sleep_quality", label: "Sleep quality" },
];

const historyOptions = [
  { id: "heart_disease", label: "Heart disease" },
  { id: "diabetes", label: "Diabetes" },
  { id: "cancer", label: "Cancer" },
  { id: "autoimmune", label: "Autoimmune" },
];

export function HealthGoalsStep() {
  const { state, dispatch } = useOnboarding();
  const d = state.data;

  function toggleGoal(id: HealthGoal) {
    const next = d.healthGoals.includes(id)
      ? d.healthGoals.filter((g) => g !== id)
      : d.healthGoals.length < 3
        ? [...d.healthGoals, id]
        : d.healthGoals;
    dispatch({ type: "UPDATE", fields: { healthGoals: next } });
  }

  function toggleHistory(id: string) {
    const next = d.familyHistory.includes(id)
      ? d.familyHistory.filter((s) => s !== id)
      : [...d.familyHistory, id];
    dispatch({ type: "UPDATE", fields: { familyHistory: next } });
  }

  return (
    <StepWrapper
      title="Your health priorities"
      canContinue={d.healthGoals.length >= 1}
    >
      <div className="space-y-8 text-left">
        {/* Goals */}
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-3">
            What matters most? <span className="text-zinc-700">Pick up to 3</span>
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {goals.map((g) => {
              const active = d.healthGoals.includes(g.id);
              return (
                <button
                  key={g.id}
                  onClick={() => toggleGoal(g.id)}
                  className={`text-left px-4 py-3 rounded-xl border text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? "border-orange-500/40 bg-orange-500/[0.06] text-white"
                      : "border-white/[0.06] bg-white/[0.015] text-zinc-400 hover:border-white/[0.12]"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Family history */}
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-3">
            Family history <span className="text-zinc-700">Optional</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {historyOptions.map((o) => {
              const active = d.familyHistory.includes(o.id);
              return (
                <button
                  key={o.id}
                  onClick={() => toggleHistory(o.id)}
                  className={`px-3.5 py-2 rounded-lg border text-[12px] font-medium transition-all duration-200 ${
                    active
                      ? "border-orange-500/30 bg-orange-500/[0.05] text-orange-400"
                      : "border-white/[0.06] bg-white/[0.015] text-zinc-500 hover:border-white/[0.12]"
                  }`}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Anything else <span className="text-zinc-700">Optional</span>
          </label>
          <textarea
            value={d.healthNotes}
            onChange={(e) => dispatch({ type: "UPDATE", fields: { healthNotes: e.target.value } })}
            placeholder="Medications, conditions, or concerns..."
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[14px] placeholder:text-zinc-700 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all resize-none"
          />
        </div>
      </div>
    </StepWrapper>
  );
}
