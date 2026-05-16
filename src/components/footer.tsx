const columns = [
  {
    title: "Dexo",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Biomarkers", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Log in", href: "#" },
      { label: "Gift a membership", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Lab partners", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Reviews", href: "#reviews" },
      { label: "FAQs", href: "#faq" },
      { label: "Research library", href: "#" },
      { label: "Biomarker glossary", href: "#" },
      { label: "For providers", href: "#" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Twitter / X", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "YouTube", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060608]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <a
              href="#"
              className="font-display text-xl font-bold tracking-tight"
            >
              dexo
            </a>
            <p className="text-[13px] text-zinc-600 mt-3 max-w-[200px] leading-relaxed">
              The world&apos;s most advanced digital clinic for personal health.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-zinc-500 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-zinc-500 hover:text-zinc-200 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-zinc-700">
            &copy; {new Date().getFullYear()} Dexo Health, Inc. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[12px] text-zinc-700 hover:text-zinc-400 transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-[12px] text-zinc-700 hover:text-zinc-400 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[12px] text-zinc-700 hover:text-zinc-400 transition-colors"
            >
              Medical consent
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
