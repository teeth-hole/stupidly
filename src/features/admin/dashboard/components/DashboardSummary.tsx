"use client";

import { Link2Icon, ShieldCheckIcon, UsersRoundIcon } from "lucide-react";
import { Button } from "@/component/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";
import { Skeleton } from "@/component/ui/skeleton";
import { useAdminDashboard } from "../hooks/useAdminDashboard";

const metrics = [
  { key: "members", label: "일반 회원", icon: UsersRoundIcon },
  { key: "administrators", label: "관리자", icon: ShieldCheckIcon },
  { key: "socialAccounts", label: "연결된 소셜 계정", icon: Link2Icon },
] as const;

const numberFormat = new Intl.NumberFormat("ko-KR");

export function DashboardSummary() {
  const summary = useAdminDashboard();

  if (summary.isError) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <p role="alert" className="text-sm text-destructive">{summary.error.message}</p>
        <Button type="button" variant="outline" size="sm" onClick={() => summary.refetch()}>
          다시 시도
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-busy={summary.isPending}>
      {metrics.map(({ key, label, icon: Icon }) => (
        <Card key={key}>
          <CardHeader className="flex items-center justify-between gap-4">
            <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
            <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            {summary.data ? (
              <p className="text-3xl font-semibold tracking-tight tabular-nums">
                {numberFormat.format(summary.data[key])}
              </p>
            ) : <Skeleton className="h-9 w-14" />}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
