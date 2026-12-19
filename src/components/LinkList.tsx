"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/config/profile";

type Counts = Record<string, number>;

// 응답 순서가 뒤바뀌어도 더 최신인 큰 값을 유지합니다.
function mergeCounts(current: Counts, next: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    let active = true;

    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks");
        if (!response.ok) return;
        const next: Counts = await response.json();
        if (active) setCounts((current) => mergeCounts(current, next));
      } catch {
        // 불러오지 못해도 링크는 그대로 사용할 수 있습니다.
      }
    }

    loadCounts();
    return () => {
      active = false;
    };
  }, []);

  async function recordClick(id: string) {
    try {
      // keepalive: 페이지를 떠나더라도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) return;
      const { count }: { count: number } = await response.json();
      setCounts((current) => mergeCounts(current, { [id]: count }));
    } catch {
      // 집계에 실패해도 링크 이동에는 영향을 주지 않습니다.
    }
  }

  return (
    <ul className="mt-12 space-y-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onOpen={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
