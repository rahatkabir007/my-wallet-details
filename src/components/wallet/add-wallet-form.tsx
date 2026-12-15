"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { WalletFormInput, WalletType } from "@/types/wallet";
import { Loader2, Plus } from "lucide-react";

type AddWalletFormProps = {
  onSubmit: (input: WalletFormInput) => Promise<unknown>;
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

export function AddWalletForm({ onSubmit }: AddWalletFormProps) {
  const [walletType, setWalletType] = useState<WalletType>("mfs");
  const [mfs, setMfs] = useState(emptyMfs);
  const [bank, setBank] = useState(emptyBank);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (walletType === "mfs") {
        await onSubmit({
          type: "mfs",
          name: mfs.name,
          userName: mfs.userName,
          number: mfs.number,
        });
        setMfs(emptyMfs);
      } else {
        await onSubmit({
          type: "bank",
          name: bank.name,
          accountNumber: bank.accountNumber,
          accountName: bank.accountName,
          branch: bank.branch,
          subBranch: bank.subBranch || undefined,
          routingNumber: bank.routingNumber || undefined,
        });
        setBank(emptyBank);
      }
      toast.success("Wallet added");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add wallet");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:p-6"
    >
      <h3 className="font-display text-lg text-stone-900">Add wallet</h3>
      <p className="mt-1 text-sm text-stone-500">
        New entries are saved in this browser only.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-stone-700">
            Wallet type <span className="text-rose-600">*</span>
          </span>
          <select
            value={walletType}
            onChange={(e) => setWalletType(e.target.value as WalletType)}
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-stone-900 outline-none focus:border-teal-700"
            required
          >
            <option value="mfs">MFS (Bkash, Nagad, Rocket)</option>
            <option value="bank">Bank</option>
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-stone-700">
            {walletType === "bank" ? "Bank / wallet name" : "Wallet name"}{" "}
            <span className="text-rose-600">*</span>
          </span>
          <input
            value={walletType === "mfs" ? mfs.name : bank.name}
            onChange={(e) =>
              walletType === "mfs"
                ? setMfs((s) => ({ ...s, name: e.target.value }))
                : setBank((s) => ({ ...s, name: e.target.value }))
            }
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
            placeholder={walletType === "mfs" ? "Bkash" : "City Bank"}
            required
          />
        </label>
      </div>

      {walletType === "mfs" ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium text-stone-700">
              User name <span className="text-rose-600">*</span>
            </span>
            <input
              value={mfs.userName}
              onChange={(e) =>
                setMfs((s) => ({ ...s, userName: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
              required
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium text-stone-700">
              Number <span className="text-rose-600">*</span>
            </span>
            <input
              value={mfs.number}
              onChange={(e) =>
                setMfs((s) => ({ ...s, number: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 font-mono outline-none focus:border-teal-700"
              inputMode="tel"
              required
            />
          </label>
        </div>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-stone-700">
              Account number <span className="text-rose-600">*</span>
            </span>
            <input
              value={bank.accountNumber}
              onChange={(e) =>
                setBank((s) => ({ ...s, accountNumber: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 font-mono outline-none focus:border-teal-700"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-stone-700">
              Account name <span className="text-rose-600">*</span>
            </span>
            <input
              value={bank.accountName}
              onChange={(e) =>
                setBank((s) => ({ ...s, accountName: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-stone-700">
              Branch <span className="text-rose-600">*</span>
            </span>
            <input
              value={bank.branch}
              onChange={(e) =>
                setBank((s) => ({ ...s, branch: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-stone-700">
              Sub-branch
            </span>
            <input
              value={bank.subBranch}
              onChange={(e) =>
                setBank((s) => ({ ...s, subBranch: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
            />
          </label>
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1.5 block font-medium text-stone-700">
              Routing number
            </span>
            <input
              value={bank.routingNumber}
              onChange={(e) =>
                setBank((s) => ({ ...s, routingNumber: e.target.value }))
              }
              className="w-full rounded-lg border border-stone-300 px-3 py-2.5 font-mono outline-none focus:border-teal-700"
            />
          </label>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800 disabled:opacity-60"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        Submit wallet
      </button>
    </form>
  );
}