"use client";

import { motion } from "motion/react";
import { StepWrapper } from "../step-wrapper";

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

function Section({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function GoldenRatioStep() {
  return (
    <StepWrapper
      title="The golden ratio method"
      subtitle="How we turn your DEXA scan into a precise physique roadmap."
      continueLabel="Got it, continue"
    >
      <div className="space-y-8 text-left">
        {/* Section A */}
        <Section>
          <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-start gap-4 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <span className="font-display text-orange-400 text-sm font-bold">
                  φ
                </span>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-semibold mb-1">
                  What is the golden ratio?
                </h3>
                <p className="text-[13px] text-zinc-500 leading-relaxed">
                  Phi (1.618) has defined ideal proportions in nature, art, and
                  architecture for centuries. We apply it to body composition.
                </p>
              </div>
            </div>
            <div className="ml-14 flex items-center gap-6 text-[12px] text-zinc-400">
              <div className="text-center">
                <p className="font-display text-lg font-bold text-orange-400">
                  1.618
                </p>
                <p className="text-zinc-600 mt-0.5">
                  shoulder : waist
                </p>
              </div>
              <div className="w-px h-8 bg-white/[0.06]" />
              <div className="text-center">
                <p className="font-display text-lg font-bold text-orange-400">
                  φ
                </p>
                <p className="text-zinc-600 mt-0.5">
                  upper : lower body
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Section B */}
        <Section delay={0.1}>
          <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-start gap-4 mb-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="5" r="3" />
                  <path d="M6 18v-6a4 4 0 018 0v6" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-semibold mb-1">
                  Your DEXA reveals your blueprint
                </h3>
                <p className="text-[13px] text-zinc-500 leading-relaxed">
                  A DEXA scan measures the exact distribution of lean mass and
                  fat mass across five body regions: left arm, right arm, trunk,
                  left leg, right leg.
                </p>
              </div>
            </div>
            <div className="ml-14 grid grid-cols-5 gap-2">
              {["L Arm", "R Arm", "Trunk", "L Leg", "R Leg"].map((r) => (
                <div
                  key={r}
                  className="text-center py-2 rounded-lg bg-white/[0.03] border border-white/[0.04]"
                >
                  <p className="text-[10px] text-zinc-500">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Section C */}
        <Section delay={0.15}>
          <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-start gap-4 mb-5">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3,15 8,10 12,13 17,5" />
                  <polyline points="13,5 17,5 17,9" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-semibold mb-1">
                  How we calculate your roadmap
                </h3>
              </div>
            </div>

            <div className="ml-14 space-y-4">
              <div className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-bold flex items-center justify-center">
                  1
                </span>
                <div>
                  <p className="text-[13px] text-zinc-300 font-medium">
                    Map your proportions to phi
                  </p>
                  <p className="text-[12px] text-zinc-600 mt-0.5">
                    We compare your upper-to-lower body lean mass ratio against
                    1.618 and identify the gap.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-bold flex items-center justify-center">
                  2
                </span>
                <div>
                  <p className="text-[13px] text-zinc-300 font-medium">
                    Muscle gain follows your pattern
                  </p>
                  <p className="text-[12px] text-zinc-600 mt-0.5">
                    Hypertrophy distributes proportionally to your existing
                    muscle mass. If 60% of your lean mass is in your lower body,
                    60% of new muscle goes there too. We use this to calculate
                    total lbs to add.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-bold flex items-center justify-center">
                  3
                </span>
                <div>
                  <p className="text-[13px] text-zinc-300 font-medium">
                    Fat loss is systemic
                  </p>
                  <p className="text-[12px] text-zinc-600 mt-0.5">
                    You can&apos;t spot-reduce fat. We model how your regional
                    proportions improve as overall body fat decreases, and set a
                    target BF% based on your sex.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Section D */}
        <Section delay={0.2}>
          <div className="p-6 rounded-2xl border border-orange-500/10 bg-gradient-to-b from-orange-500/[0.03] to-transparent">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2l2 4 4.5.7-3.3 3.2.8 4.5L10 12.2 5.9 14.4l.8-4.5L3.5 6.7 8 6z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-semibold mb-1">
                  The output
                </h3>
                <p className="text-[13px] text-zinc-500 leading-relaxed">
                  A precise roadmap: exact lbs of lean mass to add per body
                  region, total fat to lose, and an estimated timeline based on
                  your activity level. Your DEXA scans track progress toward
                  these targets over time.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </StepWrapper>
  );
}
