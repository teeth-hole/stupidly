import { signIn } from "next-auth/react";

export async function signInAsLocalAdmin(input: { username: string; password: string }) {
  const result = await signIn("local-admin", {
    ...input,
    redirect: false,
    redirectTo: "/admin",
  });

  if (!result?.ok || result.error || !result.url) {
    throw new Error("아이디 또는 비밀번호를 확인해 주세요.");
  }

  window.location.assign(result.url);
}
