import { head, put } from "@vercel/blob";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { getSeedStore } from "@/lib/data/seed-wallets";
import { STORE_VERSION } from "@/lib/constants/storage";
import type { WalletStore } from "@/types/wallet";

const BLOB_PATHNAME = "wallet-store.json";
const LOCAL_FILE = path.join(process.cwd(), "data", "wallet-store.json");

function normalizeStore(parsed: unknown): WalletStore | null {
  if (!parsed || typeof parsed !== "object") return null;
  const candidate = parsed as Partial<WalletStore>;
  if (
    typeof candidate.ownerName !== "string" ||
    !Array.isArray(candidate.wallets)
  ) {
    return null;
  }
  return {
    ownerName: candidate.ownerName,
    version: candidate.version ?? STORE_VERSION,
    wallets: candidate.wallets as WalletStore["wallets"],
  };
}

async function readFromBlob(): Promise<WalletStore | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const meta = await head(BLOB_PATHNAME);
    const res = await fetch(meta.url, { cache: "no-store" });
    if (!res.ok) return null;
    return normalizeStore(await res.json());
  } catch {
    return null;
  }
}

async function readFromLocalFile(): Promise<WalletStore | null> {
  try {
    const raw = await readFile(LOCAL_FILE, "utf8");
    return normalizeStore(JSON.parse(raw));
  } catch {
    return null;
  }
}

async function writeToBlob(store: WalletStore): Promise<void> {
  const body = JSON.stringify({ ...store, version: STORE_VERSION });
  await put(BLOB_PATHNAME, body, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}

async function writeToLocalFile(store: WalletStore): Promise<void> {
  await mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await writeFile(
    LOCAL_FILE,
    JSON.stringify({ ...store, version: STORE_VERSION }),
    "utf8",
  );
}

export async function loadPersistedWalletStore(): Promise<WalletStore> {
  const existing = (await readFromBlob()) ?? (await readFromLocalFile());
  if (existing) {
    return existing;
  }

  const seed = getSeedStore();
  await savePersistedWalletStore(seed);
  return seed;
}

export async function savePersistedWalletStore(store: WalletStore): Promise<void> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await writeToBlob(store);
    return;
  }
  await writeToLocalFile(store);
}