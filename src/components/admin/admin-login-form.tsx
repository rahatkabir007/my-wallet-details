"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import {
  setAdminSession,
  validateAdminCredentials,
} from "@/lib/auth/admin-session";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        toast.error("Invalid username or password");
        return;
      }

      if (validateAdminCredentials(username, password)) {
        setAdminSession(true);
        toast.success("Welcome back");
        router.push("/admin");
        router.refresh();
      } else {
        toast.error("Invalid username or password");
      }
    } catch {
      toast.error("Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-5 flex items-center gap-2 text-teal-900">
        <Lock className="h-5 w-5" />
        <h1 className="font-display text-xl">Admin login</h1>
      </div>

      <label className="mb-3 block text-sm">
        <span className="mb-1.5 block font-medium text-stone-700">Username</span>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
          required
        />
      </label>

      <label className="mb-5 block text-sm">
        <span className="mb-1.5 block font-medium text-stone-700">Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 outline-none focus:border-teal-700"
          required
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-900 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Sign in
      </button>
    </form>
  );
}