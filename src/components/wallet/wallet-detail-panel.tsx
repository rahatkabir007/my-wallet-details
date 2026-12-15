"use client";

import type { Wallet } from "@/types/wallet";
import { MfsDetail } from "@/components/wallet/mfs-detail";
import { BankDetail } from "@/components/wallet/bank-detail";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Flame, Trash2, Wallet as WalletIcon } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

type WalletDetailPanelProps = {
  wallet: Wallet | null;
  isAdmin?: boolean;
  onDelete?: (id: string) => Promise<void>;
};

export function WalletDetailPanel({
  wallet,
  isAdmin = false,
  onDelete,
}: WalletDetailPanelProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!wallet) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted bg-card px-6 text-center">
        <div className="funky-icon-ring mb-3">
          <WalletIcon className="h-6 w-6" />
        </div>
        <p className="font-display text-lg text-ink">Pick a wallet</p>
        <p className="mt-2 max-w-xs text-sm text-muted">
          Tap something on the left to peek the details.
        </p>
      </div>
    );
  }

  const walletId = wallet.id;
  const walletName = wallet.name;

  async function handleConfirmDelete() {
    if (!onDelete) return;
    setDeleting(true);
    try {
      await onDelete(walletId);
      toast.success("Wallet deleted");
      setDeleteOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete wallet");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="h-full rounded-2xl border-2 border-line bg-card p-5 md:p-6">
        <div className="mb-5 flex items-start justify-between gap-3 border-b-2 border-line/10 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rust">
              {wallet.type === "mfs" ? "Mobile money" : "Bank account"}
            </p>
            <h2 className="font-display mt-1 text-2xl text-ink">{wallet.name}</h2>
          </div>
          {isAdmin && onDelete ? (
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="funky-btn-danger inline-flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          ) : null}
        </div>
        {wallet.type === "mfs" ? (
          <MfsDetail wallet={wallet} />
        ) : (
          <BankDetail wallet={wallet} />
        )}
      </div>

      <ConfirmModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
        danger
        title={`Remove ${walletName}?`}
        description="Gone from this browser for good. No undo — just add it again if you change your mind."
        confirmLabel="Yeah, delete it"
        icon={<Flame className="h-5 w-5 text-danger" />}
      />
    </>
  );
}