"use client";

import { Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";

type ConfirmModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
  icon?: React.ReactNode;
  danger?: boolean;
};

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  loading = false,
  icon,
  danger = false,
}: ConfirmModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description} icon={icon}>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="funky-btn-ghost"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => void onConfirm()}
          className={danger ? "funky-btn-danger" : "funky-btn-primary"}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}