import "server-only";
import { randomInt } from "node:crypto";
import NextAuth, { customFetch } from "next-auth";
import Kakao from "next-auth/providers/kakao";
import Naver from "next-auth/providers/naver";
import { getAuthAdapter } from "./auth.repository";
import { localAdminEnabled, localAdminProvider } from "./local-admin";

declare module "next-auth" {
  interface Session {
    user: { id: string; name: string | null };
  }
}

function anonymousProfile(providerUserId: string | undefined) {
  if (!providerUserId) {
    throw new Error("Social login did not return a user ID.");
  }

  return {
    id: providerUserId,
    name: `멍청이${randomInt(100000, 1000000)}`,
    email: null,
    image: null,
  };
}

function naverProvider(state: string | null | undefined) {
  const tokenUrl = "https://nid.naver.com/oauth2.0/token";

  return Naver({
    checks: ["state"],
    authorization: {
      url: "https://nid.naver.com/oauth2.0/authorize",
      params: { scope: "" },
    },
    token: tokenUrl,
    client: { token_endpoint_auth_method: "client_secret_post" },
    profile: (profile) => anonymousProfile(profile.response?.id),
    account: () => ({}),
    [customFetch](input, init) {
      // Naver also requires the validated callback state in the token request.
      if (input === tokenUrl && state && init?.body instanceof URLSearchParams) {
        const body = new URLSearchParams(init.body);
        body.set("state", state);
        return fetch(input, { ...init, body });
      }

      return fetch(input, init);
    },
  });
}

export const { handlers, auth } = NextAuth((request) => ({
  adapter: getAuthAdapter(),
  session: { strategy: localAdminEnabled ? "jwt" : "database" },
  pages: { signIn: "/login", error: "/login" },
  providers: [
    Kakao({
      checks: ["state"],
      profile: (profile) => anonymousProfile(profile.id?.toString()),
      account: () => ({}),
    }),
    naverProvider(request?.nextUrl.searchParams.get("state")),
    ...(localAdminEnabled ? [localAdminProvider] : []),
  ],
  callbacks: {
    session: ({ session, user, token }) => {
      const id = user?.id ?? token?.sub;
      if (!id) throw new Error("Session is missing a user ID.");

      return {
        expires: session.expires,
        user: { id, name: user?.name ?? token?.name ?? null },
      };
    },
  },
}));
