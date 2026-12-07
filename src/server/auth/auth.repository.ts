import { PrismaAdapter } from "@auth/prisma-adapter";
import { getPrisma } from "@/server/db";

export function getAuthAdapter() {
  return PrismaAdapter(getPrisma());
}
