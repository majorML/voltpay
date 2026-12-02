"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Landmark, Play, ShieldCheck, Zap } from "lucide-react";
import { ChainIcon } from "@/components/ChainIcon";
import { BrandLogo } from "@/components/BrandLogo";
import type { ChainId } from "@/lib/chains/config";

const RAILS: {
  id: ChainId;
  name: string;
  rail: string;
  fee: string;
  speed: string;
  amount: string;
  color: string;
}[] = [
  { id: "stripe", name: "Card / ACH", rail: "Stripe Fiat", fee: "2.9% + 30¢", speed: "Instant auth", amount: "$4,250.00", color: "#F4F4F6" },
  { id: "base", name: "Base USDC", rail: "EVM L2", fee: "< $0.01", speed: "~2 sec", amount: "4,250.00 USDC", color: "#0052FF" },
  { id: "near", name: "NEAR", rail: "NEAR Protocol", fee: "< $0.005", speed: "~1.2 sec", amount: "4,250.00 USDC.e", color: "#00EC97" },
  { id: "solana", name: "Solana", rail: "SVM", fee: "< $0.001", speed: "~400 ms", amount: "4,250.00 USDC", color: "#14F195" },
  { id: "ethereum", name: "Ethereum", rail: "EVM L1", fee: "~$1.80", speed: "~12 sec", amount: "4,250.00 USDC", color: "#627EEA" },
];

