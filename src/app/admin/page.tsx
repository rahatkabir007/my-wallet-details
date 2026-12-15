import Link from "next/link";
import { AdminGuard } from "@/components/admin/admin-guard";
import { WalletDashboard } from "@/components/wallet/wallet-dashboard";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { getSeedStore } from "@/lib/data/seed-wallets";

export const metadata = {
  title: "Admin · My Wallet Details",
};

export default function AdminPage() {
  const initialStore = getSeedStore();

  return (
    <main className="page-shell">
      <AdminGuard>
        <div className="mx-auto mb-4 flex w-full max-w-4xl items-center justify-end gap-3">
          <Link href="/" className="text-sm text-stone-600 hover:text-teal-900">
            View public page
          </Link>
          <AdminLogoutButton />
        </div>
        <WalletDashboard initialStore={initialStore} mode="admin" />
      </AdminGuard>
    </main>
  );
}