import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Sign In",
  description: "Authorized login for Setu Solution lead management.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="hero-mesh py-16 sm:py-24">
      <div className="container-page">
        <AdminLoginForm />
      </div>
    </section>
  );
}
