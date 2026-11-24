import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FrankenPay — Unified Web2 + Web3 Payments",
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
      <body className="antialiased min-h-screen bg-bg text-text-primary">
        {children}
      </body>
    </html>
  );
}
