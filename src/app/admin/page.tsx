import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminAccessNotice } from "@/features/admin/dashboard/components/AdminAccessNotice";
import { AdminDashboardLayout } from "@/features/admin/dashboard/screens/Layout";
import { getAdminAccess } from "@/server/admin/dashboard.service";
import { localAdminEnabled } from "@/server/auth/local-admin";

export const metadata: Metadata = {
  title: "관리자 · Stupidly",
  robots: { index: false },
};

async function ProtectedAdminDashboard() {
  await connection();
  const access = await getAdminAccess();
  if (access.status === "unauthenticated") {
    redirect(localAdminEnabled ? "/admin/login" : "/login?next=admin");
  }

  if (access.status === "forbidden") {
    return <AdminAccessNotice loginHref={localAdminEnabled ? "/admin/login" : "/login?next=admin"} />;
  }

  const sidebarOpen = (await cookies()).get("sidebar_state")?.value !== "false";
  return <AdminDashboardLayout sidebarOpen={sidebarOpen} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p role="status" lang="ko" className="p-6">관리자 권한 확인 중…</p>}>
      <ProtectedAdminDashboard />
    </Suspense>
  );
}
