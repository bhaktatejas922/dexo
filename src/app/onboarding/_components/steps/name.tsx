"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

export function NameStep() {
  const { state, dispatch } = useOnboarding();

  return (
    <StepWrapper
      title="What should we call you?"
      canContinue={state.data.firstName.trim().length >= 1}
    >
      <input
        type="text"
        autoFocus
        value={state.data.firstName}
        onChange={(e) =>
          dispatch({ type: "UPDATE", fields: { firstName: e.target.value } })
        }
        placeholder="First name"
        className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[16px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all"
        onKeyDown={(e) => {
          if (e.key === "Enter" && state.data.firstName.trim()) {
            const btn = document.querySelector<HTMLButtonElement>(
              "button:not([disabled])"
            );
            btn?.click();
          }
        }}
      />
    </StepWrapper>
  );
}
