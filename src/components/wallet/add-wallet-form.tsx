"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { WalletFormInput, WalletType } from "@/types/wallet";
import {
  formToPayload,
  validateWalletForm,
} from "@/lib/validation/wallet-form";
import {
  Building2,
  Loader2,
  Phone,
  Rocket,
  Sparkles,
  UserRound,
} from "lucide-react";

type AddWalletFormProps = {
  onSubmit: (input: WalletFormInput) => Promise<unknown>;
  onCancel?: () => void;
};

const emptyMfs = {
  name: "",
  userName: "",
  number: "",
};

const emptyBank = {
  name: "",
  accountNumber: "",
  accountName: "",
  branch: "",
  subBranch: "",
  routingNumber: "",
};

export function AddWalletForm({ onSubmit, onCancel }: AddWalletFormProps) {
  const [walletType, setWalletType] = useState<WalletType>("mfs");
  const [mfs, setMfs] = useState(emptyMfs);
  const [bank, setBank] = useState(emptyBank);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const error = validateWalletForm(walletType, mfs, bank);
    if (error) {
      toast.error(error);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formToPayload(walletType, mfs, bank));
      setMfs(emptyMfs);
      setBank(emptyBank);
      toast.success("Wallet added — nice one!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add wallet");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
            <Rocket className="h-4 w-4 text-rust" />
            Wallet type
          </span>
          <select
            value={walletType}
            onChange={(e) => setWalletType(e.target.value as WalletType)}
            className="funky-input"
          >
            <option value="mfs">MFS (Bkash, Nagad, Rocket)</option>
            <option value="bank">Bank</option>
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
            <Sparkles className="h-4 w-4 text-butter" />
            {walletType === "bank" ? "Bank name" : "Wallet name"}
          </span>
          <input
            value={walletType === "mfs" ? mfs.name : bank.name}
            onChange={(e) =>
              walletType === "mfs"
                ? setMfs((s) => ({ ...s, name: e.target.value }))
                : setBank((s) => ({ ...s, name: e.target.value }))
            }
            className="funky-input"
            placeholder={walletType === "mfs" ? "Bkash" : "City Bank"}
          />
        </label>
      </div>

      {walletType === "mfs" ? (
        <div className="grid gap-3">
          <label className="block text-sm">
            <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
              <UserRound className="h-4 w-4 text-teal" />
              User name
            </span>
            <input
              value={mfs.userName}
              onChange={(e) =>
                setMfs((s) => ({ ...s, userName: e.target.value }))
              }
              className="funky-input"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
              <Phone className="h-4 w-4 text-ocean" />
              Number
            </span>
            <input
              value={mfs.number}
              onChange={(e) =>
                setMfs((s) => ({ ...s, number: e.target.value }))
              }
              className="funky-input font-mono"
              inputMode="tel"
            />
          </label>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 font-semibold text-ink">
              Account number
            </span>
            <input
              value={bank.accountNumber}
              onChange={(e) =>
                setBank((s) => ({ ...s, accountNumber: e.target.value }))
              }
              className="funky-input font-mono"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
              <UserRound className="h-4 w-4 text-teal" />
              Account name
            </span>
            <input
              value={bank.accountName}
              onChange={(e) =>
                setBank((s) => ({ ...s, accountName: e.target.value }))
              }
              className="funky-input"
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 flex items-center gap-1.5 font-semibold text-ink">
              <Building2 className="h-4 w-4 text-ocean" />
              Branch
            </span>
            <input
              value={bank.branch}
              onChange={(e) =>
                setBank((s) => ({ ...s, branch: e.target.value }))
              }
              className="funky-input"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 font-semibold text-ink">
              Sub-branch
            </span>
            <input
              value={bank.subBranch}
              onChange={(e) =>
                setBank((s) => ({ ...s, subBranch: e.target.value }))
              }
              className="funky-input"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 font-semibold text-ink">
              Routing number
            </span>
            <input
              value={bank.routingNumber}
              onChange={(e) =>
                setBank((s) => ({ ...s, routingNumber: e.target.value }))
              }
              className="funky-input font-mono"
            />
          </label>
        </div>
      )}

      <div className="flex flex-col-reverse gap-2 border-t-2 border-line/10 pt-4 sm:flex-row sm:justify-end">
        {onCancel ? (
          <button type="button" onClick={onCancel} className="funky-btn-ghost">
            Cancel
          </button>
        ) : null}
        <button type="submit" disabled={submitting} className="funky-btn-primary">
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Submit wallet
        </button>
      </div>
    </form>
  );
}