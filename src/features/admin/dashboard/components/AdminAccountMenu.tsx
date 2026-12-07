"use client";

import { useMutation } from "@tanstack/react-query";
import { ArrowUpRightIcon, ChevronsUpDownIcon, LogOutIcon, UserRoundIcon } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Avatar, AvatarFallback } from "@/component/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/component/ui/dropdown-menu";
import { SidebarMenuButton, useSidebar } from "@/component/ui/sidebar";
import { useAdminDashboard } from "../hooks/useAdminDashboard";

export function AdminAccountMenu() {
  const { isMobile } = useSidebar();
  const { data } = useAdminDashboard();
  const logout = useMutation({ mutationFn: () => signOut({ redirectTo: "/" }) });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton size="lg" aria-label="관리자 계정 메뉴">
            <Avatar className="size-8 rounded-lg">
              <AvatarFallback className="rounded-lg"><UserRoundIcon className="size-4" /></AvatarFallback>
            </Avatar>
            <span className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{data?.administratorName ?? "관리자"}</span>
              <span className="text-xs text-muted-foreground">관리자</span>
            </span>
            <ChevronsUpDownIcon className="ml-auto size-4" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" className="min-w-44">
          <DropdownMenuItem asChild>
            <Link href="/"><ArrowUpRightIcon /> 공개 사이트</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled={logout.isPending} onSelect={() => logout.mutate()}>
            <LogOutIcon /> 로그아웃
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {logout.isError && (
        <p role="alert" className="px-2 text-xs text-destructive">로그아웃하지 못했어요.</p>
      )}
    </>
  );
}
