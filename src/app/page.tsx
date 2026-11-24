"use client";

import Link from "next/link";
import { motion } from "motion/react";

const CHAINS = [
  { name: "Stripe", color: "bg-chain-stripe/20 text-chain-stripe" },
  { name: "Ethereum", color: "bg-chain-ethereum/20 text-chain-ethereum" },
  { name: "Base", color: "bg-chain-base/20 text-chain-base" },
  { name: "Polygon", color: "bg-chain-polygon/20 text-chain-polygon" },
  { name: "NEAR", color: "bg-chain-near/20 text-chain-near" },
  { name: "Solana", color: "bg-chain-solana/20 text-chain-solana" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between max-w-[1200px] mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="font-semibold text-lg">FrankenPay</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/pay/demo"
            className="px-4 py-2 text-sm bg-accent hover:bg-accent-hover text-white rounded-button transition-colors"
          >
            Try Demo
          </Link>
        </div>
      </nav>

      {/* Hero — clean, motion-enhanced */}
      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[640px] text-center space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-caption text-text-secondary"
          >
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Web2 + Web3 payments stitched together
          </motion.div>

          <h1 className="text-heading-xl tracking-tight">
            One checkout.
            <br />
            <span className="text-text-secondary">Every payment rail.</span>
          </h1>

          <p className="text-body text-text-secondary max-w-[480px] mx-auto">
            Accept card payments via Stripe and crypto across Ethereum, Base,
            Polygon, NEAR, and Solana — all in a single link. Withdraw straight
            to your bank.
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/dashboard"
                className="inline-block px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-button transition-colors"
              >
                Open Dashboard
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/pay/demo"
                className="inline-block px-6 py-2.5 border border-border-active hover:border-text-tertiary text-sm font-medium rounded-button transition-colors"
              >
                See Checkout
              </Link>
            </motion.div>
          </div>

          {/* Chain badges */}
          <div className="flex items-center justify-center gap-2 pt-6 flex-wrap">
            {CHAINS.map((chain, idx) => (
              <motion.span
                key={chain.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.12 + idx * 0.04 }}
                whileHover={{ y: -2 }}
                className={`px-2.5 py-1 rounded-badge text-[11px] font-medium uppercase ${chain.color}`}
              >
                {chain.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 text-center text-caption text-text-tertiary">
        Built for Kiroween 2026 — Frankenstein Category
      </footer>
    </div>
  );
}
