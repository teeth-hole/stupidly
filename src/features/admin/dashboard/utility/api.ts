export type DashboardSummary = {
  administratorName: string;
  members: number;
  administrators: number;
  socialAccounts: number;
};

export async function getDashboardSummary(signal: AbortSignal): Promise<DashboardSummary> {
  const response = await fetch("/api/admin/dashboard", { signal, cache: "no-store" });
  if (response.status === 401 || response.status === 403) {
    throw new Error("관리자 권한을 확인할 수 없어요.");
  }

  if (!response.ok) {
    throw new Error("관리 현황을 불러오지 못했어요.");
  }

  return response.json();
}
