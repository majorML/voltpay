"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CHAINS, ChainId, SUPPORTED_CHAINS } from "@/lib/chains/config";
import { formatUSD } from "@/lib/payments/types";
import Link from "next/link";

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [selectedChain, setSelectedChain] = useState<ChainId>("stripe");
  const [status, setStatus] = useState<"selecting" | "processing" | "confirmed">("selecting");

  const amountCents = 25000; // $250.00 demo amount
  const activeChain = CHAINS[selectedChain];

  const handlePay = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("confirmed");
    }, 1800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="w-full max-w-[460px] bg-bg-surface border border-border rounded-card p-6 space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-white font-bold text-xs">F</span>
            </div>
            <span className="font-semibold text-sm">FrankenPay Checkout</span>
          </div>
          <span className="text-caption font-mono text-text-tertiary">
            #{id.slice(0, 8)}
          </span>
        </div>

        {/* Amount */}
        <div>
          <div className="text-caption text-text-secondary">Amount Due</div>
          <div className="text-heading-xl font-mono tabular-nums mt-1">
            {formatUSD(amountCents)}
          </div>
          <div className="text-caption text-text-tertiary mt-1">
            Invoice: B2B Service Retainer
          </div>
        </div>

        <AnimatePresence mode="wait">
          {status === "confirmed" ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="bg-success/10 border border-success/30 rounded-card p-5 text-center space-y-3"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 22, delay: 0.08 }}
                className="text-2xl text-success"
              >
                ✓
              </motion.div>
              <div className="font-semibold text-success">Payment Confirmed</div>
              <div className="text-caption text-text-secondary">
                Settled via {activeChain.name} ({formatUSD(amountCents)})
              </div>
              <Link
                href="/dashboard"
                className="inline-block mt-2 px-4 py-2 bg-bg-elevated hover:border-border-active border border-border rounded-button text-sm transition-colors"
              >
                Return to Dashboard
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="selector"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Rail Selector */}
              <div className="space-y-2">
                <div className="text-caption text-text-secondary uppercase tracking-wide">
                  Select Payment Rail
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SUPPORTED_CHAINS.map((chain) => {
                    const isSelected = selectedChain === chain.id;
                    return (
                      <motion.button
                        key={chain.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedChain(chain.id)}
                        className="relative flex items-center gap-2.5 p-3 rounded-button border border-border bg-bg-elevated hover:border-border-active text-left transition-colors"
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="active-rail-border"
                            transition={{ type: "spring", stiffness: 450, damping: 34 }}
                            className="absolute inset-0 rounded-button border-2 border-accent bg-accent/10 pointer-events-none"
                          />
                        )}
                        <span className="relative z-10 text-base">{chain.icon}</span>
                        <div className="relative z-10">
                          <div className="text-sm font-medium">{chain.name}</div>
                          <div className="text-[11px] text-text-tertiary">
                            {chain.type === "fiat" ? "USD / Card" : `USDC / ${chain.nativeSymbol}`}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Active Rail Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedChain}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="bg-bg-elevated border border-border rounded-button p-4 space-y-2"
                >
                  {activeChain.type === "fiat" ? (
                    <div className="text-caption text-text-secondary">
                      Pay securely with Visa, Mastercard, Apple Pay, or ACH bank transfer via Stripe.
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="text-caption text-text-secondary">
                        Send <span className="font-mono text-text-primary">250.00 USDC</span> on{" "}
                        <span className="font-medium text-text-primary">{activeChain.name}</span>
                      </div>
                      <div className="font-mono text-xs bg-bg p-2 rounded border border-border text-text-secondary break-all">
                        {activeChain.type === "near"
                          ? "frankenpay-merchant.near"
                          : activeChain.type === "solana"
                          ? "FrNk9xPayDemoMerchantSolanaAddress8821"
                          : "0x71C...9A4F (FrankenPay Settlement)"}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Action Button */}
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                onClick={handlePay}
                disabled={status === "processing"}
                className="w-full py-3 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white text-sm font-medium rounded-button transition-colors"
              >
                {status === "processing"
                  ? `Confirming on ${activeChain.name}...`
                  : activeChain.type === "fiat"
                  ? `Pay ${formatUSD(amountCents)} with Card`
                  : `Simulate ${activeChain.name} Settlement`}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
