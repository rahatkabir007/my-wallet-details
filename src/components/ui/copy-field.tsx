"use client";

import { Copy, Check } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

type CopyFieldProps = {
  label: string;
  value: string;
};

export function CopyField({ label, value }: CopyFieldProps) {
  const { copy, lastCopied } = useCopyToClipboard();
  const copied = lastCopied === value;

  return (
    <div className="rounded-xl border border-stone-200/80 bg-stone-50/60 px-4 py-3">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500">
        {label}
      </p>
      <div className="mt-1.5 flex items-center justify-between gap-3">
        <p className="font-mono text-sm text-stone-900 break-all">{value}</p>
        <button
          type="button"
          onClick={() => copy(value, label)}
          className="shrink-0 rounded-lg border border-stone-200 bg-white p-2 text-stone-600 transition hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          aria-label={`Copy ${label}`}
        >
          {copied ? (
            <Check className="h-4 w-4 text-teal-700" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}