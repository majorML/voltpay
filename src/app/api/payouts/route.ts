import { NextRequest, NextResponse } from "next/server";
import { createVendorPayout, getDashboardSummary, listVendorPayouts } from "@/lib/payments/engine";
import type { VendorPayoutRail } from "@/lib/payments/types";

const VALID_RAILS = new Set<VendorPayoutRail>([
  "ach",
  "wire",
  "ethereum",
  "base",
  "polygon",
  "solana",
  "near",
]);

export async function GET() {
  const payouts = listVendorPayouts();
  return NextResponse.json({ payouts });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { vendor_name, vendor_email, rail, destination, amount_cents, memo } = body;

    if (!vendor_name || typeof vendor_name !== "string" || !vendor_name.trim()) {
      return NextResponse.json({ error: "Vendor name is required" }, { status: 400 });
    }
    if (!VALID_RAILS.has(rail)) {
      return NextResponse.json({ error: "Invalid payout rail" }, { status: 400 });
    }
    if (!destination || typeof destination !== "string" || !destination.trim()) {
      return NextResponse.json({ error: "Destination bank or wallet is required" }, { status: 400 });
    }

    const cents = Math.round(Number(amount_cents));
    if (!Number.isFinite(cents) || cents < 100) {
      return NextResponse.json(
        { error: "Minimum vendor payout is $1.00 (100 cents)" },
        { status: 400 }
      );
    }

    const summary = getDashboardSummary();
    if (cents > summary.available_balance_cents) {
      return NextResponse.json(
        { error: "Insufficient available treasury balance" },
        { status: 400 }
      );
    }

    const payout = createVendorPayout({
      vendor_name: vendor_name.trim(),
      vendor_email: typeof vendor_email === "string" ? vendor_email.trim() : "",
      rail,
      destination: destination.trim(),
      amount_cents: cents,
      memo: typeof memo === "string" ? memo.trim() : "Supplier payout",
    });

    return NextResponse.json({ payout });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
