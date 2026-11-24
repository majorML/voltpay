import { NextRequest, NextResponse } from "next/server";
import { createInvoice, listInvoices } from "@/lib/payments/engine";

export async function GET() {
  const invoices = listInvoices();
  return NextResponse.json({ invoices });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { client_name, client_email, items } = body;

    if (!client_name || !client_email || !items || !Array.isArray(items)) {
      return NextResponse.json(
        { error: "client_name, client_email, and items[] are required" },
        { status: 400 }
      );
    }

    const invoice = createInvoice(client_name, client_email, items);
    return NextResponse.json({ invoice });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
