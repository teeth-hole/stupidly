import type { Session } from "next-auth";
import { signIn, signOut } from "next-auth/react";

export type SocialProvider = "kakao" | "naver";

export async function getSession(signal: AbortSignal): Promise<Session | null> {
  const response = await fetch("/api/auth/session", { signal, cache: "no-store" });
  if (!response.ok) {
    throw new Error("로그인 상태를 확인하지 못했어요.");
  }

  return response.json();
}

export function startSocialLogin(provider: SocialProvider, redirectTo: "/login" | "/admin") {
  return signIn(provider, { redirectTo });
}

export function endSession() {
  return signOut({ redirect: false, redirectTo: "/login" });
}
