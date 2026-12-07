import Link from "next/link";
import { Button } from "@/component/ui/button";

export function LoginLink() {
  return (
    <Button asChild size="lg">
      <Link href="/login" lang="ko">로그인</Link>
    </Button>
  );
}
