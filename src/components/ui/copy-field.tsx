"use client";

import { Check, ClipboardCopy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

type CopyFieldProps = {
  label: string;
  value: string;
};

export function CopyField({ label, value }: CopyFieldProps) {
  const { copy, lastCopied } = useCopyToClipboard();
  const copied = lastCopied === value;

  return (
    <div className="funky-field-copy">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="font-mono text-sm text-ink break-all">{value}</p>
        <button
          type="button"
          onClick={() => copy(value, label)}
          className="funky-copy-btn"
          aria-label={`Copy ${label}`}
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <ClipboardCopy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}