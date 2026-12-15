"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { WalletFormInput, WalletStore } from "@/types/wallet";
import {
  addWalletFromForm,
  readWalletStore,
  subscribeWalletStore,
} from "@/lib/storage/wallet-storage";

export function useWalletStore(initialStore: WalletStore) {
  const getServerSnapshot = useCallback(() => initialStore, [initialStore]);

  const store = useSyncExternalStore(
    subscribeWalletStore,
    readWalletStore,
    getServerSnapshot,
  );

  const addWallet = useCallback(async (input: WalletFormInput) => {
    const { validateWalletPayload } = await import("@/lib/api/wallet-client");
    await validateWalletPayload(input);
    return addWalletFromForm(input);
  }, []);

  return { store, addWallet };
}