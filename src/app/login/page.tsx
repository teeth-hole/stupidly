import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginLayout } from "@/features/frontend/auth/screens/Layout";

export const metadata: Metadata = { title: "로그인 · Stupidly" };

export default function LoginPage() {
  return (
    <main lang="ko" className="mx-auto w-full max-w-sm space-y-5 px-5 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">로그인</h1>
      <Suspense fallback={<p role="status">로그인 상태 확인 중…</p>}>
        <LoginLayout />
      </Suspense>
    </main>
  );
}
