"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { setAdminSession } from "@/lib/auth/admin-session";

export function AdminLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setAdminSession(false);
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="funky-btn-ghost inline-flex items-center gap-1.5 text-sm"
    >
      <LogOut className="h-4 w-4" />
      Log out
    </button>
  );
}