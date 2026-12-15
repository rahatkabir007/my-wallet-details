"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import type { WalletFormInput } from "@/types/wallet";
import { Modal } from "@/components/ui/modal";
import { AddWalletForm } from "@/components/wallet/add-wallet-form";

type AddWalletModalProps = {
  onSubmit: (input: WalletFormInput) => Promise<unknown>;
};

export function AddWalletModal({ onSubmit }: AddWalletModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="funky-fab group">
        <Plus className="h-5 w-5 transition group-hover:rotate-90" />
        <span>Add wallet</span>
        <Sparkles className="h-4 w-4 text-butter" />
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Drop a new wallet in"
        description="Saved in this browser only — vibes stay local."
        icon={<Plus className="h-5 w-5" />}
      >
        <AddWalletForm
          onCancel={() => setOpen(false)}
          onSubmit={async (input) => {
            await onSubmit(input);
            setOpen(false);
          }}
        />
      </Modal>
    </>
  );
}