export type WalletType = "mfs" | "bank";

export interface BaseWallet {
  id: string;
  type: WalletType;
  name: string;
  createdAt: string;
}

export interface MfsWallet extends BaseWallet {
  type: "mfs";
  userName: string;
  number: string;
}

export interface BankWallet extends BaseWallet {
  type: "bank";
  accountNumber: string;
  accountName: string;
  branch: string;
  subBranch?: string;
  routingNumber?: string;
}

export type Wallet = MfsWallet | BankWallet;

export interface WalletStore {
  ownerName: string;
  wallets: Wallet[];
  version: number;
}

export type MfsFormInput = {
  type: "mfs";
  name: string;
  userName: string;
  number: string;
};

export type BankFormInput = {
  type: "bank";
  name: string;
  accountNumber: string;
  accountName: string;
  branch: string;
  subBranch?: string;
  routingNumber?: string;
};

export type WalletFormInput = MfsFormInput | BankFormInput;