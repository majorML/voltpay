import { NextRequest, NextResponse } from "next/server";
import { getPayment, updatePaymentStatus } from "@/lib/payments/engine";
import { ChainId } from "@/lib/chains/config";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (id === "demo") {
    return NextResponse.json({
      payment: {
        id: "demo",
        amount_cents: 25000,
        description: "B2B Service Retainer (Demo)",
        status: "pending",
        chain: null,
      },
    });
  }

  const payment = getPayment(id);
  if (!payment) {
    return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  }

  return NextResponse.json({ payment });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const body = await req.json();
    const chain = (body.chain || "stripe") as ChainId;

    if (id === "demo") {
      return NextResponse.json({
        payment: {
          id: "demo",
          amount_cents: 25000,
          description: "B2B Service Retainer (Demo)",
          status: "confirmed",
          chain,
          tx_hash: chain === "stripe" ? null : `0x${Math.random().toString(16).slice(2, 14)}`,
        },
      });
    }

    const updated = updatePaymentStatus(id, "confirmed", {
      chain,
      tx_hash: chain === "stripe" ? null : `0x${Math.random().toString(16).slice(2, 14)}`,
      stripe_session_id: chain === "stripe" ? `cs_live_${id.slice(0, 8)}` : null,
    });

    if (!updated) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    return NextResponse.json({ payment: updated });
  } catch {
    return NextResponse.json({ error: "Invalid settlement request" }, { status: 400 });
  }
}
