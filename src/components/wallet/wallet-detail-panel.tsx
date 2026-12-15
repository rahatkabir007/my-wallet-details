"use client";

import type { Wallet } from "@/types/wallet";
import { MfsDetail } from "@/components/wallet/mfs-detail";
import { BankDetail } from "@/components/wallet/bank-detail";

type WalletDetailPanelProps = {
  wallet: Wallet | null;
};

export function WalletDetailPanel({ wallet }: WalletDetailPanelProps) {
  if (!wallet) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-stone-200 bg-stone-50/50 px-6 text-center">
        <p className="font-display text-lg text-stone-800">Pick a wallet</p>
        <p className="mt-2 max-w-xs text-sm text-stone-500">
          Select an entry on the left to view payment details and copy values.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full rounded-xl border border-stone-200/90 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 border-b border-stone-100 pb-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-teal-800">
          {wallet.type === "mfs"
            ? "Mobile financial service"
            : "Bank account"}
        </p>
        <h2 className="font-display mt-1 text-2xl text-stone-900">
          {wallet.name}
        </h2>
      </div>
      {wallet.type === "mfs" ? (
        <MfsDetail wallet={wallet} />
      ) : (
        <BankDetail wallet={wallet} />
      )}
    </div>
  );
}