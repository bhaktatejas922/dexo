import { AnimateIn } from "./animate-in";

const included = [
  "100+ biomarker blood test",
  "Health data upload & sync",
  "Wearable device connections",
  "Personalized health protocol",
  "24/7 private care team access",
  "Year-over-year tracking",
  "Add-on specialty tests available",
  "Supplement & prescription access",
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateIn>
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-500 mb-4 block">
              Simple pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em]">
              One membership. Everything included.
            </h2>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="mx-auto max-w-lg">
            <div className="relative p-10 lg:p-12 rounded-3xl border border-orange-500/20 bg-gradient-to-b from-orange-500/[0.04] to-transparent overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

              <div className="text-center mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-[11px] font-semibold tracking-wide uppercase mb-6">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M8 1v14M4.5 4h7a2.5 2.5 0 010 5H4.5" />
                  </svg>
                  HSA / FSA eligible
                </span>

                <div className="flex items-baseline justify-center gap-1.5">
                  <span className="font-display text-6xl lg:text-7xl font-bold tracking-tight">
                    $199
                  </span>
                  <span className="text-zinc-500 text-lg">/year</span>
                </div>
                <p className="text-[13px] text-zinc-500 mt-2">
                  Cancel anytime. Results within one week.
                </p>
              </div>

              <div className="space-y-3.5 mb-10">
                {included.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg
                      className="w-4.5 h-4.5 text-orange-500 mt-0.5 shrink-0"
                      viewBox="0 0 18 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 9l3.5 3.5L14 6" />
                    </svg>
                    <span className="text-[14px] text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="/onboarding"
                className="block w-full text-center px-8 py-4 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]"
              >
                Become a member
              </a>

              <p className="text-center text-[11px] text-zinc-600 mt-5">
                30-day satisfaction guarantee. No questions asked.
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