export default function HomePage() {
  const [activeRail, setActiveRail] = useState(RAILS[1]);
  const [simulating, setSimulating] = useState(false);
  const [settledCount, setSettledCount] = useState(42);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || simulating) return;
    const timer = setInterval(() => {
      setActiveRail((prev) => {
        const idx = RAILS.findIndex((r) => r.id === prev.id);
        return RAILS[(idx + 1) % RAILS.length];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, simulating]);

  const triggerSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    setTimeout(() => {
      setSettledCount((c) => c + 1);
      setSimulating(false);
    }, 1100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-grid overflow-x-hidden">
      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-border/80 bg-bg/80 backdrop-blur-md sticky top-0 z-30"
      >
        <div className="px-6 py-4 flex items-center justify-between max-w-[1200px] mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <BrandLogo size={32} animate />
            <span className="font-semibold text-base tracking-tight">VoltPay</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Dashboard
            </Link>
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/pay/demo"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-[#07080A] rounded-button transition-colors"
              >
                Try Checkout <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Asymmetric Split Hero */}
      <main className="flex-1 flex flex-col justify-start px-6 pt-10 sm:pt-14 pb-16 space-y-16 sm:space-y-20">
        <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-bg-surface text-caption text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              B2B Treasury &amp; Multi-Rail Settlement
            </div>

            <h1 className="text-heading-xl">
              <span className="italic">One invoice.</span>
              <br />
              <span className="text-text-secondary">Fiat or on-chain.</span>
              <br />
              <span className="text-accent">Straight to your bank.</span>
            </h1>

            <p className="text-body text-text-secondary max-w-[460px]">
              Clients pay by card, ACH, Base, NEAR, Solana, or Ethereum on a single link.
              Every settlement lands in one unified USD ledger ready for direct bank withdrawal.
            </p>

            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-[#07080A] text-sm font-semibold rounded-button transition-colors"
                >
                  Open Treasury Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/pay/demo"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border-active bg-bg-surface hover:border-text-tertiary text-sm font-medium rounded-button transition-colors"
                >
                  Live Checkout Demo
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/80">
              <div>
                <div className="font-mono text-lg font-semibold text-text-primary tabular-nums">6 Rails</div>
                <div className="text-caption text-text-tertiary">Card + 5 L1/L2 chains</div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-accent tabular-nums">0% Float</div>
                <div className="text-caption text-text-tertiary">Integer-cent ledger</div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-text-primary tabular-nums">Direct ACH</div>
                <div className="text-caption text-text-tertiary">Off-ramp to business bank</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Motion Rail-Stitcher */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle Emerald Ambient Glow */}
            <div className="absolute -inset-6 bg-accent/5 blur-3xl rounded-full pointer-events-none" />

            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative bg-bg-surface border border-border rounded-card p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-caption font-mono uppercase tracking-wider text-text-tertiary">
                  Interactive Rail Router
                </span>
                <button
                  onClick={triggerSimulation}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-badge bg-accent/15 hover:bg-accent/25 text-accent text-xs font-mono transition-colors"
                >
                  <Play className="w-3 h-3" />
                  {simulating ? "SETTLING..." : "SIMULATE TX"}
                </button>
              </div>

              {/* Selectable Inbound Rails with SVG Icons */}
              <div className="grid grid-cols-5 gap-1.5">
                {RAILS.map((rail) => {
                  const isActive = activeRail.id === rail.id;
                  return (
                    <button
                      key={rail.id}
                      onClick={() => setActiveRail(rail)}
                      className="relative py-2.5 px-2 rounded-button text-xs font-medium flex flex-col items-center gap-1 transition-colors"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="hero-rail-pill"
                          transition={{ type: "spring", stiffness: 450, damping: 32 }}
                          className="absolute inset-0 bg-bg-elevated border border-accent/60 rounded-button"
                        />
                      )}
                      <span
                        className="relative z-10"
                        style={{ color: isActive ? "#00D68F" : "#9CA3AF" }}
                      >
                        <ChainIcon chain={rail.id} className="w-4 h-4" />
                      </span>
                      <span className={`relative z-10 text-[11px] ${isActive ? "text-text-primary" : "text-text-secondary"}`}>
                        {rail.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Flow Beam */}
              <div className="relative py-2 flex items-center justify-between gap-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRail.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex-1 bg-bg-elevated border border-border rounded-button p-3.5"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-text-tertiary uppercase">
                      <span style={{ color: activeRail.color }}>
                        <ChainIcon chain={activeRail.id} className="w-3.5 h-3.5" />
                      </span>
                      {activeRail.rail}
                    </div>
                    <div className="font-mono text-sm font-semibold text-text-primary mt-1.5 tabular-nums">
                      {activeRail.amount}
                    </div>
                    <div className="text-[11px] text-text-secondary mt-1">
                      Fee {activeRail.fee} · {activeRail.speed}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Animated Pulse Beam */}
                <div className="w-16 h-[2px] bg-border relative overflow-hidden shrink-0">
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: simulating ? 0.45 : 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-accent to-transparent"
                  />
                </div>

                {/* Unified Treasury Node */}
                <motion.div
                  animate={simulating ? { scale: [1, 1.03, 1] } : {}}
                  transition={{ duration: 0.4 }}
                  className="flex-1 bg-bg-elevated border border-accent/40 rounded-button p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-accent uppercase">
                      Unified USD
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                  </div>
                  <div className="font-mono text-sm font-semibold text-text-primary mt-1.5 tabular-nums">
                    $4,250.00
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-text-secondary mt-1">
                    <Landmark className="w-3 h-3" /> Bank Off-Ramp Ready
                  </div>
                </motion.div>
              </div>

              {/* Live Ledger Preview Row */}
              <div className="bg-bg border border-border rounded-button p-3 flex items-center justify-between text-xs font-mono">
                <span className="text-text-tertiary">INV-00{settledCount} · Acme Corp</span>
                <motion.span
                  key={activeRail.id + settledCount}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-accent"
                >
                  SETTLED VIA {activeRail.name.toUpperCase()}
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Triggered Architecture Strip */}
        <section className="max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: <Zap className="w-4 h-4 text-accent" />,
              title: "Dual-Rail Checkout",
              desc: "One shareable link lets B2B clients pay with corporate cards, ACH, or USDC on 5 networks.",
            },
            {
              icon: <ShieldCheck className="w-4 h-4 text-accent" />,
              title: "Integer-Cent Ledger",
              desc: "Spec-enforced accounting eliminates floating-point drift across Stripe and on-chain decimals.",
            },
            {
              icon: <Landmark className="w-4 h-4 text-accent" />,
              title: "Direct Bank Off-Ramp",
              desc: "Sweep combined fiat and crypto revenue straight into your business checking account.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="bg-bg-surface border border-border hover:border-border-active rounded-card p-6 space-y-2.5 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-heading-m">{item.title}</h3>
              <p className="text-body text-text-secondary">{item.desc}</p>
            </motion.div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/80 px-6 py-4 text-center text-caption text-text-tertiary">
        VoltPay — Built for Kiroween 2026
      </footer>
    </div>
  );
}
