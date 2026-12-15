import Link from "next/link";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata = {
  title: "Admin login · My Wallet Details",
};

export default function AdminLoginPage() {
  return (
    <main className="page-shell flex flex-col items-center justify-center gap-6">
      <AdminLoginForm />
      <Link href="/" className="text-sm text-stone-600 hover:text-teal-900">
        Back to public wallet page
      </Link>
    </main>
  );
}