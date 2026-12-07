"use client";

import { type FormEvent } from "react";
import { Button } from "@/component/ui/button";
import { Input } from "@/component/ui/input";
import { useAdminLogin } from "../hooks/useAdminLogin";

export function AdminLoginForm() {
  const login = useAdminLogin();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (login.isPending) return;

    const data = new FormData(event.currentTarget);
    login.mutate({
      username: String(data.get("username") ?? ""),
      password: String(data.get("password") ?? ""),
    });
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label htmlFor="admin-username" className="text-sm font-medium">아이디</label>
        <Input id="admin-username" name="username" autoComplete="username" maxLength={64} required />
      </div>
      <div className="space-y-2">
        <label htmlFor="admin-password" className="text-sm font-medium">비밀번호</label>
        <Input id="admin-password" name="password" type="password" autoComplete="current-password" maxLength={128} required />
      </div>
      {login.isError && (
        <p role="alert" className="text-sm text-destructive">{login.error.message}</p>
      )}
      <Button type="submit" className="w-full" disabled={login.isPending || login.isSuccess}>
        {login.isPending ? "로그인 중…" : "로그인"}
      </Button>
    </form>
  );
}
