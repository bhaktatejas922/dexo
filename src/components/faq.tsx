"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AnimateIn } from "./animate-in";

const faqs = [
  {
    q: "What biomarkers do you test?",
    a: "Our comprehensive panel covers 100+ biomarkers across metabolic health, cardiovascular risk, hormonal balance, nutritional deficiencies, organ function, and inflammatory markers. This includes everything from a standard lipid panel to advanced markers like ApoB, hs-CRP, and HbA1c.",
  },
  {
    q: "How is Dexo different from my annual physical?",
    a: "Most annual physicals test 20-30 basic biomarkers. We test 100+, explain every result in plain language, and build you a personalized protocol. We also track everything year over year so you can see what's actually changing over time.",
  },
  {
    q: "Where do I get tested?",
    a: "We partner with 2,000+ labs across the US. After becoming a member, you'll book an appointment at a lab near you through the app. The blood draw takes about 10 minutes.",
  },
  {
    q: "How long do results take?",
    a: "Most results are ready within 5-7 business days. You'll get a notification when your full report is available in the app, along with your personalized health protocol.",
  },
  {
    q: "Is it covered by insurance?",
    a: "Dexo memberships are HSA/FSA eligible. While not typically covered by traditional insurance, many members use pre-tax health savings to cover the full cost of their membership.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Your membership renews annually, and you can cancel at any time through the app. No cancellation fees, no questions asked.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.06]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-display text-[15px] font-medium text-zinc-200 group-hover:text-white transition-colors pr-8">
          {q}
        </span>
        <svg
          className={`w-4 h-4 text-zinc-600 shrink-0 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M8 3v10M3 8h10" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[14px] text-zinc-500 leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <AnimateIn>
          <div className="text-center mb-14">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-500 mb-4 block">
              FAQs
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
              Common questions
            </h2>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="border-t border-white/[0.06]">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
