# Game Dev Archive

Unreal Engine과 C++ 게임플레이 개발을 위한 개인 포트폴리오와 기술 아카이브입니다. Astro Nano `1.0.0`의 [66aa017d](https://github.com/markhorn-dev/astro-nano/commit/66aa017d614828ba5dba02a9e51a1a714850ad31)를 기준으로 PageLayout, Container, Header, Footer, ArrowCard와 상수 구조를 확장했습니다. 원본 MIT 고지를 `LICENSE`에 유지합니다.

## 로컬 실행

Node.js 24 LTS를 기준으로 합니다. Rider 또는 VS Code에서 이 폴더를 열고 실행합니다.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

개발 서버 기본 주소는 `http://localhost:4321/`입니다. Pagefind는 정적 HTML을 색인하므로 검색은 `npm run build` 이후 미리보기 서버에서 확인합니다. 서브 경로가 설정돼 있으면 주소에 `base`를 붙입니다.

`npm run build`는 Astro 정적 파일을 생성하고 Pagefind 인덱스를 만든 뒤 내부 링크, 앵커, 리소스 경로와 필수 파일을 검사합니다.

## Markdown과 MDX 작성

| 만들 항목 | 경로 | 템플릿 |
| --- | --- | --- |
| 프로젝트 | `src/content/projects/<slug>.md` | `templates/project.md` |
| 기술 글 | `src/content/blog/<slug>.md` | `templates/blog.md` |
| 개발 일지 | `src/content/devlog/<date>.md` | `templates/devlog.md` |
| 위키 | `src/content/wiki/<topic>/<slug>.md` | `templates/wiki.md` |
| 리소스 | `src/content/resources/<slug>.md` | `templates/resource.md` |

1. 템플릿을 대상 폴더로 복사하고 파일명과 frontmatter를 수정합니다. 파일명은 영문 소문자와 하이픈을 권장합니다.
2. `date`와 `updatedDate`는 `YYYY-MM-DD` 형식을 사용합니다. 카테고리와 태그 표기는 기존 문서와 맞춥니다.
3. `##`부터 `####`까지의 제목은 목차에 자동으로 반영됩니다. 게시 준비가 끝나면 `draft: false`로 변경합니다.
4. 문서 사이에는 상대 URL을 쓰거나 MDX에서 `src/lib/content.ts`의 `url`을 import합니다. 서브 경로 배포를 위해 `/wiki/...`처럼 루트에 고정되는 링크는 피합니다.
5. `mermaid` 코드 펜스를 사용하면 해당 페이지가 브라우저에서 다이어그램을 렌더링합니다. 일반 코드 펜스는 Shiki로 하이라이팅합니다.

초안은 페이지, 목록, 검색 인덱스에서 제외됩니다. 공개 저장소의 Git 이력에는 초안 원문이 포함될 수 있으므로 공개하면 안 되는 기록은 저장소에 넣지 않습니다.

### 이미지와 동영상

프로젝트는 `public/images/`에 화면 및 GIF, `public/videos/`에 브라우저에서 재생 가능한 MP4/WebM을 둔 뒤 frontmatter의 `image`, `imageAlt`, `video`를 설정합니다. 팀의 공개 승인을 받은 파일만 추가합니다. 파일 경로는 `images/example.webp`처럼 작성합니다.

본문에는 상대 Markdown 이미지 URL이나 MDX의 `Media.astro`를 사용할 수 있습니다. 예시는 `src/content/blog/` 기준입니다.

```mdx
import Media from "../../components/Media.astro";

<Media src="images/example.webp" alt="공격 판정 디버그 화면" />
<Media kind="video" src="videos/example.mp4" alt="몬스터 근접 공격 시연" />
```

## 프로필 정보

`src/consts.ts`의 `PROFILE`에서 본인 GitHub URL, 연락 이메일, 이력서 URL 및 소개를 수정합니다. 로컬 PDF를 사용하는 경우 `public/documents/`에 공개용 PDF를 넣고 `resume`에 상대 경로를 설정합니다.

## GitHub Pages 배포

1. 공개할 자료를 점검하고 대상 GitHub 계정과 저장소를 확인합니다.
2. `pages.config.json`의 `site`에 `https://ACCOUNT.github.io`를 입력합니다. 프로젝트 저장소의 `base`는 `/REPOSITORY`, 계정 홈페이지 저장소의 `base`는 `/`입니다.
3. 사이트를 공개할 준비가 끝나면 GitHub의 **Settings → Pages → Source → GitHub Actions**를 선택합니다.
4. 승인된 저장소의 `main`으로 올리면 `.github/workflows/deploy.yml`이 URL 설정과 타입·빌드·내부 경로를 확인하고 결과물을 배포합니다. 실패 로그는 **Actions → Deploy to GitHub Pages**에서 볼 수 있습니다.

공식 가이드 [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Pagefind](https://pagefind.app/docs/)
