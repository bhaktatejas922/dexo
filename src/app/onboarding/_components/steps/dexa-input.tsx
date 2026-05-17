"use client";

import { useState } from "react";
import Image from "next/image";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import type { DexaData, RegionalData } from "@/lib/types";

const regions: { key: keyof RegionalData; label: string }[] = [
  { key: "leftArm", label: "Left arm" },
  { key: "rightArm", label: "Right arm" },
  { key: "trunk", label: "Trunk" },
  { key: "leftLeg", label: "Left leg" },
  { key: "rightLeg", label: "Right leg" },
];

const emptyRegion: RegionalData = {
  leftArm: 0,
  rightArm: 0,
  trunk: 0,
  leftLeg: 0,
  rightLeg: 0,
};

function RegionHighlight({
  region,
  active,
}: {
  region: keyof RegionalData;
  active: boolean;
}) {
  const color = active ? "fill-orange-500/30 stroke-orange-500" : "fill-zinc-100 stroke-zinc-300";
  const paths: Record<string, string> = {
    leftArm: "M28 42 L22 70 L18 70 L24 42Z",
    rightArm: "M52 42 L58 70 L62 70 L56 42Z",
    trunk: "M30 36 L50 36 L52 70 L28 70Z",
    leftLeg: "M30 72 L26 110 L34 110 L38 72Z",
    rightLeg: "M50 72 L54 110 L46 110 L42 72Z",
  };
  return <path d={paths[region]} className={`${color} transition-all duration-300`} strokeWidth="1" />;
}

export function DexaInputStep() {
  const { state, dispatch } = useOnboarding();
  const [hasScan, setHasScan] = useState<boolean | null>(state.data.hasDexaScan);
  const [lean, setLean] = useState<RegionalData>(
    state.data.dexaData?.leanMass || { ...emptyRegion }
  );
  const [fat, setFat] = useState<RegionalData>(
    state.data.dexaData?.fatMass || { ...emptyRegion }
  );
  const [bf, setBf] = useState(state.data.dexaData?.bodyFatPercentage || 0);
  const [activeRegion, setActiveRegion] = useState<keyof RegionalData | null>(null);

  if (hasScan === null) {
    return (
      <StepWrapper
        title="Do you have a recent DEXA scan?"
        subtitle="A DEXA scan gives us your exact body composition by region."
        hideContinue
      >
        <div className="space-y-3">
          {/* Decorative SVG reference */}
          <div className="flex justify-center mb-4">
            <Image src="/svg/dexa-regions.svg" alt="DEXA body regions" width={100} height={100} className="opacity-60" unoptimized />
          </div>
          <button
            onClick={() => {
              setHasScan(true);
              dispatch({ type: "UPDATE", fields: { hasDexaScan: true } });
            }}
            className="w-full text-left p-5 rounded-xl border border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100 transition-all"
          >
            <p className="text-[15px] font-medium text-zinc-600">
              Yes, I have one
            </p>
            <p className="text-[13px] text-zinc-400 mt-0.5">
              I&apos;ll enter my results manually
            </p>
          </button>
          <button
            onClick={() => {
              setHasScan(false);
              dispatch({ type: "UPDATE", fields: { hasDexaScan: false } });
              if (state.data.path) {
                dispatch({ type: "SET_STEP", step: "payment", direction: 1 });
              }
            }}
            className="w-full text-left p-5 rounded-xl border border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100 transition-all"
          >
            <p className="text-[15px] font-medium text-zinc-600">
              Not yet
            </p>
            <p className="text-[13px] text-zinc-400 mt-0.5">
              We&apos;ll schedule your first scan after signup
            </p>
          </button>
        </div>
      </StepWrapper>
    );
  }

  const totalLean = Object.values(lean).reduce((s, v) => s + v, 0);
  const totalFat = Object.values(fat).reduce((s, v) => s + v, 0);
  const valid = totalLean > 50 && totalFat > 5 && bf > 3 && bf < 60;

  function save() {
    const data: DexaData = {
      leanMass: lean,
      fatMass: fat,
      totalLeanMass: +totalLean.toFixed(1),
      totalFatMass: +totalFat.toFixed(1),
      bodyFatPercentage: bf,
    };
    dispatch({ type: "UPDATE", fields: { dexaData: data } });
  }

  const inputClass =
    "w-full px-3 py-3 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-900 text-[14px] text-center placeholder:text-zinc-400 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/30 transition-all";

  return (
    <StepWrapper
      title="Enter your DEXA data"
      subtitle="Copy the regional breakdown from your scan report."
      canContinue={valid}
      onContinue={() => {
        save();
        if (state.data.path) {
          dispatch({ type: "SET_STEP", step: "projection", direction: 1 });
        }
      }}
    >
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Body diagram + DEXA reference */}
        <div className="hidden lg:flex flex-col items-center gap-3 shrink-0">
          <svg viewBox="0 0 80 120" className="w-24 h-36">
            <circle cx="40" cy="16" r="10" className="fill-zinc-100 stroke-zinc-300" strokeWidth="1" />
            {regions.map((r) => (
              <RegionHighlight
                key={r.key}
                region={r.key}
                active={
                  activeRegion === r.key ||
                  lean[r.key] > 0 ||
                  fat[r.key] > 0
                }
              />
            ))}
          </svg>
          <Image src="/svg/dexa-regions.svg" alt="DEXA regions reference" width={80} height={80} className="opacity-50" unoptimized />
        </div>

        <div className="w-full space-y-5">
          <div>
            <p className="text-[11px] text-zinc-500 font-semibold tracking-[0.12em] uppercase mb-3">
              Lean mass (lbs)
            </p>
            <div className="grid grid-cols-5 gap-2">
              {regions.map((r) => (
                <div key={r.key}>
                  <label className="block text-[10px] text-zinc-400 mb-1 text-center">
                    {r.label}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={lean[r.key] || ""}
                    placeholder="0"
                    onFocus={() => setActiveRegion(r.key)}
                    onBlur={() => setActiveRegion(null)}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value) || 0;
                      setLean((prev) => ({ ...prev, [r.key]: v }));
                    }}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
            <p className="text-right text-[11px] text-zinc-400 mt-1">
              Total: {totalLean.toFixed(1)} lbs
            </p>
          </div>

          <div>
            <p className="text-[11px] text-zinc-500 font-semibold tracking-[0.12em] uppercase mb-3">
              Fat mass (lbs)
            </p>
            <div className="grid grid-cols-5 gap-2">
              {regions.map((r) => (
                <div key={r.key}>
                  <label className="block text-[10px] text-zinc-400 mb-1 text-center">
                    {r.label}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={fat[r.key] || ""}
                    placeholder="0"
                    onFocus={() => setActiveRegion(r.key)}
                    onBlur={() => setActiveRegion(null)}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value) || 0;
                      setFat((prev) => ({ ...prev, [r.key]: v }));
                    }}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
            <p className="text-right text-[11px] text-zinc-400 mt-1">
              Total: {totalFat.toFixed(1)} lbs
            </p>
          </div>

          <div>
            <p className="text-[11px] text-zinc-500 font-semibold tracking-[0.12em] uppercase mb-2">
              Body fat %
            </p>
            <input
              type="number"
              step="0.1"
              min={3}
              max={60}
              value={bf || ""}
              placeholder="e.g. 22.4"
              onChange={(e) => setBf(parseFloat(e.target.value) || 0)}
              className="w-32 px-4 py-3 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-900 text-[14px] placeholder:text-zinc-400 focus:outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/30 transition-all"
            />
          </div>
        </div>
      </div>
    </StepWrapper>
  );
}
