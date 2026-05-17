import { AnimateIn } from "./animate-in";

export function CTA() {
  return (
    <section className="relative py-24 lg:py-32 border-t border-white/[0.04] overflow-hidden">
      <div className="gradient-orb w-[600px] h-[600px] bg-orange-500/[0.06] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <AnimateIn>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] mb-5">
            Start understanding
            <br />
            your body today
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <p className="text-zinc-400 text-[16px] leading-relaxed mb-10 max-w-lg mx-auto">
            Join thousands of members taking a proactive approach to their
            health. One blood draw per year. Everything else follows.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <a
            href="/onboarding"
            className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-orange-500 text-[15px] font-medium text-white hover:bg-orange-400 transition-all duration-200 hover:shadow-[0_0_48px_rgba(249,115,22,0.3)]"
          >
            Become a member for $199/year
          </a>
          <p className="text-[12px] text-zinc-600 mt-4">
            HSA/FSA eligible &middot; Cancel anytime
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
