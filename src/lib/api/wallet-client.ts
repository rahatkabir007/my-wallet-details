import type { WalletFormInput, WalletStore } from "@/types/wallet";

const JSON_HEADERS = { "Content-Type": "application/json" };

export async function fetchWallets(): Promise<WalletStore> {
  const res = await fetch("/api/wallets", {
    cache: "no-store",
    credentials: "same-origin",
  });
  if (!res.ok) {
    throw new Error("Failed to load wallets");
  }
  return (await res.json()) as WalletStore;
}

export async function createWallet(input: WalletFormInput): Promise<WalletStore> {
  const res = await fetch("/api/wallets", {
    method: "POST",
    headers: JSON_HEADERS,
    credentials: "include",
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? "Could not add wallet");
  }
  return (await res.json()) as WalletStore;
}

export async function removeWallet(id: string): Promise<WalletStore> {
  const res = await fetch(`/api/wallets?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? "Could not delete wallet");
  }
  return (await res.json()) as WalletStore;
}