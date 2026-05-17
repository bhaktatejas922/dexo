"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import type { OnboardingPath } from "@/lib/types";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const LEFT_PATH = "M400,480 C370,400 280,310 200,210 C160,155 145,105 145,55";
const RIGHT_PATH = "M400,480 C430,400 520,310 600,210 C640,155 655,105 655,55";

const leftPoints = [
  { x: 400, y: 480 },
  { x: 375, y: 420 },
  { x: 325, y: 350 },
  { x: 265, y: 275 },
  { x: 215, y: 200 },
  { x: 175, y: 130 },
  { x: 145, y: 55 },
];

const rightPoints = [
  { x: 400, y: 480 },
  { x: 425, y: 420 },
  { x: 475, y: 350 },
  { x: 535, y: 275 },
  { x: 585, y: 200 },
  { x: 625, y: 130 },
  { x: 655, y: 55 },
];

function RunwayDot({
  x,
  y,
  delay,
  color,
  active,
}: {
  x: number;
  y: number;
  delay: number;
  color: string;
  active: boolean;
}) {
  return (
    <motion.circle
      cx={x}
      cy={y}
      r={active ? 2.5 : 1.5}
      fill={color}
      initial={{ opacity: 0 }}
      animate={{
        opacity: active ? [0, 0.9, 0] : [0, 0.3, 0],
      }}
      transition={{
        duration: 2.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export function ForkStep() {
  const { dispatch } = useOnboarding();
  const [hovered, setHovered] = useState<OnboardingPath | null>(null);

  function choose(path: OnboardingPath) {
    dispatch({ type: "UPDATE", fields: { path } });
    dispatch({ type: "SET_STEP", step: "name", direction: 1 });
  }

  const leftActive = hovered === "healthmaxx";
  const rightActive = hovered === "looksmaxx";

  return (
    <div className="flex flex-col items-center justify-end min-h-[calc(100vh-56px)] px-6 pb-12 sm:pb-16 relative overflow-hidden select-none">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#0a0a0e] to-[#0e0c14]" />
      <div className="gradient-orb w-[400px] h-[400px] bg-orange-500/[0.03] top-0 left-1/4" />
      <div className="gradient-orb w-[400px] h-[400px] bg-amber-500/[0.03] top-0 right-1/4" />

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* The SVG path visualization */}
        <div className="relative w-full" style={{ aspectRatio: "800 / 540" }}>
          <svg
            viewBox="0 0 800 540"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glowStrong">
                <feGaussianBlur stdDeviation="12" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="leftGrad" x1="0.5" y1="1" x2="0.2" y2="0">
                <stop offset="0%" stopColor="rgba(249,115,22,0.06)" />
                <stop offset="100%" stopColor="rgba(249,115,22,0.5)" />
              </linearGradient>
              <linearGradient id="leftGradHot" x1="0.5" y1="1" x2="0.2" y2="0">
                <stop offset="0%" stopColor="rgba(249,115,22,0.15)" />
                <stop offset="100%" stopColor="rgba(249,115,22,0.9)" />
              </linearGradient>
              <linearGradient id="rightGrad" x1="0.5" y1="1" x2="0.8" y2="0">
                <stop offset="0%" stopColor="rgba(251,191,36,0.06)" />
                <stop offset="100%" stopColor="rgba(251,191,36,0.5)" />
              </linearGradient>
              <linearGradient id="rightGradHot" x1="0.5" y1="1" x2="0.8" y2="0">
                <stop offset="0%" stopColor="rgba(251,191,36,0.15)" />
                <stop offset="100%" stopColor="rgba(251,191,36,0.9)" />
              </linearGradient>
            </defs>

            {/* Ground plane hint */}
            <ellipse
              cx="400"
              cy="500"
              rx="300"
              ry="30"
              fill="url(#radialGround)"
              opacity="0.04"
            />

            {/* Left path */}
            <motion.path
              d={LEFT_PATH}
              fill="none"
              stroke={leftActive ? "url(#leftGradHot)" : "url(#leftGrad)"}
              strokeWidth={leftActive ? 2.5 : 1.5}
              strokeLinecap="round"
              filter={leftActive ? "url(#glowStrong)" : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.3, ease }}
            />

            {/* Right path */}
            <motion.path
              d={RIGHT_PATH}
              fill="none"
              stroke={rightActive ? "url(#rightGradHot)" : "url(#rightGrad)"}
              strokeWidth={rightActive ? 2.5 : 1.5}
              strokeLinecap="round"
              filter={rightActive ? "url(#glowStrong)" : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.3, ease }}
            />

            {/* Runway dots along left path */}
            {leftPoints.slice(1).map((p, i) => (
              <RunwayDot
                key={`l${i}`}
                x={p.x}
                y={p.y}
                delay={i * 0.35}
                color="#f97316"
                active={leftActive}
              />
            ))}

            {/* Runway dots along right path */}
            {rightPoints.slice(1).map((p, i) => (
              <RunwayDot
                key={`r${i}`}
                x={p.x}
                y={p.y}
                delay={i * 0.35}
                color="#fbbf24"
                active={rightActive}
              />
            ))}

            {/* Starting point — you are here */}
            <motion.circle
              cx={400}
              cy={480}
              r={5}
              fill="#f97316"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease }}
            />
            <motion.circle
              cx={400}
              cy={480}
              r={5}
              fill="transparent"
              stroke="rgba(249,115,22,0.4)"
              strokeWidth={1}
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {/* Destination beacons */}
            <motion.circle
              cx={145}
              cy={55}
              r={leftActive ? 7 : 4}
              fill={leftActive ? "#f97316" : "rgba(249,115,22,0.4)"}
              filter={leftActive ? "url(#glow)" : undefined}
              transition={{ duration: 0.3 }}
            />
            <motion.circle
              cx={655}
              cy={55}
              r={rightActive ? 7 : 4}
              fill={rightActive ? "#fbbf24" : "rgba(251,191,36,0.4)"}
              filter={rightActive ? "url(#glow)" : undefined}
              transition={{ duration: 0.3 }}
            />
          </svg>

          {/* Destination cards — positioned over SVG */}
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8, ease }}
            onClick={() => choose("healthmaxx")}
            onMouseEnter={() => setHovered("healthmaxx")}
            onMouseLeave={() => setHovered(null)}
            className={`absolute left-[2%] sm:left-[4%] top-0 w-[42%] sm:w-[32%] text-left transition-all duration-300 ${
              leftActive ? "scale-[1.03]" : rightActive ? "opacity-40" : ""
            }`}
          >
            <div className={`p-5 sm:p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
              leftActive
                ? "border-orange-500/30 bg-orange-500/[0.06]"
                : "border-white/[0.04] bg-white/[0.02]"
            }`}>
              <p className="font-display text-base sm:text-xl font-bold tracking-tight mb-0.5">
                Healthmaxx
              </p>
              <p className="text-orange-500/70 text-[11px] sm:text-[12px] font-medium mb-2">
                Optimize from the inside out
              </p>
              <p className="text-zinc-500 text-[11px] sm:text-[12px] leading-relaxed hidden sm:block">
                Biomarkers, longevity protocols, disease prevention. 100+ markers tracked year over year.
              </p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.9, ease }}
            onClick={() => choose("looksmaxx")}
            onMouseEnter={() => setHovered("looksmaxx")}
            onMouseLeave={() => setHovered(null)}
            className={`absolute right-[2%] sm:right-[4%] top-0 w-[42%] sm:w-[32%] text-left transition-all duration-300 ${
              rightActive ? "scale-[1.03]" : leftActive ? "opacity-40" : ""
            }`}
          >
            <div className={`p-5 sm:p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
              rightActive
                ? "border-amber-500/30 bg-amber-500/[0.06]"
                : "border-white/[0.04] bg-white/[0.02]"
            }`}>
              <p className="font-display text-base sm:text-xl font-bold tracking-tight mb-0.5">
                Looksmaxx
              </p>
              <p className="text-amber-500/70 text-[11px] sm:text-[12px] font-medium mb-2">
                Build your ideal physique
              </p>
              <p className="text-zinc-500 text-[11px] sm:text-[12px] leading-relaxed hidden sm:block">
                DEXA-powered body composition mapped to the golden ratio. A precise roadmap in pounds.
              </p>
            </div>
          </motion.button>
        </div>

        {/* Title below the paths */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1, ease }}
          className="text-center mt-4"
        >
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-zinc-300">
            Choose your path
          </h1>
          <p className="text-zinc-600 text-[13px] mt-1">
            Different goals, different journeys
          </p>
        </motion.div>
      </div>
    </div>
  );
}
