import { NextResponse } from "next/server";
import { getSeedStore } from "@/lib/data/seed-wallets";
import type { WalletFormInput } from "@/types/wallet";

/** SSR / reference payload — live data lives in browser localStorage. */
export async function GET() {
  const store = getSeedStore();
  return NextResponse.json(store);
}

/** Validates wallet form shape; persistence is handled on the client. */
export async function POST(request: Request) {
  let body: WalletFormInput;
  try {
    body = (await request.json()) as WalletFormInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.type || !body.name?.trim()) {
    return NextResponse.json(
      { error: "Wallet type and name are required" },
      { status: 400 },
    );
  }

  if (body.type === "mfs") {
    if (!body.userName?.trim() || !body.number?.trim()) {
      return NextResponse.json(
        { error: "MFS wallets require user name and number" },
        { status: 400 },
      );
    }
  } else if (body.type === "bank") {
    if (
      !body.accountNumber?.trim() ||
      !body.accountName?.trim() ||
      !body.branch?.trim()
    ) {
      return NextResponse.json(
        {
          error:
            "Bank wallets require account number, account name, and branch",
        },
        { status: 400 },
      );
    }
  } else {
    return NextResponse.json({ error: "Unknown wallet type" }, { status: 400 });
  }

  return NextResponse.json({ ok: true, payload: body });
}

/** Validates delete requests; removal is handled on the client. */
export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Wallet id is required" },
      { status: 400 },
    );
  }
  return NextResponse.json({ ok: true, id });
}