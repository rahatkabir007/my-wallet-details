import type { WalletStore } from "@/types/wallet";
import { STORE_VERSION } from "@/lib/constants/storage";

const OWNER_NAME = "Md Rahat Kabir Chowdhury";

const SEED_CREATED_AT = "2025-01-01T00:00:00.000Z";

export function createSeedStore(): WalletStore {
  return {
    ownerName: OWNER_NAME,
    version: STORE_VERSION,
    wallets: [
      {
        id: "seed-bkash",
        type: "mfs",
        name: "Bkash",
        userName: OWNER_NAME,
        number: "01891644265",
        createdAt: SEED_CREATED_AT,
      },
      {
        id: "seed-city-bank",
        type: "bank",
        name: "City Bank",
        accountNumber: "2183102712001",
        accountName: OWNER_NAME,
        branch: "Shyamoli Branch",
        createdAt: SEED_CREATED_AT,
      },
      {
        id: "seed-ific",
        type: "bank",
        name: "IFIC Bank",
        accountNumber: "0200066409811",
        accountName: OWNER_NAME,
        branch: "Khatunganj branch, Ctg",
        subBranch: "Korbaniganj sub-branch",
        createdAt: SEED_CREATED_AT,
      },
      {
        id: "seed-ucb",
        type: "bank",
        name: "UCB",
        accountNumber: "0523201000656902",
        accountName: OWNER_NAME,
        branch: "Anderkilla Branch, Ctg",
        createdAt: SEED_CREATED_AT,
      },
    ],
  };
}

let seedStoreSingleton: WalletStore | null = null;

export function getSeedStore(): WalletStore {
  if (!seedStoreSingleton) {
    seedStoreSingleton = createSeedStore();
  }
  return seedStoreSingleton;
}