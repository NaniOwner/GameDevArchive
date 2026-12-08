export const SITE = {
  NAME: "Game Dev Archive",
  DESCRIPTION: "Unreal Engine · C++ 게임플레이 프로그래밍 포트폴리오와 개발 기록",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 2,
};

export const PROFILE = {
  github: "",
  email: "",
  resume: "",
  headline: "게임플레이 프로그래머",
  summary: "Unreal Engine과 C++로 멀티플레이 게임의 전투와 AI를 구현합니다. 팀 프로젝트에서 맡은 시스템의 설계와 문제 해결 과정을 기록합니다.",
  stack: ["Unreal Engine 5", "C++", "Gameplay Ability System", "Behavior Tree", "Multiplayer"],
};

export const SECTIONS = {
  projects: { title: "Projects", subtitle: "게임 프로젝트와 담당 시스템" },
  blog: { title: "Tech Blog", subtitle: "구현과 디버깅 과정에서 내린 기술적 판단" },
  devlog: { title: "Devlog", subtitle: "작업과 검증 항목을 날짜별로 기록" },
  wiki: { title: "Wiki", subtitle: "게임 개발 중 다시 찾아볼 개념과 패턴" },
  resources: { title: "Resources", subtitle: "공식 문서, 논문, 개발 및 에셋 제작 도구" },
} as const;
