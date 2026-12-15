"use client";

import { useEffect, useState } from "react";
import type { WalletStore } from "@/types/wallet";
import { useWalletStore } from "@/hooks/use-wallet-store";
import { WalletSidebar } from "@/components/wallet/wallet-sidebar";
import { WalletDetailPanel } from "@/components/wallet/wallet-detail-panel";
import { AddWalletModal } from "@/components/wallet/add-wallet-modal";
import { WalletSkeleton } from "@/components/wallet/wallet-skeleton";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { Coins } from "lucide-react";

type WalletDashboardProps = {
  initialStore: WalletStore;
  mode: "public" | "admin";
};

export function WalletDashboard({ initialStore, mode }: WalletDashboardProps) {
  const { store, addWallet, deleteWallet } = useWalletStore(initialStore);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!selectedId && store.wallets.length > 0) {
      setSelectedId(store.wallets[0].id);
    }
    if (
      selectedId &&
      !store.wallets.some((wallet) => wallet.id === selectedId)
    ) {
      setSelectedId(store.wallets[0]?.id ?? null);
    }
  }, [store.wallets, selectedId]);

  const selected =
    store.wallets.find((wallet) => wallet.id === selectedId) ?? null;

  if (!hydrated) {
    return <WalletSkeleton />;
  }

  return (
    <div className="relative mx-auto w-full max-w-4xl pb-24">
      <header className="mb-6 text-center md:mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-line bg-butter px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">
          <Coins className="h-4 w-4" />
          Cash flow central
        </div>
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          My Wallet Details
        </h1>
        <p className="mt-2 text-lg text-muted">{store.ownerName}</p>
        {mode === "admin" ? (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border-2 border-line bg-card px-3 py-1 text-xs font-bold text-rust">
              Admin mode ON
            </span>
            <AdminLogoutButton />
          </div>
        ) : null}
      </header>

      <div className="funky-card flex flex-col gap-5 p-5 md:flex-row md:p-6">
        <aside className="md:w-52 md:shrink-0">
          <WalletSidebar
            wallets={store.wallets}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </aside>
        <div className="min-w-0 flex-1">
          <WalletDetailPanel
            wallet={selected}
            isAdmin={mode === "admin"}
            onDelete={mode === "admin" ? deleteWallet : undefined}
          />
        </div>
      </div>

      {mode === "admin" ? (
        <div className="fixed bottom-6 right-6 z-40 flex justify-end">
          <AddWalletModal onSubmit={addWallet} />
        </div>
      ) : null}
    </div>
  );
}