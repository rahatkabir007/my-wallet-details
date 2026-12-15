import { WalletPageClient } from "@/components/wallet/wallet-page-client";
import { getSeedStore } from "@/lib/data/seed-wallets";

export default function HomePage() {
  const initialStore = getSeedStore();

  return (
    <main className="page-shell">
      <WalletPageClient initialStore={initialStore} />
    </main>
  );
}