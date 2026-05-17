"use client";

import type { ReactNode } from "react";
import { useOnboarding } from "./onboarding-context";
import { getNextStep, getPrevStep } from "@/lib/step-config";
import type { StepId } from "@/lib/step-config";

interface StepWrapperProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  continueLabel?: string;
  canContinue?: boolean;
  onContinue?: () => void;
  hideBack?: boolean;
  hideContinue?: boolean;
}

function PathBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 800 1200"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="trailFade" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.025" />
          <stop offset="50%" stopColor="white" stopOpacity="0.015" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Converging path edges — subtle perspective road */}
      <path
        d="M360,0 Q385,400 400,1200"
        stroke="url(#trailFade)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M440,0 Q415,400 400,1200"
        stroke="url(#trailFade)"
        strokeWidth="1"
        fill="none"
      />
      {/* Center dashes */}
      <path
        d="M400,0 L400,1200"
        stroke="rgba(249,115,22,0.03)"
        strokeWidth="0.5"
        fill="none"
        strokeDasharray="6 28"
      />
      {/* Faint horizon glow */}
      <circle
        cx="400"
        cy="0"
        r="200"
        fill="rgba(249,115,22,0.015)"
      />
    </svg>
  );
}

export function StepWrapper({
  children,
  title,
  subtitle,
  continueLabel = "Continue",
  canContinue = true,
  onContinue,
  hideBack = false,
  hideContinue = false,
}: StepWrapperProps) {
  const { state, dispatch } = useOnboarding();

  function goNext() {
    if (onContinue) {
      onContinue();
      return;
    }
    if (!state.data.path) return;
    const next = getNextStep(state.step, state.data.path);
    if (next) dispatch({ type: "SET_STEP", step: next, direction: 1 });
  }

  function goBack() {
    if (!state.data.path) return;
    const prev = getPrevStep(state.step, state.data.path);
    if (prev) dispatch({ type: "SET_STEP", step: prev, direction: -1 });
  }

  const hasPrev = state.data.path
    ? getPrevStep(state.step, state.data.path)
    : null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-6 py-16 overflow-hidden">
      <PathBackground />

      <div className="relative z-10 w-full max-w-md text-center">
        <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-bold tracking-[-0.02em] leading-tight mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-zinc-500 text-[15px] leading-relaxed mb-10">
            {subtitle}
          </p>
        )}
        {!subtitle && <div className="mb-10" />}

        <div className="w-full">{children}</div>

        {!hideContinue && (
          <button
            onClick={goNext}
            disabled={!canContinue}
            className="mt-10 w-full px-10 py-4 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)] disabled:opacity-20 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:bg-orange-500"
          >
            {continueLabel}
          </button>
        )}

        {!hideBack && hasPrev && (
          <button
            onClick={goBack}
            className="mt-4 text-[13px] text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            Go back
          </button>
        )}
      </div>
    </div>
  );
}

export function goToStep(
  dispatch: (action: {
    type: "SET_STEP";
    step: StepId;
    direction: 1 | -1;
  }) => void,
  step: StepId,
  direction: 1 | -1 = 1
) {
  dispatch({ type: "SET_STEP", step, direction });
}
