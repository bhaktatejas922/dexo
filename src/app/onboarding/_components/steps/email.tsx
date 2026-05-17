"use client";

import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailStep() {
  const { state, dispatch } = useOnboarding();
  const valid = emailRe.test(state.data.email);

  return (
    <StepWrapper title="Where do we reach you?" canContinue={valid}>
      <input
        type="email"
        autoFocus
        value={state.data.email}
        onChange={(e) =>
          dispatch({ type: "UPDATE", fields: { email: e.target.value } })
        }
        placeholder="you@email.com"
        className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[16px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all"
        onKeyDown={(e) => {
          if (e.key === "Enter" && valid) {
            document
              .querySelector<HTMLButtonElement>("button:not([disabled])")
              ?.click();
          }
        }}
      />
      <p className="mt-3 text-[12px] text-zinc-600">
        We&apos;ll send your results and protocol here.
      </p>
    </StepWrapper>
  );
}
