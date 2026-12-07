import "server-only";
import { auth } from "@/server/auth/auth.service";
import { findAdmin, readDashboardCounts } from "./dashboard.repository";

export async function getAdminAccess() {
  const session = await auth();
  if (!session?.user?.id) {
    return { status: "unauthenticated" } as const;
  }

  const admin = await findAdmin(session.user.id);
  if (!admin) {
    return { status: "forbidden" } as const;
  }

  return { status: "authorized", admin } as const;
}

export async function getAdminDashboard() {
  const access = await getAdminAccess();
  if (access.status !== "authorized") {
    return access;
  }

  const [usersByRole, accountCount] = await readDashboardCounts();
  return {
    status: "authorized",
    summary: {
      administratorName: access.admin.name ?? "관리자",
      members: usersByRole.find(({ role }) => role === "USER")?._count ?? 0,
      administrators: usersByRole.find(({ role }) => role === "ADMIN")?._count ?? 0,
      socialAccounts: accountCount,
    },
  } as const;
}
