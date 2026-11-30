import type { Metadata } from "next";
import "./globals.css";
import { OpeningIntro } from "@/components/OpeningIntro";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { BackgroundRails } from "@/components/BackgroundRails";

export const metadata: Metadata = {
  title: "VoltPay — Unified Web2 + Web3 Payments",
  description:
    "Accept fiat and crypto payments in one checkout. Withdraw to your bank. Built for businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-bg text-text-primary relative">
        <BackgroundRails />
        <CursorSpotlight />
        <OpeningIntro />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
