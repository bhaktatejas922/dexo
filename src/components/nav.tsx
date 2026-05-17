"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "What we test", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#08080a]/80 backdrop-blur-2xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16 lg:h-20">
        <a
          href="#"
          className="font-display text-[22px] font-bold tracking-tight"
        >
          dexo
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="#"
            className="text-[13px] text-zinc-400 hover:text-white transition-colors"
          >
            Log in
          </a>
          <a
            href="/onboarding"
            className="px-5 py-2.5 rounded-full bg-orange-500 text-[13px] font-medium text-white hover:bg-orange-400 transition-colors"
          >
            Become a member
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 -mr-2 text-zinc-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#08080a]/95 backdrop-blur-2xl border-t border-white/[0.06]">
          <div className="px-6 py-8 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[15px] text-zinc-300 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
            <hr className="border-white/[0.06] my-1" />
            <a href="#" className="text-[15px] text-zinc-500">
              Log in
            </a>
            <a
              href="/onboarding"
              onClick={() => setOpen(false)}
              className="mt-1 text-center px-5 py-3 rounded-full bg-orange-500 text-sm font-medium text-white"
            >
              Become a member
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
