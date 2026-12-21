import type { Metadata } from "next";
import Link from "next/link";
import NewsFilter from "@/components/NewsFilter";
import NewsList from "@/components/NewsList";
import ThemeToggle from "@/components/ThemeToggle";
import { newsSources } from "@/config/newsSources";
import { getNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "보험 뉴스 모아보기 | 링크나무",
  description: "보험·금융 전문지의 최근 기사를 한곳에서 봅니다.",
};

type NewsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const params = await searchParams;
  const validIds = new Set(newsSources.map((source) => source.id));
  const selected = first(params.source)
    .split(",")
    .filter((id) => validIds.has(id));
  const keyword = first(params.q).trim().slice(0, 50);

  const { items, failed } = await getNews(selected, keyword);

  return (
    <main className="relative min-h-dvh px-5 py-20 sm:px-10">
      <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
        <Link href="/" className="glass flex h-11 items-center rounded-full px-4 text-sm font-semibold">
          ← 링크
        </Link>
      </div>
      <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>

      <div className="mx-auto w-full max-w-2xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold tracking-tight">보험 뉴스 모아보기</h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
            최근 7일 기사 · 30분마다 새로 가져옵니다
          </p>
        </header>

        <NewsFilter sources={newsSources} selected={selected} keyword={keyword} />

        {failed.length > 0 && (
          <p role="status" className="text-sm text-orange-700 dark:text-orange-300">
            {failed.join(", ")} 기사를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
          </p>
        )}

        <NewsList items={items} />
      </div>
    </main>
  );
}
