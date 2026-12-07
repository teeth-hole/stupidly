import "server-only";
import { getPrisma } from "@/server/db";

export function findAdmin(userId: string) {
  return getPrisma().user.findUnique({
    where: { id: userId, role: "ADMIN" },
    select: { name: true },
  });
}

export function readDashboardCounts() {
  const prisma = getPrisma();

  return Promise.all([
    prisma.user.groupBy({ by: ["role"], _count: true }),
    prisma.account.count(),
  ]);
}
