"use client";

import { useState } from "react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { ActivityLevel } from "@/lib/types";

const inputClass =
  "w-full px-4 py-3.5 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-900 text-[15px] placeholder:text-zinc-400 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/30 transition-all";

const levels: { id: ActivityLevel; label: string; desc: string }[] = [
  { id: "sedentary", label: "Sedentary", desc: "Little to no exercise" },
  { id: "lightly_active", label: "Light", desc: "1-3 days/week" },
  { id: "moderately_active", label: "Moderate", desc: "3-5 days/week" },
  { id: "very_active", label: "Very active", desc: "6-7 days/week" },
];

export function BodyStep() {
  const { state, dispatch } = useOnboarding();
  const d = state.data;

  const [feet, setFeet] = useState(d.heightInches ? Math.floor(d.heightInches / 12) : 5);
  const [inches, setInches] = useState(d.heightInches ? d.heightInches % 12 : 10);
  const [weight, setWeight] = useState(d.weightLbs || 0);

  function sync(f: number, i: number, w: number) {
    setFeet(f); setInches(i); setWeight(w);
    const h = f * 12 + i;
    dispatch({
      type: "UPDATE",
      fields: {
        heightInches: h > 48 ? h : null,
        weightLbs: w > 50 ? w : null,
      },
    });
  }

  const valid = feet * 12 + inches > 48 && weight > 50 && !!d.activityLevel;

  return (
    <StepWrapper title="Your body" canContinue={valid}>
      <div className="space-y-6 text-left">
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Height
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="relative">
              <input
                type="number" min={3} max={7} value={feet || ""} placeholder="5"
                onChange={(e) => sync(+e.target.value || 0, inches, weight)}
                className={inputClass}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">ft</span>
            </div>
            <div className="relative">
              <input
                type="number" min={0} max={11} value={inches || ""} placeholder="10"
                onChange={(e) => sync(feet, +e.target.value || 0, weight)}
                className={inputClass}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">in</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Weight
          </label>
          <div className="relative">
            <input
              type="number" min={50} max={500} value={weight || ""} placeholder="175"
              onChange={(e) => sync(feet, inches, +e.target.value || 0)}
              className={inputClass}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">lbs</span>
          </div>
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-2">
            Activity level
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {levels.map((l) => {
              const active = d.activityLevel === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => dispatch({ type: "UPDATE", fields: { activityLevel: l.id } })}
                  className={`text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                    active
                      ? "border-orange-400 bg-orange-50"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <p className={`text-[13px] font-medium ${active ? "text-zinc-900" : "text-zinc-500"}`}>{l.label}</p>
                  <p className="text-[11px] text-zinc-400">{l.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}
