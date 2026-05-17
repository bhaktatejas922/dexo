import type { Metadata } from "next";
import { GeistPixelLine } from "geist/font/pixel";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dexo — Your body, decoded.",
  description:
    "The world's most advanced digital clinic. One blood draw. 100+ biomarkers. A complete picture of your health.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistPixelLine.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
