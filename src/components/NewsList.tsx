import type { NewsItem } from "@/lib/news";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Seoul",
});

export default function NewsList({ items }: { items: NewsItem[] }) {
  if (items.length === 0) {
    return (
      <p className="glass rounded-3xl px-6 py-10 text-center text-stone-600 dark:text-stone-300">
        최근 7일 동안 조건에 맞는 기사가 없습니다.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass block rounded-3xl px-5 py-4"
          >
            <span className="block text-[1.0625rem] font-semibold leading-snug tracking-tight">
              {item.title}
              <span className="sr-only"> (새 창에서 열림)</span>
            </span>
            <span className="mt-2 block text-xs font-medium text-stone-600 dark:text-stone-300">
              {item.source}
              {item.publishedAt && ` · ${dateFormat.format(new Date(item.publishedAt))}`}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
