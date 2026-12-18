export type LinkItem = {
  /** 클릭 수 집계 키이자 /go/[id] 주소. 한번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 */
  image: string;
  links: LinkItem[];
};

// 이 파일의 내용만 바꾸면 페이지에 반영됩니다. 지금은 모두 보여 주기용 더미 값입니다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계최강 바이브코더",
  image: "/profile.svg",
  links: [
    {
      id: "github",
      title: "GitHub",
      description: "코드와 프로젝트",
      url: "https://github.com",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      description: "경력과 소개",
      url: "https://www.linkedin.com",
    },
    {
      id: "blog",
      title: "Blog",
      description: "개발 이야기",
      url: "https://example.com",
    },
  ],
};
