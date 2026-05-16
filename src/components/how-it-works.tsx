import { AnimateIn, StaggerGroup, StaggerItem } from "./animate-in";

const steps = [
  {
    number: "01",
    title: "Get tested",
    description:
      "Visit any of our 2,000+ partner labs nationwide. A simple blood draw takes about 10 minutes.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3v10M10.5 9.5L14 13l3.5-3.5" />
        <path d="M7 14c0 3.87 3.13 7 7 7s7-3.13 7-7" />
        <circle cx="14" cy="24" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "See results",
    description:
      "Every biomarker explained in plain language. Know exactly where you stand, no medical degree required.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="18" height="22" rx="2" />
        <path d="M10 10h8M10 14h5" />
        <circle cx="18" cy="19" r="2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get your plan",
    description:
      "A personalized health protocol from our medical team. Supplements, lifestyle changes, and follow-ups tailored to your data.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4l2.5 5 5.5.8-4 3.9.9 5.5L14 16.7 9.1 19.2l.9-5.5-4-3.9 5.5-.8z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Track progress",
    description:
      "Year-over-year health trajectory. See how your choices actually move the needle with hard data.",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3,21 10,14 15,17 25,7" />
        <polyline points="19,7 25,7 25,13" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateIn>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-500 mb-4 block">
              How it works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em]">
              Four steps to better health
            </h2>
          </div>
        </AnimateIn>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -translate-y-1/2" />

          <StaggerGroup
            stagger={0.12}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="relative h-full p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-orange-500/20 hover:bg-orange-500/[0.02] transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display text-[2.5rem] font-bold text-zinc-800/80 group-hover:text-orange-500/25 transition-colors duration-300">
                      {step.number}
                    </span>
                    <div className="text-zinc-600 group-hover:text-orange-400 transition-colors duration-300">
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="font-display text-[17px] font-semibold mb-3 group-hover:text-orange-50 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-zinc-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
