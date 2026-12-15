import { WalletDashboard } from "@/components/wallet/wallet-dashboard";
import { getSeedStore } from "@/lib/data/seed-wallets";

export default function HomePage() {
  const initialStore = getSeedStore();

  return (
    <main className="page-shell">
      <WalletDashboard initialStore={initialStore} mode="public" />
    </main>
  );
}