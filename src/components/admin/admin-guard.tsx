"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  isAdminSessionActive,
  subscribeAdminSession,
} from "@/lib/auth/admin-session";
import { WalletSkeleton } from "@/components/wallet/wallet-skeleton";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    setAllowed(isAdminSessionActive());
    return subscribeAdminSession(() => {
      setAllowed(isAdminSessionActive());
    });
  }, []);

  useEffect(() => {
    if (allowed === false) {
      router.replace("/admin/login");
    }
  }, [allowed, router]);

  if (allowed === null) {
    return <WalletSkeleton />;
  }

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}