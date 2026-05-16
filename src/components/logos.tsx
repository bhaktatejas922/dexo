import { AnimateIn } from "./animate-in";

const institutions = [
  "Stanford",
  "Harvard",
  "MIT",
  "Johns Hopkins",
  "Mayo Clinic",
];

export function Logos() {
  return (
    <section className="py-16 lg:py-20 border-y border-white/[0.04]">
      <div className="mx-auto max-w-7xl px-6">
        <AnimateIn>
          <p className="text-center text-[11px] font-semibold tracking-[0.15em] uppercase text-zinc-600 mb-10">
            Built by the world&apos;s top doctors and scientists
          </p>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-5">
            {institutions.map((name) => (
              <span
                key={name}
                className="font-display text-[20px] lg:text-[22px] font-semibold text-zinc-700 select-none tracking-tight"
              >
                {name}
              </span>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
