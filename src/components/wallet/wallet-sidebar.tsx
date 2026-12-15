"use client";

import type { Wallet } from "@/types/wallet";
import { Landmark, Smartphone, Zap } from "lucide-react";
import { isMfsStyleName } from "@/lib/storage/wallet-storage";

type WalletSidebarProps = {
  wallets: Wallet[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function WalletSidebar({
  wallets,
  selectedId,
  onSelect,
}: WalletSidebarProps) {
  if (wallets.length === 0) {
    return (
      <p className="text-sm font-medium text-muted">No wallets yet — hit Add wallet.</p>
    );
  }

  return (
    <nav className="flex flex-row gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
      {wallets.map((wallet) => {
        const isMfs =
          wallet.type === "mfs" || isMfsStyleName(wallet.name);
        const active = wallet.id === selectedId;
        const Icon = isMfs ? Smartphone : Landmark;

        return (
          <button
            key={wallet.id}
            type="button"
            onClick={() => onSelect(wallet.id)}
            className={`group flex min-w-[10rem] items-center gap-2.5 rounded-2xl border-2 px-3 py-3 text-left text-sm font-semibold transition md:min-w-0 md:w-full ${
              active
                ? "funky-tab-active"
                : "border-line bg-card text-ink hover:-rotate-1 hover:bg-butter/40"
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-line ${
                active ? "border-white/40 bg-white/15 text-white" : "bg-butter text-ink"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="truncate">{wallet.name}</span>
            {active ? (
              <Zap className="ml-auto h-4 w-4 text-butter" />
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}