export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// 이름, 소개, 사진, 링크는 이 파일에서 수정합니다.
export const profile = {
  name: "방다슬",
  bio: "풀스택 개발자ㅣ요즘에는 AI 개발에 관심이 많아요",
  // public/ 폴더에 사진을 넣고 경로를 바꿔 주세요. 예: "/profile.jpg"
  image: "/bangbang.png",
};

export const links: LinkItem[] = [
  { id: "news", title: "보험 뉴스 모아보기", url: "/news" },
  { id: "github", title: "깃허브", url: "https://github.com/bangdaseul-gif" },
  { id: "blog", title: "블로그", url: "https://www.naver.com" },
  { id: "email", title: "이메일", url: "mailto:bangdaseul@gmail.com" },
];
