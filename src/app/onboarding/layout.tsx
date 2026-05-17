import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started — Dexo",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 inset-x-0 z-50 px-6 h-14 flex items-center">
        <a
          href="/"
          className="font-display text-[20px] font-bold tracking-tight text-zinc-900"
        >
          dexo
        </a>
      </header>
      <main className="pt-14">{children}</main>
    </div>
  );
}
