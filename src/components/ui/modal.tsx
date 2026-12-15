"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
};

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  icon,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close modal backdrop"
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="funky-modal relative z-10 w-full max-w-lg animate-[modal-pop_0.35s_cubic-bezier(0.34,1.56,0.64,1)]"
      >
        <div className="flex items-start justify-between gap-3 border-b-2 border-line/15 px-5 py-4">
          <div className="flex items-start gap-3">
            {icon ? (
              <div className="funky-icon-ring shrink-0">{icon}</div>
            ) : null}
            <div>
              <h2 id="modal-title" className="font-display text-xl text-ink">
                {title}
              </h2>
              {description ? (
                <p className="mt-1 text-sm text-muted">{description}</p>
              ) : null}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border-2 border-line bg-card p-2 text-ink transition hover:bg-butter"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}