"use client";

import type { Wallet } from "@/types/wallet";
import { Smartphone, Landmark } from "lucide-react";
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
      <p className="text-sm text-stone-500">No wallets yet. Add one below.</p>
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
            className={`group flex min-w-[9rem] items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition md:min-w-0 md:w-full ${
              active
                ? "border-teal-800 bg-teal-900 text-white shadow-md"
                : "border-stone-200 bg-white text-stone-700 hover:border-teal-700/40 hover:bg-teal-50/60"
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                active ? "text-teal-100" : "text-teal-800"
              }`}
            />
            <span className="truncate font-medium">{wallet.name}</span>
          </button>
        );
      })}
    </nav>
  );
}