"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { DashboardSummary, Invoice, Withdrawal } from "@/lib/payments/types";
import { formatUSD, statusColor } from "@/lib/payments/types";
import { CHAINS, ChainId } from "@/lib/chains/config";
import { AnimatedUSD } from "@/components/AnimatedNumber";
import { ChainIcon } from "@/components/ChainIcon";
import { RevenueChart } from "@/components/RevenueChart";
import Link from "next/link";

type Tab = "overview" | "invoices" | "withdrawals";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  // Modal states
  const [showNewLink, setShowNewLink] = useState(false);
  const [newAmount, setNewAmount] = useState("250.00");
  const [newDesc, setNewDesc] = useState("B2B Retainer");
  const [createdLink, setCreatedLink] = useState<string | null>(null);

  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmt, setWithdrawAmt] = useState("500.00");
  const [bankName, setBankName] = useState("Mercury Business Checking");
  const [bankLast4, setBankLast4] = useState("8842");

  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [invClient, setInvClient] = useState("Acme Corp");
  const [invEmail, setInvEmail] = useState("ap@acmecorp.com");
  const [invItemDesc, setInvItemDesc] = useState("Monthly Infrastructure Retainer");
  const [invAmount, setInvAmount] = useState("1200.00");

  const loadData = async () => {
    try {
      const [sumRes, invRes, wdRes] = await Promise.all([
        fetch("/api/dashboard/summary").then((r) => r.json()),
        fetch("/api/invoices").then((r) => r.json()),
        fetch("/api/withdrawals").then((r) => r.json()),
      ]);
      setSummary(sumRes);
      setInvoices(invRes.invoices || []);
      setWithdrawals(wdRes.withdrawals || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const cents = Math.round(parseFloat(newAmount || "0") * 100);
    if (cents < 100) return;
    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount_cents: cents, description: newDesc }),
    }).then((r) => r.json());
    if (res.checkout_url) {
      setCreatedLink(res.checkout_url);
      loadData();
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const cents = Math.round(parseFloat(withdrawAmt || "0") * 100);
    if (cents < 1000) return;
    await fetch("/api/withdrawals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount_cents: cents,
        bank_name: bankName,
        bank_last4: bankLast4,
      }),
    });
    setShowWithdraw(false);
    setActiveTab("withdrawals");
    loadData();
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    const cents = Math.round(parseFloat(invAmount || "0") * 100);
    if (cents < 100) return;
    await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_name: invClient,
        client_email: invEmail,
        items: [{ description: invItemDesc, quantity: 1, unit_price_cents: cents }],
      }),
    });
    setShowNewInvoice(false);
    setActiveTab("invoices");
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!summary) return null;

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-[240px] border-r border-border p-6 flex flex-col gap-6 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-[#07080A] font-bold text-sm">F</span>
          </div>
          <span className="font-semibold">FrankenPay</span>
        </div>

        <nav className="flex flex-col gap-1">
          {[
            { id: "overview" as Tab, label: "Overview" },
            { id: "invoices" as Tab, label: "Invoices" },
            { id: "withdrawals" as Tab, label: "Bank Withdrawals" },
          ].map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3 py-2 rounded-button text-sm text-left transition-colors ${
                  active
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="sidebar-active"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-bg-elevated rounded-button border border-border pointer-events-none"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2">
          <Link
            href="/pay/demo"
            className="block text-caption text-accent hover:text-accent-hover transition-colors"
          >
            Open Live Checkout →
          </Link>
          <Link
            href="/"
            className="block text-caption text-text-tertiary hover:text-text-secondary transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-[960px] space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-heading-l">Dashboard</h1>
              <p className="text-body text-text-secondary mt-1">
                Unified B2B view across fiat & multi-chain rails
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowWithdraw(true)}
                className="px-4 py-2 border border-border-active hover:border-text-tertiary text-sm font-medium rounded-button transition-colors"
              >
                Withdraw to Bank
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setCreatedLink(null);
                  setShowNewLink(true);
                }}
                className="px-4 py-2 bg-accent hover:bg-accent-hover text-[#07080A] text-sm font-semibold rounded-button transition-colors"
              >
                + New Payment Link
              </motion.button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Revenue"
              cents={summary.total_revenue_cents}
              color="text-success"
            />
            <StatCard
              label="Pending"
              cents={summary.pending_cents}
              color="text-warning"
            />
            <StatCard
              label="Available Balance"
              cents={summary.available_balance_cents}
              color="text-text-primary"
            />
            <StatCard
              label="Transactions"
              rawValue={String(summary.total_transactions)}
              color="text-text-primary"
            />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-8"
              >
                {/* 7-Day Settlement Volume SVG Chart */}
                <RevenueChart />

                {/* Revenue by Chain */}
                <div className="bg-bg-surface border border-border rounded-card p-6">
                  <h2 className="text-heading-m mb-4">Revenue by Rail</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {Object.entries(summary.by_chain).map(([chainId, data]) => {
                      const chain = CHAINS[chainId as ChainId];
                      if (!chain) return null;
                      return (
                        <div
                          key={chainId}
                          className="flex items-center gap-3 p-3 rounded-button bg-bg-elevated"
                        >
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                            style={{ backgroundColor: chain.color + "20", color: chain.color }}
                          >
                            <ChainIcon chain={chain.id} className="w-4 h-4" />
                          </span>
                          <div>
                            <div className="text-sm font-medium">{chain.name}</div>
                            <div className="font-mono text-sm tabular-nums text-text-secondary">
                              {formatUSD(data.amount_cents)}
                            </div>
                          </div>
                          <div className="ml-auto text-caption text-text-tertiary">
                            {data.count} txn{data.count !== 1 ? "s" : ""}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-bg-surface border border-border rounded-card p-6">
                  <h2 className="text-heading-m mb-4">Recent Transactions</h2>
                  <div className="space-y-0.5">
                    <div className="grid grid-cols-[1fr_120px_120px_100px] gap-4 px-3 py-2 text-caption text-text-tertiary uppercase tracking-wide">
                      <span>Description</span>
                      <span>Rail</span>
                      <span className="text-right">Amount</span>
                      <span className="text-right">Status</span>
                    </div>

                    {summary.recent_payments.map((payment, i) => {
                      const chain = payment.chain ? CHAINS[payment.chain as ChainId] : null;
                      return (
                        <div
                          key={payment.id}
                          className={`grid grid-cols-[1fr_120px_120px_100px] gap-4 px-3 py-3 rounded-button ${
                            i % 2 === 0 ? "bg-transparent" : "bg-[#0F0F0F]"
                          } hover:bg-bg-elevated transition-colors`}
                        >
                          <div>
                            <div className="text-sm">{payment.description}</div>
                            <div className="text-caption text-text-tertiary">
                              {new Date(payment.created_at).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex items-center">
                            {chain && (
                              <span
                                className="px-2 py-0.5 rounded-badge text-[11px] font-medium uppercase"
                                style={{
                                  backgroundColor: chain.color + "20",
                                  color: chain.color,
                                }}
                              >
                                {chain.name}
                              </span>
                            )}
                          </div>
                          <div className="text-right font-mono text-sm tabular-nums">
                            {formatUSD(payment.amount_cents)}
                          </div>
                          <div className="text-right">
                            <span
                              className={`px-2 py-0.5 rounded-badge text-[11px] font-medium uppercase ${statusColor(payment.status)}`}
                            >
                              {payment.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "invoices" && (
              <motion.div
                key="invoices"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="bg-bg-surface border border-border rounded-card p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-heading-m">B2B Invoices</h2>
                  <button
                    onClick={() => setShowNewInvoice(true)}
                    className="text-sm text-accent hover:text-accent-hover"
                  >
                    + Create Invoice
                  </button>
                </div>
                {invoices.length === 0 ? (
                  <p className="text-body text-text-secondary">
                    No invoices yet. Click &ldquo;+ Create Invoice&rdquo; to bill a B2B client with a dual fiat + crypto checkout link.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {invoices.map((inv) => (
                      <div key={inv.id} className="flex items-center justify-between p-3 bg-bg-elevated rounded-button">
                        <div>
                          <div className="text-sm font-medium">{inv.number} — {inv.client_name}</div>
                          <div className="text-caption text-text-tertiary">{inv.client_email}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="font-mono text-sm tabular-nums">{formatUSD(inv.total_cents)}</div>
                          {inv.payment_id && (
                            <Link
                              href={`/pay/${inv.payment_id}`}
                              className="px-2.5 py-1 bg-accent/20 text-accent hover:bg-accent/30 rounded-badge text-xs font-medium transition-colors"
                            >
                              Pay Link →
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "withdrawals" && (
              <motion.div
                key="withdrawals"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="bg-bg-surface border border-border rounded-card p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-heading-m">Bank Withdrawals (Off-Ramp)</h2>
                  <button
                    onClick={() => setShowWithdraw(true)}
                    className="text-sm text-accent hover:text-accent-hover"
                  >
                    + New Withdrawal
                  </button>
                </div>
                {withdrawals.length === 0 ? (
                  <p className="text-body text-text-secondary">
                    No withdrawals requested yet. Click &ldquo;Withdraw to Bank&rdquo; to settle your unified fiat + crypto balance directly to your bank account.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {withdrawals.map((w) => (
                      <div key={w.id} className="flex items-center justify-between p-3 bg-bg-elevated rounded-button">
                        <div>
                          <div className="text-sm font-medium">{w.bank_name} (•••• {w.bank_last4})</div>
                          <div className="text-caption text-text-tertiary">
                            Est. arrival: {new Date(w.estimated_arrival).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm tabular-nums">{formatUSD(w.amount_cents)}</span>
                          <span className={`px-2 py-0.5 rounded-badge text-[11px] font-medium uppercase ${statusColor(w.status)}`}>
                            {w.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* New Payment Link Modal */}
      <AnimatePresence>
        {showNewLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
            onClick={() => setShowNewLink(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="w-full max-w-[420px] bg-bg-surface border border-border rounded-card p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-heading-m">Create Payment Link</h3>
              {createdLink ? (
                <div className="space-y-4">
                  <p className="text-body text-success">Payment link ready!</p>
                  <div className="p-3 bg-bg-elevated border border-border rounded-button font-mono text-xs break-all">
                    {createdLink}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={createdLink}
                      className="flex-1 text-center py-2 bg-accent hover:bg-accent-hover text-white text-sm rounded-button"
                    >
                      Open Checkout
                    </Link>
                    <button
                      onClick={() => setShowNewLink(false)}
                      className="px-4 py-2 border border-border text-sm rounded-button"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCreatePayment} className="space-y-4">
                  <div>
                    <label className="block text-caption text-text-secondary mb-1">Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm font-mono outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-caption text-text-secondary mb-1">Description</label>
                    <input
                      type="text"
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowNewLink(false)}
                      className="px-4 py-2 border border-border text-sm rounded-button"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm rounded-button"
                    >
                      Create Link
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bank Withdrawal Modal */}
      <AnimatePresence>
        {showWithdraw && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
            onClick={() => setShowWithdraw(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="w-full max-w-[420px] bg-bg-surface border border-border rounded-card p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-heading-m">Withdraw to Bank Account</h3>
              <form onSubmit={handleWithdraw} className="space-y-4">
                <div>
                  <label className="block text-caption text-text-secondary mb-1">
                    Amount (USD — min $10.00)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="10"
                    value={withdrawAmt}
                    onChange={(e) => setWithdrawAmt(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm font-mono outline-none"
                  />
                </div>
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Account Last 4</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={bankLast4}
                    onChange={(e) => setBankLast4(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm font-mono outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWithdraw(false)}
                    className="px-4 py-2 border border-border text-sm rounded-button"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm rounded-button"
                  >
                    Request Payout
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Invoice Modal */}
      <AnimatePresence>
        {showNewInvoice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
            onClick={() => setShowNewInvoice(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="w-full max-w-[420px] bg-bg-surface border border-border rounded-card p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-heading-m">Create B2B Invoice</h3>
              <form onSubmit={handleCreateInvoice} className="space-y-4">
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Client Name</label>
                  <input
                    type="text"
                    value={invClient}
                    onChange={(e) => setInvClient(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Client Email</label>
                  <input
                    type="email"
                    value={invEmail}
                    onChange={(e) => setInvEmail(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Line Item</label>
                  <input
                    type="text"
                    value={invItemDesc}
                    onChange={(e) => setInvItemDesc(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-caption text-text-secondary mb-1">Amount (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    value={invAmount}
                    onChange={(e) => setInvAmount(e.target.value)}
                    className="w-full h-10 px-3 bg-bg border border-border focus:border-accent rounded-button text-sm font-mono outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNewInvoice(false)}
                    className="px-4 py-2 border border-border text-sm rounded-button"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm rounded-button"
                  >
                    Create &amp; Generate Link
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({
  label,
  cents,
  rawValue,
  color,
}: {
  label: string;
  cents?: number;
  rawValue?: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      whileHover={{ y: -2 }}
      className="bg-bg-surface border border-border rounded-card p-5 transition-colors hover:border-border-active"
    >
      <div className="text-caption text-text-secondary mb-2">{label}</div>
      <div className={`text-heading-l font-mono tabular-nums ${color}`}>
        {typeof cents === "number" ? <AnimatedUSD cents={cents} /> : rawValue}
      </div>
    </motion.div>
  );
}
