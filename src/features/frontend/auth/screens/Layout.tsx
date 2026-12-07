"use client";

import { useSearchParams } from "next/navigation";
import { SignOutButton } from "../components/SignOutButton";
import { SocialLoginButton } from "../components/SocialLoginButton";
import { useAuth } from "../hooks/useAuth";

export function LoginLayout() {
  const params = useSearchParams();
  const redirectTo = params.get("next") === "admin" ? "/admin" : "/login";
  const { session, login, logout } = useAuth(redirectTo);
  const callbackFailed = params.has("error");

  if (session.isPending) {
    return <p role="status">로그인 상태 확인 중…</p>;
  }

  if (session.isError) {
    return <p role="alert" className="text-destructive">로그인 상태를 확인하지 못했어요.</p>;
  }

  if (session.data?.user) {
    return (
      <section className="space-y-4">
        <p>{session.data.user.name} 님, 로그인했어요.</p>
        <SignOutButton pending={logout.isPending} onClick={() => logout.mutate()} />
        {logout.isError && (
          <p role="alert" className="text-destructive">로그아웃하지 못했어요. 다시 시도해 주세요.</p>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <p className="text-sm text-muted-foreground">
        처음 로그인하면 랜덤 닉네임으로 가입돼요.
      </p>
      <div className="flex flex-col items-center gap-2">
        <SocialLoginButton provider="kakao" disabled={login.isPending} onClick={() => login.mutate("kakao")} />
        <SocialLoginButton provider="naver" disabled={login.isPending} onClick={() => login.mutate("naver")} />
      </div>
      {(callbackFailed || login.isError) && (
        <p role="alert" className="text-sm text-destructive">로그인하지 못했어요. 다시 시도해 주세요.</p>
      )}
    </section>
  );
}
