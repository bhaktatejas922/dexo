"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import { StepWrapper } from "../step-wrapper";
import { calculateProjection } from "@/lib/golden-ratio";
import type { GoldenRatioProjection, RegionalData } from "@/lib/types";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const regionLabels: Record<keyof RegionalData, string> = {
  leftArm: "Left arm",
  rightArm: "Right arm",
  trunk: "Trunk",
  leftLeg: "Left leg",
  rightLeg: "Right leg",
};

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(+(eased * value).toFixed(1));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [value]);
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

function Bar({
  label,
  current,
  target,
  max,
  delay,
}: {
  label: string;
  current: number;
  target: number;
  max: number;
  delay: number;
}) {
  const currentPct = (current / max) * 100;
  const targetPct = (target / max) * 100;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11px]">
        <span className="text-zinc-500">{label}</span>
        <span className="text-zinc-400">
          {current.toFixed(1)} → {target.toFixed(1)} lbs
        </span>
      </div>
      <div className="relative h-3 rounded-full bg-zinc-100 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-zinc-300"
          initial={{ width: 0 }}
          animate={{ width: `${currentPct}%` }}
          transition={{ duration: 0.8, delay, ease }}
        />
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-orange-500/60"
          initial={{ width: 0 }}
          animate={{ width: `${targetPct}%` }}
          transition={{ duration: 1, delay: delay + 0.2, ease }}
        />
      </div>
    </div>
  );
}

export function ProjectionStep() {
  const { state, dispatch } = useOnboarding();
  const [loading, setLoading] = useState(true);
  const [projection, setProjection] = useState<GoldenRatioProjection | null>(
    state.data.projection
  );

  useEffect(() => {
    if (projection) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      if (state.data.dexaData && state.data.sex && state.data.activityLevel) {
        const result = calculateProjection(
          state.data.dexaData,
          state.data.sex,
          state.data.activityLevel
        );
        setProjection(result);
        dispatch({ type: "UPDATE", fields: { projection: result } });
      }
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, [state.data, dispatch, projection]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 rounded-full border-2 border-zinc-200 border-t-orange-500 mb-6"
        />
        <p className="font-display text-lg font-semibold">
          Building your roadmap...
        </p>
        <p className="text-[13px] text-zinc-400 mt-1">
          Mapping your body composition to phi
        </p>
      </div>
    );
  }

  if (!projection) {
    return (
      <StepWrapper title="Something went wrong" continueLabel="Continue to payment">
        <p className="text-zinc-500 text-[14px]">
          We couldn&apos;t generate your projection. You can continue and
          we&apos;ll calculate it after your next DEXA scan.
        </p>
      </StepWrapper>
    );
  }

  const allRegions = Object.keys(regionLabels) as (keyof RegionalData)[];
  const currentLeanByRegion = state.data.dexaData!.leanMass;
  const targetLeanByRegion: RegionalData = {
    leftArm: currentLeanByRegion.leftArm + projection.muscleGain.byRegion.leftArm,
    rightArm: currentLeanByRegion.rightArm + projection.muscleGain.byRegion.rightArm,
    trunk: currentLeanByRegion.trunk + projection.muscleGain.byRegion.trunk,
    leftLeg: currentLeanByRegion.leftLeg + projection.muscleGain.byRegion.leftLeg,
    rightLeg: currentLeanByRegion.rightLeg + projection.muscleGain.byRegion.rightLeg,
  };

  const maxLean = Math.max(
    ...allRegions.map((r) => Math.max(currentLeanByRegion[r], targetLeanByRegion[r]))
  );

  return (
    <StepWrapper
      title={`Your golden ratio roadmap`}
      subtitle={`${state.data.firstName}, here's your path to phi-proportioned physique.`}
      continueLabel="Continue to payment"
    >
      <div className="space-y-8 text-left">
        {/* Decorative SVG */}
        <div className="flex justify-center -mt-2 mb-2">
          <Image src="/svg/muscle-projection.svg" alt="" width={120} height={120} className="opacity-60" unoptimized />
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease }}
            className="p-5 rounded-xl border border-orange-200 bg-orange-50 text-center"
          >
            <p className="font-display text-2xl font-bold text-orange-600">
              +<CountUp value={projection.muscleGain.total} />
            </p>
            <p className="text-[11px] text-zinc-500 mt-1">lbs lean mass</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, ease }}
            className="p-5 rounded-xl border border-zinc-200 bg-zinc-50 text-center"
          >
            <p className="font-display text-2xl font-bold text-zinc-900">
              -<CountUp value={projection.fatLoss.total} />
            </p>
            <p className="text-[11px] text-zinc-500 mt-1">lbs fat</p>
          </motion.div>
        </div>

        {/* Ratio comparison */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease }}
          className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 bg-zinc-50"
        >
          <div className="text-center">
            <p className="text-[11px] text-zinc-400 mb-0.5">Current ratio</p>
            <p className="font-display text-lg font-bold text-zinc-500">
              {projection.current.upperToLowerRatio}
            </p>
          </div>
          <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10h12M12 6l4 4-4 4" />
          </svg>
          <div className="text-center">
            <p className="text-[11px] text-zinc-400 mb-0.5">Target ratio</p>
            <p className="font-display text-lg font-bold text-orange-600">
              {projection.target.upperToLowerRatio}
            </p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-zinc-400 mb-0.5">Golden ratio</p>
            <p className="font-display text-lg font-bold text-amber-600">
              1.618
            </p>
          </div>
        </motion.div>

        {/* Regional bars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease }}
        >
          <p className="text-[11px] text-zinc-500 font-semibold tracking-[0.12em] uppercase mb-4">
            Lean mass by region
          </p>
          <div className="space-y-4">
            {allRegions.map((r, i) => (
              <Bar
                key={r}
                label={regionLabels[r]}
                current={currentLeanByRegion[r]}
                target={targetLeanByRegion[r]}
                max={maxLean * 1.15}
                delay={0.7 + i * 0.08}
              />
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3 text-[10px] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-2 rounded-sm bg-zinc-300" />
              Current
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-2 rounded-sm bg-orange-500/60" />
              Target
            </span>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1, ease }}
          className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 text-center"
        >
          <p className="text-[12px] text-zinc-500">Estimated timeline</p>
          <p className="font-display text-xl font-bold mt-1">
            ~{projection.timeline.estimatedWeeks} weeks
          </p>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            {projection.target.bodyFatPct}% body fat target &middot;{" "}
            {projection.target.totalWeight} lbs total
          </p>
        </motion.div>
      </div>
    </StepWrapper>
  );
}
