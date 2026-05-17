"use client";

import { useState } from "react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";

export function MeasurementsStep() {
  const { state, dispatch } = useOnboarding();

  const [feet, setFeet] = useState(
    state.data.heightInches ? Math.floor(state.data.heightInches / 12) : 5
  );
  const [inches, setInches] = useState(
    state.data.heightInches ? state.data.heightInches % 12 : 10
  );
  const [weight, setWeight] = useState(state.data.weightLbs || 0);

  function sync(f: number, i: number, w: number) {
    const totalInches = f * 12 + i;
    dispatch({
      type: "UPDATE",
      fields: {
        heightInches: totalInches > 0 ? totalInches : null,
        weightLbs: w > 0 ? w : null,
      },
    });
  }

  const valid = feet * 12 + inches > 48 && weight > 50;

  const inputClass =
    "w-full px-4 py-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[15px] placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all";

  return (
    <StepWrapper title="Your measurements" canContinue={valid}>
      <div className="space-y-5">
        <div>
          <label className="block text-[12px] text-zinc-500 font-medium mb-2 tracking-wide uppercase">
            Height
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <input
                type="number"
                min={3}
                max={7}
                value={feet || ""}
                onChange={(e) => {
                  const v = parseInt(e.target.value) || 0;
                  setFeet(v);
                  sync(v, inches, weight);
                }}
                placeholder="5"
                className={inputClass}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 text-sm">
                ft
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                min={0}
                max={11}
                value={inches || ""}
                onChange={(e) => {
                  const v = parseInt(e.target.value) || 0;
                  setInches(v);
                  sync(feet, v, weight);
                }}
                placeholder="10"
                className={inputClass}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 text-sm">
                in
              </span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[12px] text-zinc-500 font-medium mb-2 tracking-wide uppercase">
            Weight
          </label>
          <div className="relative">
            <input
              type="number"
              min={50}
              max={500}
              value={weight || ""}
              onChange={(e) => {
                const v = parseInt(e.target.value) || 0;
                setWeight(v);
                sync(feet, inches, v);
              }}
              placeholder="175"
              className={inputClass}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 text-sm">
              lbs
            </span>
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}
