import { AnimateIn, StaggerGroup, StaggerItem } from "./animate-in";

const features = [
  {
    title: "Every membership starts with 100+ biomarkers",
    description:
      "Metabolic health, cardiovascular risk, hormonal balance, nutritional deficiencies, organ function, and inflammatory markers. From standard lipid panels to advanced markers like ApoB, hs-CRP, and HbA1c.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4" />
        <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9z" />
      </svg>
    ),
    accent: "from-orange-500/10 to-transparent",
  },
  {
    title: "All your health data, in one place",
    description:
      "Upload records from any provider. Connect wearables. See lab results, vitals, and trends on a single dashboard designed for clarity, not complexity.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    accent: "from-amber-500/10 to-transparent",
  },
  {
    title: "Get a personalized health protocol",
    description:
      "Our medical team reviews your results and builds a protocol: supplements, lifestyle changes, follow-up tests. Not generic advice. Your data, your plan.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8v4l3 3" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    accent: "from-orange-600/10 to-transparent",
  },
  {
    title: "Message your care team 24/7",
    description:
      "Questions about your results? Wondering about a supplement interaction? Your private care team is always available. No appointment needed, no waiting rooms.",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    accent: "from-yellow-500/10 to-transparent",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative py-24 lg:py-32 border-t border-white/[0.04]"
    >
      <div className="gradient-orb w-[500px] h-[500px] bg-orange-500/[0.04] top-0 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <AnimateIn>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-500 mb-4 block">
              What&apos;s included
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em]">
              Everything you need to
              <br className="hidden sm:block" />
              take control of your health
            </h2>
          </div>
        </AnimateIn>

        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group relative h-full p-8 lg:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-white/[0.1] transition-all duration-300 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${f.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-zinc-400 group-hover:text-orange-400 group-hover:border-orange-500/20 transition-all duration-300 mb-6">
                    {f.icon}
                  </div>
                  <h3 className="font-display text-lg lg:text-xl font-semibold mb-3 tracking-tight">
                    {f.title}
                  </h3>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
