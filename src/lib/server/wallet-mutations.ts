import type { Wallet, WalletFormInput, WalletStore } from "@/types/wallet";

export function addWalletToStore(
  store: WalletStore,
  input: WalletFormInput,
): { store: WalletStore; wallet: Wallet } {
  const createdAt = new Date().toISOString();
  const id = crypto.randomUUID();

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

  return {
    wallet,
    store: {
      ...store,
      wallets: [...store.wallets, wallet],
    },
  };
}

export function deleteWalletFromStore(
  store: WalletStore,
  id: string,
): WalletStore | null {
  const nextWallets = store.wallets.filter((wallet) => wallet.id !== id);
  if (nextWallets.length === store.wallets.length) {
    return null;
  }
  return { ...store, wallets: nextWallets };
}