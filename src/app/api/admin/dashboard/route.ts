import { getAdminDashboard } from "@/server/admin/dashboard.service";

export async function GET() {
  const result = await getAdminDashboard();
  const headers = { "Cache-Control": "private, no-store" };

  if (result.status === "unauthenticated") {
    return Response.json({ message: "로그인이 필요해요." }, { status: 401, headers });
  }

  if (result.status === "forbidden") {
    return Response.json({ message: "관리자 권한이 필요해요." }, { status: 403, headers });
  }

  return Response.json(result.summary, { headers });
}
