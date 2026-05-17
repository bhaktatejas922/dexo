"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

const historyOptions = [
  { id: "heart_disease", label: "Heart disease" },
  { id: "diabetes", label: "Diabetes" },
  { id: "cancer", label: "Cancer" },
  { id: "autoimmune", label: "Autoimmune conditions" },
  { id: "none", label: "None of the above" },
];

export function HealthContextStep() {
  const { state, dispatch } = useOnboarding();
  const selected = state.data.familyHistory;

  function toggle(id: string) {
    if (id === "none") {
      dispatch({ type: "UPDATE", fields: { familyHistory: ["none"] } });
      return;
    }
    const without = selected.filter((s) => s !== "none");
    const next = without.includes(id)
      ? without.filter((s) => s !== id)
      : [...without, id];
    dispatch({ type: "UPDATE", fields: { familyHistory: next } });
  }

  return (
    <StepWrapper
      title="Anything we should know?"
      subtitle="Family health history helps us interpret your results. Optional."
      canContinue
      continueLabel={selected.length ? "Continue" : "Skip"}
    >
      <div className="space-y-5">
        <div>
          <p className="text-[12px] text-zinc-500 font-medium tracking-wide uppercase mb-3">
            Family history
          </p>
          <div className="space-y-2.5">
            {historyOptions.map((o) => {
              const active = selected.includes(o.id);
              return (
                <button
                  key={o.id}
                  onClick={() => toggle(o.id)}
                  className={`w-full text-left px-5 py-3.5 rounded-xl border transition-all duration-200 ${
                    active
                      ? "border-orange-500/40 bg-orange-500/[0.06]"
                      : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12]"
                  }`}
                >
                  <span
                    className={`text-[14px] ${
                      active ? "text-white" : "text-zinc-400"
                    }`}
                  >
                    {o.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[12px] text-zinc-500 font-medium tracking-wide uppercase mb-2">
            Anything else
          </p>
          <textarea
            value={state.data.healthNotes}
            onChange={(e) =>
              dispatch({
                type: "UPDATE",
                fields: { healthNotes: e.target.value },
              })
            }
            placeholder="Medications, conditions, or concerns..."
            rows={3}
            className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[14px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all resize-none"
          />
        </div>
      </div>

      <p className="text-center text-[12px] text-zinc-600 mt-4">
        Thank you for sharing. This helps us serve you better.
      </p>
    </StepWrapper>
  );
}
