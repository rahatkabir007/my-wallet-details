import { WalletPageClient } from "@/components/wallet/wallet-page-client";
import { getSeedStore } from "@/lib/data/seed-wallets";

export default function HomePage() {
  return (
    <main className="page-shell">
      <WalletPageClient initialStore={getSeedStore()} />
    </main>
  );
}