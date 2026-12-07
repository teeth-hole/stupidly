import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "../utility/api";

export function useAdminDashboard() {
  return useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: ({ signal }) => getDashboardSummary(signal),
    retry: false,
  });
}
