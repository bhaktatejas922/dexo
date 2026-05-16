import { AnimateIn, StaggerGroup, StaggerItem } from "./animate-in";

const reviews = [
  {
    name: "Sarah M.",
    age: 34,
    quote:
      "I discovered a vitamin D deficiency causing my chronic fatigue. Six months into my protocol, my energy is completely different.",
    initials: "SM",
    color: "bg-orange-500/20 text-orange-400",
  },
  {
    name: "James R.",
    age: 41,
    quote:
      "My doctor said everything was 'normal' for years. Dexo showed my testosterone was in the bottom 10%. Now I actually understand what's happening.",
    initials: "JR",
    color: "bg-amber-500/20 text-amber-400",
  },
  {
    name: "Emily C.",
    age: 28,
    quote:
      "Family history of heart disease. Knowing my ApoB and inflammatory markers are tracked gives me real peace of mind.",
    initials: "EC",
    color: "bg-yellow-500/20 text-yellow-400",
  },
  {
    name: "Michael T.",
    age: 52,
    quote:
      "Year two results showed every biomarker I worked on improving actually improved. The data doesn't lie.",
    initials: "MT",
    color: "bg-orange-600/20 text-orange-400",
  },
  {
    name: "Priya K.",
    age: 37,
    quote:
      "I spent almost a year thinking something was wrong with me. One test and I finally had answers and a clear plan forward.",
    initials: "PK",
    color: "bg-red-500/20 text-red-400",
  },
];

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-24 lg:py-32 border-t border-white/[0.04]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <AnimateIn>
          <div className="text-center mb-4">
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-orange-500 mb-4 block">
              Reviews
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-[-0.02em]">
              Changing outcomes and lives
            </h2>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="flex items-center justify-center gap-1.5 mt-5 mb-14 lg:mb-18">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-orange-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.51.91-5.33-3.87-3.77 5.34-.78z" />
              </svg>
            ))}
            <span className="ml-2 text-sm text-zinc-400 font-medium">
              4.8/5 from 2,400+ members
            </span>
          </div>
        </AnimateIn>

        <StaggerGroup
          stagger={0.08}
          className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5"
        >
          {reviews.map((r) => (
            <StaggerItem key={r.name} className="break-inside-avoid">
              <div className="p-7 rounded-2xl border border-white/[0.06] bg-white/[0.015] hover:border-white/[0.1] transition-all duration-300">
                <p className="text-[14px] text-zinc-400 leading-relaxed mb-6">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full ${r.color} flex items-center justify-center text-[11px] font-bold`}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200">
                      {r.name}
                    </p>
                    <p className="text-[11px] text-zinc-600">Age {r.age}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
