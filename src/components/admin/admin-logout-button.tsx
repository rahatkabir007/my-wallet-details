"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { setAdminSession } from "@/lib/auth/admin-session";

export function AdminLogoutButton() {
  const router = useRouter();

  function handleLogout() {
    setAdminSession(false);
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 hover:border-teal-800 hover:text-teal-900"
    >
      <LogOut className="h-4 w-4" />
      Log out
    </button>
  );
}