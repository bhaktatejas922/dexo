"use client";

import Image from "next/image";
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
        {/* Decorative SVG */}
        <div className="flex justify-center -mt-4 mb-2">
          <Image src="/svg/golden-ratio-spiral.svg" alt="" width={100} height={100} className="opacity-50" unoptimized />
        </div>

        {/* Goals */}
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-3">
            What matters most? <span className="text-zinc-300">Pick up to 3</span>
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
                      ? "border-orange-400 bg-orange-50 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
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
            Family history <span className="text-zinc-300">Optional</span>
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
                      ? "border-orange-300 bg-orange-50 text-orange-600"
                      : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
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
            Anything else <span className="text-zinc-300">Optional</span>
          </label>
          <textarea
            value={d.healthNotes}
            onChange={(e) => dispatch({ type: "UPDATE", fields: { healthNotes: e.target.value } })}
            placeholder="Medications, conditions, or concerns..."
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-900 text-[14px] placeholder:text-zinc-400 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/30 transition-all resize-none"
          />
        </div>
      </div>
    </StepWrapper>
  );
}
