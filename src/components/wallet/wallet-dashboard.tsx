"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { WalletStore } from "@/types/wallet";
import { useWalletStore } from "@/hooks/use-wallet-store";
import { WalletSidebar } from "@/components/wallet/wallet-sidebar";
import { WalletDetailPanel } from "@/components/wallet/wallet-detail-panel";
import { AddWalletForm } from "@/components/wallet/add-wallet-form";
import { WalletSkeleton } from "@/components/wallet/wallet-skeleton";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";

type WalletDashboardProps = {
  initialStore: WalletStore;
  mode: "public" | "admin";
};

export function WalletDashboard({ initialStore, mode }: WalletDashboardProps) {
  const { store, addWallet } = useWalletStore(initialStore);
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
    <div className="mx-auto w-full max-w-4xl">
      <header className="mb-6 text-center md:mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-teal-800/90">
          Payment details
        </p>
        <h1 className="font-display mt-2 text-3xl text-stone-900 md:text-4xl">
          My Wallet Details
        </h1>
        <p className="mt-2 text-stone-600">{store.ownerName}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {mode === "admin" ? (
            <>
              <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-900">
                Signed in as admin
              </span>
              <AdminLogoutButton />
            </>
          ) : (
            <Link
              href="/admin/login"
              className="text-sm text-teal-900 underline-offset-4 hover:underline"
            >
              Admin login
            </Link>
          )}
        </div>
      </header>

      <div className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white/95 p-5 shadow-[0_12px_40px_-24px_rgba(28,45,38,0.45)] md:flex-row md:p-6">
        <aside className="md:w-48 md:shrink-0">
          <WalletSidebar
            wallets={store.wallets}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </aside>
        <div className="min-w-0 flex-1">
          <WalletDetailPanel wallet={selected} />
        </div>
      </div>

      {mode === "admin" ? (
        <div className="mt-8">
          <AddWalletForm onSubmit={addWallet} />
        </div>
      ) : null}
    </div>
  );
}