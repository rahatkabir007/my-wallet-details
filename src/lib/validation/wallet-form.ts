import type { WalletFormInput, WalletType } from "@/types/wallet";

export function validateWalletForm(
  walletType: WalletType,
  mfs: { name: string; userName: string; number: string },
  bank: {
    name: string;
    accountNumber: string;
    accountName: string;
    branch: string;
  },
): string | null {
  if (walletType === "mfs") {
    if (!mfs.name.trim()) return "Wallet name is required";
    if (!mfs.userName.trim()) return "User name is required";
    if (!mfs.number.trim()) return "Mobile number is required";
    return null;
  }

  if (!bank.name.trim()) return "Bank / wallet name is required";
  if (!bank.accountNumber.trim()) return "Account number is required";
  if (!bank.accountName.trim()) return "Account name is required";
  if (!bank.branch.trim()) return "Branch is required";
  return null;
}

export function formToPayload(
  walletType: WalletType,
  mfs: { name: string; userName: string; number: string },
  bank: {
    name: string;
    accountNumber: string;
    accountName: string;
    branch: string;
    subBranch: string;
    routingNumber: string;
  },
): WalletFormInput {
  if (walletType === "mfs") {
    return {
      type: "mfs",
      name: mfs.name.trim(),
      userName: mfs.userName.trim(),
      number: mfs.number.trim(),
    };
  }
  return {
    type: "bank",
    name: bank.name.trim(),
    accountNumber: bank.accountNumber.trim(),
    accountName: bank.accountName.trim(),
    branch: bank.branch.trim(),
    subBranch: bank.subBranch.trim() || undefined,
    routingNumber: bank.routingNumber.trim() || undefined,
  };
}