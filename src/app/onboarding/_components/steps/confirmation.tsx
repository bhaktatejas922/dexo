"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useOnboarding } from "../onboarding-context";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

function Particle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-orange-500/40"
      initial={{ opacity: 0, x, y: y + 20, scale: 0 }}
      animate={{ opacity: [0, 1, 0], y: y - 60, scale: [0, 1.5, 0] }}
      transition={{ duration: 2, delay, repeat: Infinity, repeatDelay: 3 }}
    />
  );
}

export function ConfirmationStep() {
  const { state } = useOnboarding();
  const [show, setShow] = useState(false);
  const isLooksmaxx = state.data.path === "looksmaxx";

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  const nextSteps = isLooksmaxx
    ? [
        {
          label: "Schedule your DEXA scan",
          desc: "Find a location near you and book your first scan",
        },
        {
          label: "Download the app",
          desc: "Track progress, view your roadmap, and message your team",
        },
        {
          label: "Start your protocol",
          desc: "Your personalized plan is ready in the app",
        },
      ]
    : [
        {
          label: "Book your lab visit",
          desc: "2,000+ locations nationwide, takes about 10 minutes",
        },
        {
          label: "Download the app",
          desc: "View results, track biomarkers, and message your care team",
        },
        {
          label: "Get your protocol",
          desc: "Personalized plan ready within a week of your blood draw",
        },
      ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-6 py-16 relative overflow-hidden">
      {/* Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <Particle
          key={i}
          delay={i * 0.3}
          x={Math.random() * 300 - 150}
          y={Math.random() * 100 - 50}
        />
      ))}

      <div className="relative z-10 w-full max-w-md text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease }}
          className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-8"
        >
          <svg className="w-7 h-7 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-2"
        >
          Welcome to Dexo{state.data.firstName ? `, ${state.data.firstName}` : ""}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease }}
          className="text-zinc-500 text-[15px] mb-12"
        >
          Your {isLooksmaxx ? "golden ratio" : "health"} journey starts now.
        </motion.p>

        <div className="space-y-3 text-left">
          {nextSteps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease }}
              className="flex gap-4 p-5 rounded-xl border border-white/[0.06] bg-white/[0.015]"
            >
              <span className="shrink-0 w-6 h-6 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <div>
                <p className="text-[14px] font-medium text-white">
                  {step.label}
                </p>
                <p className="text-[12px] text-zinc-500 mt-0.5">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="/"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9, ease }}
          className="inline-block mt-10 px-10 py-4 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]"
        >
          Go to dashboard
        </motion.a>
      </div>
    </div>
  );
}
