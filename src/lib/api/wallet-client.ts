import type { WalletFormInput, WalletStore } from "@/types/wallet";

const JSON_HEADERS = { "Content-Type": "application/json" };

export async function fetchSeedWallets(): Promise<WalletStore> {
  const res = await fetch("/api/wallets", { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to load wallet seed data");
  }
  return (await res.json()) as WalletStore;
}

export async function validateWalletPayload(
  input: WalletFormInput,
): Promise<void> {
  const res = await fetch("/api/wallets", {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? "Validation failed");
  }
}

export async function validateWalletDelete(id: string): Promise<void> {
  const res = await fetch(
    `/api/wallets?id=${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? "Delete validation failed");
  }
}