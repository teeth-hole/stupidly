import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.ts";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: { client: PrismaClient; clientClass: typeof PrismaClient };
};

const cachedPrisma = globalForPrisma.prisma;
// A regenerated client can have a different schema during development reloads.
let prisma = cachedPrisma?.clientClass === PrismaClient ? cachedPrisma.client : undefined;

export function getPrisma() {
  if (!prisma) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error("DATABASE_URL must be set before using Prisma.");
    }

    prisma = new PrismaClient({ adapter: new PrismaMariaDb(databaseUrl) });
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = { client: prisma, clientClass: PrismaClient };
    }
  }

  return prisma;
}
