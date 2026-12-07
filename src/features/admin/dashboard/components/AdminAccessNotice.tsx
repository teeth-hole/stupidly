import Link from "next/link";
import { Button } from "@/component/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";

export function AdminAccessNotice({ loginHref }: { loginHref: string }) {
  return (
    <main lang="ko" className="mx-auto flex min-h-svh w-full max-w-md items-center px-5">
      <Card className="w-full">
        <CardHeader>
          <CardTitle><h1>관리자 권한이 필요해요.</h1></CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button asChild><Link href="/">공개 사이트</Link></Button>
          <Button asChild variant="outline"><Link href={loginHref}>계정 확인</Link></Button>
        </CardContent>
      </Card>
    </main>
  );
}
