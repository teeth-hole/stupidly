import "server-only";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { findLocalAdmin } from "./auth.repository";
import { verifyPassword } from "./password";

export const localAdminEnabled = process.env.NODE_ENV === "development";

const loginInput = z.object({
  username: z.string().trim().min(1).max(64),
  password: z.string().min(1).max(128),
});

export const localAdminProvider = Credentials({
  id: "local-admin",
  name: "로컬 관리자",
  credentials: { username: {}, password: { type: "password" } },
  async authorize(credentials, request) {
    const hostname = new URL(request.url).hostname;
    if (!localAdminEnabled || (hostname !== "localhost" && hostname !== "127.0.0.1")) {
      return null;
    }

    const input = loginInput.safeParse(credentials);
    if (!input.success) return null;

    const { username, password } = input.data;
    const admin = await findLocalAdmin(username);
    if (!admin?.passwordHash || !await verifyPassword(password, admin.passwordHash)) {
      return null;
    }

    return { id: admin.id, name: admin.name };
  },
});
