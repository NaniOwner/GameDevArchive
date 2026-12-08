# Game Dev Archive 유지보수

## 프로젝트

개인 게임 개발자 포트폴리오와 기술 아카이브를 운영한다. Astro Nano의 구조를 확장한 Astro 정적 사이트에 TypeScript, Tailwind CSS, Markdown/MDX, Shiki, Mermaid, Pagefind를 사용한다.

| 경로 | 책임 |
| --- | --- |
| `src/consts.ts` | 소개, 연락처, 섹션 설정 |
| `src/components/`, `src/layouts/`, `src/styles/` | 공통 UI와 디자인 토큰 |
| `src/pages/` | 목록 및 상세 라우팅 |
| `src/content.config.ts` | 콘텐츠 스키마 |
| `src/content/` | 프로젝트, 기술 글, 개발 일지, 위키, 자료 |
| `public/` | 공개 승인된 미디어와 문서 |
| `templates/` | 새 콘텐츠의 frontmatter와 문서 형식 |
| `pages.config.json`, `.github/workflows/` | Pages URL과 배포 |

## 콘텐츠

대상 `templates/` 파일을 복사해 해당 컬렉션에 추가한다. 공통 필드는 `title`, `description`, `date`, `category`, `draft`이며 날짜는 ISO 날짜 표기를 사용한다. `tags`와 `updatedDate`는 관련 문서 및 작성 이력에 활용한다. 프로젝트의 상태와 역할, 미디어는 확인된 정보로 업데이트한다. 기술 문서는 문제, 선택 근거, 검증 조건과 개선 방향을 중심으로 기록한다.

공개되지 않은 팀 소스, 자격 증명, 개인정보, 구매 에셋 원본은 저장소에 넣지 않는다. 직접 확인하지 않은 성과, 측정치와 개인 경력을 쓰지 않는다. `draft` 는 게시 표시를 제어하며 공개 저장소 보안을 담당하지 않는다. 저장소 생성, Push, 배포는 사용자 승인 후 수행한다.

## 코드 및 디자인

테마 변수와 공통 컴포넌트를 사용한다. 다크 모드를 기본값으로 두며 라이트 모드, 키보드 포커스, 모바일 레이아웃, reduced motion을 유지한다. 콘텐츠는 컬렉션에서 읽고 UI에 개별 글을 하드코딩하지 않는다. 내부 경로는 `url`과 `entryUrl`로 구성한다. 변경 범위를 필요한 기능에 한정하고 신규 라이브러리는 기존 도구로 요구사항을 충족할 수 없을 때 검토한다.

## 검증 및 배포

Node.js 24에서 `npm ci`, `npm run check`, `npm run build`를 실행한다. `npm run dev`로 편집을 확인하고 `npm run preview`에서 검색, Mermaid, 테마 및 모바일 탐색을 확인한다. 빌드에 내부 링크 검사기가 포함된다. 배포 가능한 미디어는 경로와 대체 텍스트를 확인한다. Pages 설정과 배포 절차는 `README.md`를 따른다.
