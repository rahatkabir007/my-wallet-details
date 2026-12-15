"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { WalletFormInput, WalletStore } from "@/types/wallet";
import {
  getWalletStoreSnapshot,
  primeWalletStore,
  setClientWalletStore,
  subscribeWalletStore,
} from "@/lib/storage/wallet-storage";
import { createWallet, fetchWallets, removeWallet } from "@/lib/api/wallet-client";

export function useWalletStore(initialStore: WalletStore) {
  const serverSnapshotRef = useRef(initialStore);
  const [synced, setSynced] = useState(false);

  const refreshWallets = useCallback(async () => {
    const latest = await fetchWallets();
    setClientWalletStore(latest);
    setSynced(true);
  }, []);

  useEffect(() => {
    primeWalletStore(initialStore);
    void refreshWallets().catch(() => setSynced(true));
  }, [initialStore, refreshWallets]);

  const getServerSnapshot = useCallback(() => serverSnapshotRef.current, []);

  const store = useSyncExternalStore(
    subscribeWalletStore,
    getWalletStoreSnapshot,
    getServerSnapshot,
  );

  const addWallet = useCallback(async (input: WalletFormInput) => {
    const updated = await createWallet(input);
    setClientWalletStore(updated);
    return updated.wallets.at(-1);
  }, []);

  const deleteWallet = useCallback(async (id: string) => {
    const updated = await removeWallet(id);
    setClientWalletStore(updated);
  }, []);

  return { store, addWallet, deleteWallet, refreshWallets, synced };
}