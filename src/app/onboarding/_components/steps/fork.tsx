"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";
import type { OnboardingPath } from "@/lib/types";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const TOP_PATH = "M70,250 C260,250 420,90 940,90";
const BOT_PATH = "M70,250 C260,250 420,410 940,410";

const topDots = [
  { x: 150, y: 250 }, { x: 260, y: 240 }, { x: 380, y: 190 },
  { x: 520, y: 140 }, { x: 660, y: 110 }, { x: 800, y: 95 },
];
const botDots = [
  { x: 150, y: 250 }, { x: 260, y: 260 }, { x: 380, y: 310 },
  { x: 520, y: 360 }, { x: 660, y: 390 }, { x: 800, y: 405 },
];

function Dot({
  x, y, delay, color, active,
}: {
  x: number; y: number; delay: number; color: string; active: boolean;
}) {
  return (
    <motion.circle
      cx={x} cy={y}
      r={active ? 2.5 : 1.5}
      fill={color}
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? [0, 0.9, 0] : [0, 0.25, 0] }}
      transition={{ duration: 2.2, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function ForkStep() {
  const { dispatch } = useOnboarding();
  const [hovered, setHovered] = useState<OnboardingPath | null>(null);

  function choose(path: OnboardingPath) {
    dispatch({ type: "UPDATE", fields: { path } });
    dispatch({ type: "SET_STEP", step: "basics", direction: 1 });
  }

  const topActive = hovered === "healthmaxx";
  const botActive = hovered === "looksmaxx";

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-56px)] px-4 sm:px-8 relative overflow-hidden select-none">
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#0a0a0e] to-[#0c0a10]" />
      <div className="gradient-orb w-[300px] h-[300px] bg-orange-500/[0.03] top-[10%] right-[20%]" />
      <div className="gradient-orb w-[300px] h-[300px] bg-amber-500/[0.03] bottom-[10%] right-[20%]" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Desktop: horizontal SVG layout */}
        <div className="hidden md:block relative w-full" style={{ aspectRatio: "1000 / 500" }}>
          <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="8" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <linearGradient id="tg" x1="0" y1="0.5" x2="1" y2="0.2">
                <stop offset="0%" stopColor="rgba(249,115,22,0.06)" />
                <stop offset="100%" stopColor="rgba(249,115,22,0.5)" />
              </linearGradient>
              <linearGradient id="tgH" x1="0" y1="0.5" x2="1" y2="0.2">
                <stop offset="0%" stopColor="rgba(249,115,22,0.15)" />
                <stop offset="100%" stopColor="rgba(249,115,22,0.9)" />
              </linearGradient>
              <linearGradient id="bg" x1="0" y1="0.5" x2="1" y2="0.8">
                <stop offset="0%" stopColor="rgba(251,191,36,0.06)" />
                <stop offset="100%" stopColor="rgba(251,191,36,0.5)" />
              </linearGradient>
              <linearGradient id="bgH" x1="0" y1="0.5" x2="1" y2="0.8">
                <stop offset="0%" stopColor="rgba(251,191,36,0.15)" />
                <stop offset="100%" stopColor="rgba(251,191,36,0.9)" />
              </linearGradient>
            </defs>

            {/* Top path → Healthmaxx */}
            <motion.path
              d={TOP_PATH} fill="none"
              stroke={topActive ? "url(#tgH)" : "url(#tg)"}
              strokeWidth={topActive ? 2.5 : 1.5}
              strokeLinecap="round"
              filter={topActive ? "url(#glow)" : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.4, ease }}
            />

            {/* Bottom path → Looksmaxx */}
            <motion.path
              d={BOT_PATH} fill="none"
              stroke={botActive ? "url(#bgH)" : "url(#bg)"}
              strokeWidth={botActive ? 2.5 : 1.5}
              strokeLinecap="round"
              filter={botActive ? "url(#glow)" : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.4, ease }}
            />

            {/* Runway dots */}
            {topDots.map((p, i) => (
              <Dot key={`t${i}`} x={p.x} y={p.y} delay={i * 0.3} color="#f97316" active={topActive} />
            ))}
            {botDots.map((p, i) => (
              <Dot key={`b${i}`} x={p.x} y={p.y} delay={i * 0.3} color="#fbbf24" active={botActive} />
            ))}

            {/* Starting point — you */}
            <motion.circle cx={70} cy={250} r={6} fill="#f97316"
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease }}
            />
            <motion.circle cx={70} cy={250} r={6} fill="transparent"
              stroke="rgba(249,115,22,0.35)" strokeWidth={1}
              animate={{ scale: [1, 3], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />

            {/* "you" label */}
            <text x="70" y="280" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="var(--font-sora)">you</text>

            {/* End beacons */}
            <motion.circle cx={940} cy={90} r={topActive ? 6 : 3.5}
              fill={topActive ? "#f97316" : "rgba(249,115,22,0.35)"}
              filter={topActive ? "url(#glow)" : undefined}
              transition={{ duration: 0.3 }}
            />
            <motion.circle cx={940} cy={410} r={botActive ? 6 : 3.5}
              fill={botActive ? "#fbbf24" : "rgba(251,191,36,0.35)"}
              filter={botActive ? "url(#glow)" : undefined}
              transition={{ duration: 0.3 }}
            />
          </svg>

          {/* Destination cards overlaid on SVG */}
          <motion.button
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.6, ease }}
            onClick={() => choose("healthmaxx")}
            onMouseEnter={() => setHovered("healthmaxx")}
            onMouseLeave={() => setHovered(null)}
            className={`absolute right-0 top-0 w-[36%] text-left transition-all duration-300 ${topActive ? "scale-[1.02]" : botActive ? "opacity-35" : ""}`}
          >
            <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${topActive ? "border-orange-500/30 bg-orange-500/[0.06]" : "border-white/[0.04] bg-white/[0.02]"}`}>
              <p className="font-display text-xl font-bold tracking-tight mb-0.5">Healthmaxx</p>
              <p className="text-orange-500/70 text-[12px] font-medium mb-2">Optimize from the inside out</p>
              <p className="text-zinc-500 text-[12px] leading-relaxed">Biomarkers, longevity protocols, disease prevention. 100+ markers tracked year over year.</p>
            </div>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.7, ease }}
            onClick={() => choose("looksmaxx")}
            onMouseEnter={() => setHovered("looksmaxx")}
            onMouseLeave={() => setHovered(null)}
            className={`absolute right-0 bottom-0 w-[36%] text-left transition-all duration-300 ${botActive ? "scale-[1.02]" : topActive ? "opacity-35" : ""}`}
          >
            <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 ${botActive ? "border-amber-500/30 bg-amber-500/[0.06]" : "border-white/[0.04] bg-white/[0.02]"}`}>
              <p className="font-display text-xl font-bold tracking-tight mb-0.5">Looksmaxx</p>
              <p className="text-amber-500/70 text-[12px] font-medium mb-2">Build your ideal physique</p>
              <p className="text-zinc-500 text-[12px] leading-relaxed">DEXA-powered body composition mapped to the golden ratio. A precise roadmap in pounds.</p>
            </div>
          </motion.button>
        </div>

        {/* Mobile: simplified stacked layout with mini fork */}
        <div className="md:hidden flex flex-col items-center gap-6 py-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-center">
            <h1 className="font-display text-2xl font-bold tracking-[-0.02em] mb-1">Choose your path</h1>
            <p className="text-zinc-600 text-[13px]">Different goals, different journeys</p>
          </motion.div>

          {/* Mini horizontal fork indicator */}
          <svg viewBox="0 0 200 60" className="w-40 h-8 opacity-40">
            <circle cx="20" cy="30" r="4" fill="#f97316" />
            <path d="M24,30 C60,30 80,10 180,10" stroke="#f97316" strokeWidth="1" fill="none" opacity="0.5" />
            <path d="M24,30 C60,30 80,50 180,50" stroke="#fbbf24" strokeWidth="1" fill="none" opacity="0.5" />
          </svg>

          <div className="w-full space-y-4">
            <motion.button
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease }}
              onClick={() => choose("healthmaxx")}
              className="w-full text-left p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-orange-500/20 hover:bg-orange-500/[0.03] transition-all active:scale-[0.98]"
            >
              <p className="font-display text-lg font-bold">Healthmaxx</p>
              <p className="text-orange-500/70 text-[12px] font-medium">Optimize from the inside out</p>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease }}
              onClick={() => choose("looksmaxx")}
              className="w-full text-left p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-amber-500/20 hover:bg-amber-500/[0.03] transition-all active:scale-[0.98]"
            >
              <p className="font-display text-lg font-bold">Looksmaxx</p>
              <p className="text-amber-500/70 text-[12px] font-medium">Build your ideal physique</p>
            </motion.button>
          </div>
        </div>

        {/* Desktop title — below SVG */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }}
          className="hidden md:block text-center text-zinc-600 text-[13px] mt-2">
          Choose your path
        </motion.p>
      </div>
    </div>
  );
}
