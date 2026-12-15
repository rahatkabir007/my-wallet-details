import Link from "next/link";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata = {
  title: "Login · My Wallet Details",
};

export default function LoginPage() {
  return (
    <main className="page-shell flex flex-col items-center justify-center gap-6">
      <AdminLoginForm />
      <Link href="/" className="text-sm font-semibold text-ocean hover:text-rust">
        Back to wallet page
      </Link>
    </main>
  );
}