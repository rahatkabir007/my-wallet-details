import {
  WALLET_STORAGE_KEY,
  STORE_VERSION,
} from "@/lib/constants/storage";
import { getSeedStore } from "@/lib/data/seed-wallets";
import type { Wallet, WalletFormInput, WalletStore } from "@/types/wallet";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

let snapshotCache: WalletStore | null = null;
let snapshotCacheKey: string | null = null;

function normalizeStore(parsed: unknown): WalletStore | null {
  if (!parsed || typeof parsed !== "object") return null;
  const candidate = parsed as Partial<WalletStore>;
  if (
    typeof candidate.ownerName !== "string" ||
    !Array.isArray(candidate.wallets)
  ) {
    return null;
  }
  return {
    ownerName: candidate.ownerName,
    version: candidate.version ?? STORE_VERSION,
    wallets: candidate.wallets as Wallet[],
  };
}

function loadWalletStoreUncached(): WalletStore {
  if (!isBrowser()) {
    return getSeedStore();
  }
  try {
    const raw = window.localStorage.getItem(WALLET_STORAGE_KEY);
    if (!raw) {
      const seed = getSeedStore();
      writeWalletStore(seed);
      return seed;
    }
    const parsed = normalizeStore(JSON.parse(raw));
    if (!parsed) {
      const seed = getSeedStore();
      writeWalletStore(seed);
      return seed;
    }
    return parsed;
  } catch {
    const seed = getSeedStore();
    writeWalletStore(seed);
    return seed;
  }
}

/** Stable snapshot for `useSyncExternalStore` — same reference until storage changes. */
export function getWalletStoreSnapshot(): WalletStore {
  if (!isBrowser()) {
    return getSeedStore();
  }

  const raw = window.localStorage.getItem(WALLET_STORAGE_KEY);
  const cacheKey = raw ?? "__empty__";

  if (snapshotCache && snapshotCacheKey === cacheKey) {
    return snapshotCache;
  }

  const store = loadWalletStoreUncached();
  snapshotCacheKey = window.localStorage.getItem(WALLET_STORAGE_KEY) ?? "__empty__";
  snapshotCache = store;
  return store;
}

export function readWalletStore(): WalletStore {
  return getWalletStoreSnapshot();
}

export function writeWalletStore(store: WalletStore): void {
  if (!isBrowser()) return;
  const payload = { ...store, version: STORE_VERSION };
  const serialized = JSON.stringify(payload);
  window.localStorage.setItem(WALLET_STORAGE_KEY, serialized);
  snapshotCache = payload;
  snapshotCacheKey = serialized;
  window.dispatchEvent(new Event("wallet-store-change"));
}

export function subscribeWalletStore(callback: () => void): () => void {
  if (!isBrowser()) return () => undefined;
  const handler = () => callback();
  window.addEventListener("wallet-store-change", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("wallet-store-change", handler);
    window.removeEventListener("storage", handler);
  };
}

export function deleteWalletById(id: string): boolean {
  const store = readWalletStore();
  const nextWallets = store.wallets.filter((wallet) => wallet.id !== id);
  if (nextWallets.length === store.wallets.length) {
    return false;
  }
  writeWalletStore({ ...store, wallets: nextWallets });
  return true;
}

export function addWalletFromForm(input: WalletFormInput): Wallet {
  const store = readWalletStore();
  const createdAt = new Date().toISOString();
  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `wallet-${Date.now()}`;

  let wallet: Wallet;

  if (input.type === "mfs") {
    wallet = {
      id,
      type: "mfs",
      name: input.name.trim(),
      userName: input.userName.trim(),
      number: input.number.trim(),
      createdAt,
    };
  } else {
    wallet = {
      id,
      type: "bank",
      name: input.name.trim(),
      accountNumber: input.accountNumber.trim(),
      accountName: input.accountName.trim(),
      branch: input.branch.trim(),
      subBranch: input.subBranch?.trim() || undefined,
      routingNumber: input.routingNumber?.trim() || undefined,
      createdAt,
    };
  }

  writeWalletStore({
    ...store,
    wallets: [...store.wallets, wallet],
  });

  return wallet;
}

export const MFS_PROVIDER_NAMES = ["bkash", "nagad", "rocket"] as const;

export function isMfsStyleName(name: string): boolean {
  const lower = name.toLowerCase();
  return MFS_PROVIDER_NAMES.some((provider) => lower.includes(provider));
}