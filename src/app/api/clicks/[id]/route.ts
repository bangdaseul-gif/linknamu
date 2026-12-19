import { links } from "@/config/profile";
import { getClicks } from "@/lib/clicks";

// 링크의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다.
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 데이터가 쌓이지 않게 합니다.
  if (!links.some((link) => link.id === id)) {
    return new Response(null, { status: 404 });
  }

  try {
    const click = await getClicks().findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ count: click?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error instanceof Error ? error.name : "알 수 없는 오류");
    return new Response(null, { status: 503 });
  }
}
