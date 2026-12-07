import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/component/ui/breadcrumb";
import { Separator } from "@/component/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/component/ui/sidebar";
import { TooltipProvider } from "@/component/ui/tooltip";
import { AdminSidebar } from "../components/AdminSidebar";
import { DashboardSummary } from "../components/DashboardSummary";

export function AdminDashboardLayout({ sidebarOpen }: { sidebarOpen: boolean }) {
  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider defaultOpen={sidebarOpen} lang="ko">
        <AdminSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-3 border-b px-4 transition-[height] group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 sm:px-6">
            <SidebarTrigger aria-label="사이드바 접기 또는 펼치기" />
            <Separator orientation="vertical" className="data-[orientation=vertical]:h-4" />
            <Breadcrumb aria-label="현재 위치">
              <BreadcrumbList>
                <BreadcrumbItem>관리자</BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>개요</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <section className="mx-auto w-full max-w-6xl space-y-5 px-5 py-8 sm:px-8">
            <h1 className="text-2xl font-semibold tracking-tight">개요</h1>
            <DashboardSummary />
          </section>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
