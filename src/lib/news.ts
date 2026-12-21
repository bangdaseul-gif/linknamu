import { newsSources, type NewsSource } from "@/config/newsSources";

export type NewsItem = {
  title: string;
  url: string;
  source: string;
  publishedAt: string | null;
};

// 같은 언론사·검색어 조합은 30분 동안 다시 요청하지 않고 저장된 결과를 씁니다.
const REVALIDATE_SECONDS = 60 * 30;
const ITEMS_PER_SOURCE = 20;

function decodeEntities(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&")
    .trim();
}

function readTag(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return match ? decodeEntities(match[1]) : "";
}

function buildFeedUrl(source: NewsSource, keyword: string) {
  const query = [keyword || source.defaultKeyword, `site:${source.domain}`, "when:7d"].filter(Boolean).join(" ");
  const params = new URLSearchParams({ q: query, hl: "ko", gl: "KR", ceid: "KR:ko" });
  return `https://news.google.com/rss/search?${params}`;
}

async function fetchSource(source: NewsSource, keyword: string): Promise<NewsItem[]> {
  const response = await fetch(buildFeedUrl(source, keyword), {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error(`${source.name} 응답 ${response.status}`);

  const xml = await response.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

  return items.slice(0, ITEMS_PER_SOURCE).map((item) => {
    // 구글 뉴스 제목은 "기사 제목 - 언론사" 형태라 끝의 언론사 이름을 떼어냅니다.
    const title = readTag(item, "title").replace(/\s+-\s+[^-]+$/, "");
    const pubDate = readTag(item, "pubDate");
    const date = pubDate ? new Date(pubDate) : null;

    return {
      title,
      url: readTag(item, "link"),
      source: source.name,
      publishedAt: date && !Number.isNaN(date.getTime()) ? date.toISOString() : null,
    };
  });
}

// 선택한 언론사들의 최근 7일 기사를 모아 최신순으로 돌려줍니다.
// 한 곳이 실패해도 나머지 언론사 기사는 그대로 보여줍니다.
export async function getNews(sourceIds: string[], keyword = "") {
  const targets = sourceIds.length
    ? newsSources.filter((source) => sourceIds.includes(source.id))
    : newsSources;

  const results = await Promise.allSettled(
    targets.map((source) => fetchSource(source, keyword.trim())),
  );

  const failed: string[] = [];
  const items = results.flatMap((result, index) => {
    if (result.status === "fulfilled") return result.value;
    failed.push(targets[index].name);
    return [];
  });

  items.sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  return { items, failed };
}
