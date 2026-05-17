import { AnimateIn, StaggerGroup, StaggerItem } from "./animate-in";

const stats = [
  {
    value: "100+",
    label: "Biomarkers tested",
    sub: "Whole-body check",
  },
  {
    value: "$199",
    label: "Per year",
    sub: "HSA / FSA eligible",
  },
  {
    value: "1M+",
    label: "Tests completed",
    sub: "Trusted worldwide",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="gradient-orb w-[700px] h-[700px] bg-orange-500/[0.07] -top-48 -right-24" />
      <div className="gradient-orb w-[500px] h-[500px] bg-amber-600/[0.05] bottom-24 -left-32" />
      <div className="gradient-orb w-[350px] h-[350px] bg-orange-400/[0.04] top-[45%] right-[15%]" />

      <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center py-20 lg:py-28">
        <AnimateIn>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/[0.07] text-orange-400 text-[11px] font-semibold tracking-[0.1em] uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            A new era of personal health
          </span>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h1 className="font-display text-[clamp(2.8rem,7vw,6.5rem)] font-bold tracking-[-0.03em] leading-[0.92] mb-7">
            Your body,
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              decoded.
            </span>
          </h1>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <p className="max-w-xl mx-auto text-[17px] sm:text-lg text-zinc-400 leading-relaxed mb-11">
            One blood draw. 100+ biomarkers analyzed. A complete picture of your
            health, tracked year over year.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-20 lg:mb-24">
            <a
              href="/onboarding"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]"
            >
              Become a member
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/10 text-[15px] font-medium text-zinc-300 hover:bg-white/[0.04] hover:border-white/[0.16] transition-all duration-200"
            >
              See what we test
            </a>
          </div>
        </AnimateIn>

        <StaggerGroup stagger={0.12} className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
          {stats.map((s) => (
            <StaggerItem key={s.value}>
              <div className="group relative p-7 rounded-2xl border border-white/[0.06] bg-white/[0.015] backdrop-blur-sm hover:border-white/[0.1] hover:bg-white/[0.03] transition-all duration-300">
                <p className="font-display text-[2rem] lg:text-4xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors duration-300">
                  {s.value}
                </p>
                <p className="text-sm text-zinc-300 font-medium">{s.label}</p>
                <p className="text-[11px] text-zinc-600 mt-1.5">{s.sub}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
