"use client";

import { useEffect, useState, use } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CHAINS, ChainId, SUPPORTED_CHAINS } from "@/lib/chains/config";
import { formatUSD } from "@/lib/payments/types";
import { ChainIcon } from "@/components/ChainIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { Check, Copy } from "lucide-react";
import Link from "next/link";

interface LoadedPayment {
  id: string;
  amount_cents: number;
  description: string;
  status: string;
  chain: ChainId | null;
  tx_hash?: string | null;
}

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [payment, setPayment] = useState<LoadedPayment | null>(null);
  const [selectedChain, setSelectedChain] = useState<ChainId>("stripe");
  const [status, setStatus] = useState<"loading" | "selecting" | "processing" | "confirmed" | "not_found">("loading");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const qs = typeof window !== "undefined" ? window.location.search : "";
    fetch(`/api/payments/${id}${qs}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => {
        setPayment(data.payment);
        if (data.payment.status === "confirmed") {
          if (data.payment.chain) setSelectedChain(data.payment.chain);
          setTxHash(data.payment.tx_hash || null);
          setStatus("confirmed");
        } else {
          setStatus("selecting");
        }
      })
      .catch(() => setStatus("not_found"));
  }, [id]);

  const amountCents = payment?.amount_cents ?? 25000;
  const activeChain = CHAINS[selectedChain];

  const settlementAddress =
    activeChain.type === "near"
      ? "voltpay-merchant.near"
      : activeChain.type === "solana"
      ? "FrNk9xPayDemoMerchantSolanaAddress8821"
      : "0x71C0000000000000000000000000000000009A4F";

  const copyAddress = () => {
    navigator.clipboard?.writeText(settlementAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handlePay = async () => {
    setStatus("processing");
    try {
      const res = await fetch(`/api/payments/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chain: selectedChain,
          amount_cents: payment?.amount_cents,
          description: payment?.description,
        }),
      }).then((r) => r.json());

      setTimeout(() => {
        const confirmedTxHash = res.payment?.tx_hash || null;
        setTxHash(confirmedTxHash);
        setStatus("confirmed");
        try {
          const entryId = id === "demo" ? `demo-${Date.now()}` : id;
          const stored = JSON.parse(localStorage.getItem("vp_confirmed_payments") || "[]");
          const exists = Array.isArray(stored) && stored.some((p: { id: string }) => p.id === entryId);
          if (!exists) {
            const next = [
              {
                id: entryId,
                merchant_id: "demo-merchant",
                amount_cents: res.payment?.amount_cents ?? payment?.amount_cents ?? 25000,
                description: res.payment?.description ?? payment?.description ?? "B2B Payment",
                status: "confirmed",
                chain: selectedChain,
                tx_hash: confirmedTxHash,
                payer_address: null,
                crypto_amount: null,
                stripe_session_id: null,
                invoice_id: null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                expires_at: new Date().toISOString(),
              },
              ...(Array.isArray(stored) ? stored : []),
            ];
            localStorage.setItem("vp_confirmed_payments", JSON.stringify(next.slice(0, 25)));
          }
        } catch {
          // ignore storage errors
        }
      }, 900);
    } catch {
      setStatus("selecting");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg bg-grid">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (status === "not_found") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4 bg-bg bg-grid">
        <h1 className="text-heading-l">Payment Link Not Found</h1>
        <p className="text-body text-text-secondary">
          This link may have expired or been created in a different session.
        </p>
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-accent hover:bg-accent-hover text-[#07080A] font-semibold text-sm rounded-button"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg bg-grid">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="w-full max-w-[460px] bg-bg-surface border border-border rounded-card p-6 space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <BrandLogo size={28} />
            <span className="font-semibold text-sm">VoltPay Checkout</span>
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
            {payment?.description || "B2B Payment"}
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
                className="w-10 h-10 rounded-full bg-success/20 text-success mx-auto flex items-center justify-center"
              >
                <Check className="w-5 h-5" />
              </motion.div>
              <div className="font-semibold text-success">Payment Confirmed</div>
              <div className="text-caption text-text-secondary">
                Settled via {activeChain.name} ({formatUSD(amountCents)})
              </div>
              {txHash && (
                <div className="font-mono text-[11px] text-text-tertiary break-all">
                  tx: {txHash}
                </div>
              )}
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
                        <span
                          className="relative z-10 w-7 h-7 rounded-md flex items-center justify-center"
                          style={{ backgroundColor: chain.color + "18", color: chain.color }}
                        >
                          <ChainIcon chain={chain.id} className="w-4 h-4" />
                        </span>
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
                  className="bg-bg-elevated border border-border rounded-button p-4"
                >
                  {activeChain.type === "fiat" ? (
                    <div className="text-caption text-text-secondary">
                      Pay securely with Visa, Mastercard, Apple Pay, or ACH bank transfer via Stripe.
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      {/* Crisp Geometric SVG QR Graphic */}
                      <div className="w-16 h-16 bg-white rounded-lg p-1.5 shrink-0">
                        <svg viewBox="0 0 36 36" className="w-full h-full fill-[#07080A]">
                          <rect x="2" y="2" width="10" height="10" rx="1.5" />
                          <rect x="4" y="4" width="6" height="6" fill="white" />
                          <rect x="5.5" y="5.5" width="3" height="3" />
                          <rect x="24" y="2" width="10" height="10" rx="1.5" />
                          <rect x="26" y="4" width="6" height="6" fill="white" />
                          <rect x="27.5" y="5.5" width="3" height="3" />
                          <rect x="2" y="24" width="10" height="10" rx="1.5" />
                          <rect x="4" y="26" width="6" height="6" fill="white" />
                          <rect x="5.5" y="27.5" width="3" height="3" />
                          <rect x="15" y="4" width="3" height="3" />
                          <rect x="19" y="8" width="3" height="3" />
                          <rect x="15" y="14" width="6" height="6" rx="1" />
                          <rect x="4" y="15" width="4" height="3" />
                          <rect x="24" y="15" width="4" height="4" />
                          <rect x="15" y="25" width="4" height="4" />
                          <rect x="22" y="23" width="5" height="3" />
                          <rect x="28" y="28" width="5" height="5" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="text-caption text-text-secondary">
                          Send{" "}
                          <span className="font-mono text-text-primary">
                            {(amountCents / 100).toFixed(2)} USDC
                          </span>{" "}
                          on <span className="font-medium text-text-primary">{activeChain.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={copyAddress}
                          className="w-full flex items-center justify-between gap-2 font-mono text-xs bg-bg px-2.5 py-1.5 rounded border border-border hover:border-border-active text-text-secondary transition-colors"
                        >
                          <span className="truncate">{settlementAddress}</span>
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </button>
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
                className="w-full py-3 bg-accent hover:bg-accent-hover disabled:opacity-60 text-[#07080A] text-sm font-semibold rounded-button transition-colors"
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
