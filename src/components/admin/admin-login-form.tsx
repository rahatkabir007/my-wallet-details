"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { setAdminSession } from "@/lib/auth/admin-session";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim()) {
      toast.error("Username is required");
      return;
    }
    if (!password.trim()) {
      toast.error("Password is required");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(data.error ?? "Invalid username or password");
        return;
      }

      setAdminSession(true);
      toast.success("Welcome back");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="funky-modal w-full max-w-sm p-6"
    >
      <div className="mb-5 flex items-center gap-2 text-ink">
        <div className="funky-icon-ring">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="font-display text-xl">Admin login</h1>
      </div>

      <label className="mb-3 block text-sm">
        <span className="mb-1.5 block font-semibold text-ink">Username</span>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          className="funky-input"
        />
      </label>

      <label className="mb-5 block text-sm">
        <span className="mb-1.5 block font-semibold text-ink">Password</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="funky-input"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="funky-btn-primary flex w-full"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Sign in
      </button>
    </form>
  );
}