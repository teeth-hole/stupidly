import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { AdminLoginForm } from "../components/AdminLoginForm";

export function AdminLoginLayout() {
  return (
    <main lang="ko" className="mx-auto flex min-h-svh w-full max-w-sm items-center px-5">
      <Card className="w-full">
        <CardHeader>
          <CardTitle><h1 className="text-xl font-semibold">관리자 로그인</h1></CardTitle>
        </CardHeader>
        <CardContent><AdminLoginForm /></CardContent>
        <CardFooter>
          <Link href="/login?next=admin" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
            소셜 계정으로 로그인
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
