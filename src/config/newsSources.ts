// 뉴스를 가져올 언론사 목록입니다. 추가하거나 빼려면 이 배열만 고치면 됩니다.
// domain은 구글 뉴스에서 "site:도메인"으로 해당 언론사 기사만 찾는 데 쓰입니다.
export type NewsSource = {
  id: string;
  name: string;
  domain: string;
  // 종합 경제지처럼 보험 외 기사가 많은 곳은 검색어가 없을 때 이 키워드로 좁힙니다.
  defaultKeyword?: string;
};

export const newsSources: NewsSource[] = [
  { id: "insnews", name: "한국보험신문", domain: "insnews.co.kr" },
  { id: "insjournal", name: "보험저널", domain: "insjournal.co.kr" },
  { id: "insweek", name: "보험신보", domain: "insweek.co.kr" },
  { id: "fins", name: "보험매일", domain: "fins.co.kr" },
  { id: "fntimes", name: "한국금융신문", domain: "fntimes.com", defaultKeyword: "보험" },
  { id: "kbanker", name: "대한금융신문", domain: "kbanker.co.kr", defaultKeyword: "보험" },
  { id: "tfmedia", name: "조세금융신문", domain: "tfmedia.co.kr", defaultKeyword: "보험" },
  { id: "bizwatch", name: "비즈워치", domain: "bizwatch.co.kr", defaultKeyword: "보험" },
  { id: "dealsite", name: "딜사이트", domain: "dealsite.co.kr", defaultKeyword: "보험" },
  { id: "mt", name: "머니투데이", domain: "mt.co.kr", defaultKeyword: "보험" },
  { id: "dazabi", name: "이즈보험", domain: "dazabi.com", defaultKeyword: "보험" },
];
