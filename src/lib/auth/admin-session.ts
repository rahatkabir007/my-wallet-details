import { ADMIN_SESSION_KEY } from "@/lib/constants/auth";

export function setAdminSession(active: boolean): void {
  if (typeof window === "undefined") return;
  if (active) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }
  window.dispatchEvent(new Event("admin-session-change"));
}

export function isAdminSessionActive(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

export function subscribeAdminSession(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = () => callback();
  window.addEventListener("admin-session-change", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("admin-session-change", handler);
    window.removeEventListener("storage", handler);
  };
}