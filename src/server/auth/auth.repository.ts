import { PrismaAdapter } from "@auth/prisma-adapter";
import { getPrisma } from "@/server/db";

export function getAuthAdapter() {
  return PrismaAdapter(getPrisma());
}

export function findLocalAdmin(username: string) {
  return getPrisma().user.findUnique({
    where: { username, role: "ADMIN" },
    select: { id: true, name: true, passwordHash: true },
  });
}
