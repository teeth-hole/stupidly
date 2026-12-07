import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminLoginLayout } from "@/features/admin/auth/screens/Layout";
import { localAdminEnabled } from "@/server/auth/local-admin";

export const metadata: Metadata = {
  title: "관리자 로그인 · Stupidly",
  robots: { index: false },
};

export default function AdminLoginPage() {
  if (!localAdminEnabled) notFound();
  return <AdminLoginLayout />;
}
