import { Button } from "@/component/ui/button";

export function SignOutButton({ pending, onClick }: { pending: boolean; onClick: () => void }) {
  return (
    <Button type="button" variant="outline" disabled={pending} onClick={onClick}>
      {pending ? "로그아웃 중…" : "로그아웃"}
    </Button>
  );
}
