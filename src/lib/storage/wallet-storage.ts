import type { WalletStore } from "@/types/wallet";

let clientStore: WalletStore | null = null;
let fallbackStore: WalletStore | null = null;

/** Called from the hook with SSR data before hydration completes. */
export function primeWalletStore(initial: WalletStore): void {
  fallbackStore = initial;
  if (!clientStore) {
    clientStore = initial;
  }
}

export function getWalletStoreSnapshot(): WalletStore {
  if (clientStore) {
    return clientStore;
  }
  if (fallbackStore) {
    return fallbackStore;
  }
  throw new Error("Wallet store is not initialized");
}

export function setClientWalletStore(store: WalletStore): void {
  clientStore = store;
  fallbackStore = store;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("wallet-store-change"));
  }
}

export function subscribeWalletStore(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  const handler = () => callback();
  window.addEventListener("wallet-store-change", handler);
  window.addEventListener("focus", handler);
  return () => {
    window.removeEventListener("wallet-store-change", handler);
    window.removeEventListener("focus", handler);
  };
}

export const MFS_PROVIDER_NAMES = ["bkash", "nagad", "rocket"] as const;

export function isMfsStyleName(name: string): boolean {
  const lower = name.toLowerCase();
  return MFS_PROVIDER_NAMES.some((provider) => lower.includes(provider));
}