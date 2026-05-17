"use client";

import Image from "next/image";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { AestheticGoal } from "@/lib/types";

const goals: { id: AestheticGoal; label: string; desc: string }[] = [
  { id: "build_muscle", label: "Build muscle", desc: "Add lean mass" },
  { id: "lose_fat", label: "Lose fat", desc: "Cut while preserving muscle" },
  { id: "recomp", label: "Recomp", desc: "Both simultaneously" },
  { id: "proportion_optimization", label: "Proportions", desc: "Sculpt to golden ratio" },
];

export function LooksmaxxGoalsStep() {
  const { state, dispatch } = useOnboarding();
  const d = state.data;

  return (
    <StepWrapper
      title="Your physique goals"
      canContinue={!!d.aestheticGoal}
      continueLabel="Got it, continue"
    >
      <div className="space-y-8 text-left">
        {/* Goal selection */}
        <div>
          <label className="block text-[11px] text-zinc-500 font-semibold tracking-[0.1em] uppercase mb-3">
            Primary goal
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {goals.map((g) => {
              const active = d.aestheticGoal === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => dispatch({ type: "UPDATE", fields: { aestheticGoal: g.id } })}
                  className={`text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                    active
                      ? "border-orange-500/40 bg-orange-500/[0.06]"
                      : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12]"
                  }`}
                >
                  <p className={`text-[13px] font-medium ${active ? "text-white" : "text-zinc-400"}`}>{g.label}</p>
                  <p className="text-[11px] text-zinc-600">{g.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Golden ratio method — always visible */}
        <div className="pt-2 border-t border-white/[0.04]">
          <p className="text-[11px] text-orange-500 font-semibold tracking-[0.1em] uppercase mb-4">
            The golden ratio method
          </p>

          {/* Phi ratio illustration */}
          <div className="mb-5 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 flex gap-5 items-center">
            <Image
              src="/svg/golden-ratio-body.svg"
              alt="Golden ratio body proportions"
              width={80}
              height={140}
              className="opacity-60 shrink-0"
              unoptimized
            />
            <div>
              <p className="text-[13px] text-zinc-300 font-medium mb-1">
                Phi (φ = 1.618) defines ideal proportions
              </p>
              <p className="text-[12px] text-zinc-500 leading-relaxed">
                Shoulder-to-waist, upper-to-lower body mass. We map your DEXA scan data against these ratios.
              </p>
              <div className="flex gap-4 mt-3">
                <div className="text-center">
                  <p className="font-display text-lg font-bold text-orange-400">1.618</p>
                  <p className="text-[10px] text-zinc-600">shoulder : waist</p>
                </div>
                <div className="w-px bg-white/[0.06]" />
                <div className="text-center">
                  <p className="font-display text-lg font-bold text-orange-400">φ</p>
                  <p className="text-[10px] text-zinc-600">upper : lower</p>
                </div>
              </div>
            </div>
          </div>

          {/* How it works — compact */}
          <div className="space-y-3">
            {[
              { n: "1", title: "DEXA reveals your blueprint", desc: "Exact lean mass and fat mass across 5 body regions." },
              { n: "2", title: "Muscle gain follows your pattern", desc: "Hypertrophy distributes proportionally to existing muscle. We calculate total lbs to add." },
              { n: "3", title: "Fat loss is systemic", desc: "We model how proportions improve as overall body fat decreases to your target." },
            ].map((s) => (
              <div key={s.n} className="flex gap-3 items-start">
                <span className="shrink-0 w-5 h-5 rounded-full bg-orange-500/10 text-orange-400 text-[10px] font-bold flex items-center justify-center mt-0.5">
                  {s.n}
                </span>
                <div>
                  <p className="text-[12px] text-zinc-300 font-medium">{s.title}</p>
                  <p className="text-[11px] text-zinc-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}
