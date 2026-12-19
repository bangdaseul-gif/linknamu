export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// 이름, 소개, 사진, 링크는 이 파일에서 수정합니다.
export const profile = {
  name: "방다슬",
  bio: "세계 최강 바이브 코드",
  // public/ 폴더에 사진을 넣고 경로를 바꿔 주세요. 예: "/profile.jpg"
  image: "/bangbang.png",
};

// TODO: 예시 주소를 실제 링크로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
