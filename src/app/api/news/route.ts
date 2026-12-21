import type { NextRequest } from "next/server";
import { getNews } from "@/lib/news";

// 예: /api/news?source=insnews,fins&q=GA
// source를 빼면 전체 언론사, q를 빼면 키워드 없이 최신 기사를 돌려줍니다.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const sourceIds = (params.get("source") ?? "").split(",").filter(Boolean);
  const keyword = (params.get("q") ?? "").slice(0, 50);

  const news = await getNews(sourceIds, keyword);
  return Response.json(news);
}
