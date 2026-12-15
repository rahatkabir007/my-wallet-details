"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import type { WalletFormInput, WalletStore } from "@/types/wallet";
import {
  addWalletFromForm,
  deleteWalletById,
  getWalletStoreSnapshot,
  subscribeWalletStore,
} from "@/lib/storage/wallet-storage";

export function useWalletStore(initialStore: WalletStore) {
  const serverSnapshotRef = useRef(initialStore);

  const getServerSnapshot = useCallback(() => serverSnapshotRef.current, []);

  const store = useSyncExternalStore(
    subscribeWalletStore,
    getWalletStoreSnapshot,
    getServerSnapshot,
  );

  const addWallet = useCallback(async (input: WalletFormInput) => {
    const { validateWalletPayload } = await import("@/lib/api/wallet-client");
    await validateWalletPayload(input);
    return addWalletFromForm(input);
  }, []);

  const deleteWallet = useCallback(async (id: string) => {
    const { validateWalletDelete } = await import("@/lib/api/wallet-client");
    await validateWalletDelete(id);
    const removed = deleteWalletById(id);
    if (!removed) {
      throw new Error("Wallet not found");
    }
  }, []);

  return { store, addWallet, deleteWallet };
}