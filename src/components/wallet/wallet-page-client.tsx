"use client";

import { useSyncExternalStore } from "react";
import type { WalletStore } from "@/types/wallet";
import { WalletDashboard } from "@/components/wallet/wallet-dashboard";
import {
  isAdminSessionActive,
  subscribeAdminSession,
} from "@/lib/auth/admin-session";

type WalletPageClientProps = {
  initialStore: WalletStore;
};

export function WalletPageClient({ initialStore }: WalletPageClientProps) {
  const isAdmin = useSyncExternalStore(
    subscribeAdminSession,
    isAdminSessionActive,
    () => false,
  );

  return (
    <WalletDashboard
      initialStore={initialStore}
      mode={isAdmin ? "admin" : "public"}
    />
  );
}