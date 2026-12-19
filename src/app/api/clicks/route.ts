import { connection } from "next/server";
import { links } from "@/config/profile";
import { getClicks } from "@/lib/clicks";

// 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42, "blog": 0 }
export async function GET() {
  // 빌드할 때의 값이 고정되지 않고 요청할 때마다 새로 조회합니다.
  await connection();

  try {
    const ids = links.map((link) => link.id);
    const clicks = await getClicks()
      .find({ _id: { $in: ids } })
      .toArray();
    const saved = new Map(clicks.map((click) => [click._id, click.count]));

    return Response.json(
      Object.fromEntries(ids.map((id) => [id, saved.get(id) ?? 0])),
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("클릭 수 조회 실패:", error instanceof Error ? error.name : "알 수 없는 오류");
    return new Response(null, { status: 503 });
  }
}
