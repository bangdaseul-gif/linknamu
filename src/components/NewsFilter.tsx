import Link from "next/link";
import type { NewsSource } from "@/config/newsSources";

type NewsFilterProps = {
  sources: NewsSource[];
  selected: string[];
  keyword: string;
};

function buildHref(sourceIds: string[], keyword: string) {
  const params = new URLSearchParams();
  if (sourceIds.length) params.set("source", sourceIds.join(","));
  if (keyword) params.set("q", keyword);
  const query = params.toString();
  return query ? `/news?${query}` : "/news";
}

const chip =
  "glass rounded-full px-4 py-2 text-sm font-semibold tracking-tight aria-[current=true]:ring-2 aria-[current=true]:ring-orange-400";

export default function NewsFilter({ sources, selected, keyword }: NewsFilterProps) {
  return (
    <div className="space-y-4">
      {/* 링크 이동 없이 Enter만 눌러도 검색되도록 GET 폼을 씁니다. */}
      <form action="/news" className="flex gap-2">
        {selected.length > 0 && <input type="hidden" name="source" value={selected.join(",")} />}
        <label htmlFor="news-keyword" className="sr-only">
          검색어
        </label>
        <input
          id="news-keyword"
          name="q"
          defaultValue={keyword}
          placeholder="검색어 (예: GA, 수수료, 종신보험)"
          className="glass min-h-12 w-full rounded-2xl px-4 text-base placeholder:text-stone-500 dark:placeholder:text-stone-400"
        />
        <button type="submit" className="glass min-h-12 shrink-0 rounded-2xl px-5 font-semibold">
          검색
        </button>
      </form>

      <nav aria-label="언론사 선택" className="flex flex-wrap gap-2">
        <Link href={buildHref([], keyword)} aria-current={selected.length === 0} className={chip}>
          전체
        </Link>
        {sources.map((source) => {
          const isOn = selected.includes(source.id);
          // 누르면 선택/해제가 번갈아 바뀌어 여러 언론사를 함께 볼 수 있습니다.
          const next = isOn ? selected.filter((id) => id !== source.id) : [...selected, source.id];
          return (
            <Link key={source.id} href={buildHref(next, keyword)} aria-current={isOn} className={chip}>
              {source.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
