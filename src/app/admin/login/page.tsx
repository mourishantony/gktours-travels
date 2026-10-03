import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { LogoMark } from "@/components/ui/Logo";
import { adminHref } from "@/lib/admin-path";
import { getCurrentAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLoginPage() {
  if (await getCurrentAdmin()) redirect(adminHref());
  return (
    <main className="grid min-h-svh place-items-center bg-ink-950 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-lift">
        <LogoMark className="size-12" />
        <h1 className="mt-6 text-2xl font-semibold text-ink-950">Admin sign in</h1>
        <p className="mt-1 mb-6 text-sm text-ink-500">GK Tours &amp; Travels control panel</p>
        <LoginForm />
      </div>
    </main>
  );
}
