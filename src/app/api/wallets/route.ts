import { NextResponse } from "next/server";
import type { WalletFormInput } from "@/types/wallet";
import { isAdminRequest } from "@/lib/server/admin-cookie";
import {
  addWalletToStore,
  deleteWalletFromStore,
} from "@/lib/server/wallet-mutations";
import {
  loadPersistedWalletStore,
  savePersistedWalletStore,
} from "@/lib/server/wallet-persistence";

export async function GET() {
  const store = await loadPersistedWalletStore();
  return NextResponse.json(store, {
    headers: { "Cache-Control": "no-store" },
  });
}

function validateWalletBody(body: WalletFormInput): string | null {
  if (!body.type || !body.name?.trim()) {
    return "Wallet type and name are required";
  }

  if (body.type === "mfs") {
    if (!body.userName?.trim() || !body.number?.trim()) {
      return "MFS wallets require user name and number";
    }
    return null;
  }

  if (body.type === "bank") {
    if (
      !body.accountNumber?.trim() ||
      !body.accountName?.trim() ||
      !body.branch?.trim()
    ) {
      return "Bank wallets require account number, account name, and branch";
    }
    return null;
  }

  return "Unknown wallet type";
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: WalletFormInput;
  try {
    body = (await request.json()) as WalletFormInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validationError = validateWalletBody(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const current = await loadPersistedWalletStore();
  const { store } = addWalletToStore(current, body);
  await savePersistedWalletStore(store);

  return NextResponse.json(store);
}

export async function DELETE(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Wallet id is required" },
      { status: 400 },
    );
  }

  const current = await loadPersistedWalletStore();
  const next = deleteWalletFromStore(current, id);
  if (!next) {
    return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
  }

  await savePersistedWalletStore(next);
  return NextResponse.json(next);
}