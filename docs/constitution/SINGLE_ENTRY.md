# 단일 진입점 표 — blog

> 원칙은 `RULES.md` §9-7(`rules.single-entry` · canon C339)이 갖고, 이 문서는 표만 갖는다. 행을 더하거나 고치는 때: 비슷한 것을 새로 찾은 변경 · 담당에 닿은 일을 닫을 때.
> 수의 기준 ref = `main-cicd`@81dd8a9(2027-01-01). 명령은 저장소 뿌리에서 돌린다. 못 센 것은 «안 잼» 으로 적는다.

| 하는 일 | 담당과 입구 | 설계 자리 | 쓰는 쪽이 넘기는 값 | 재는 가드 · 세는 명령 | 어긋난 자리 | 남은 것을 받을 티켓 |
| --- | --- | --- | --- | --- | --- | --- |
| 글 목록 읽기 | `src/lib/posts.ts` `getPosts` · `filterPosts` | `RULES.md` §1-2 «lib» 행 | 분류 · 플랫폼 | `git grep -nE "getCollection\('blog'" -- src ':!src/content' ':!src/lib/posts.ts'` | 0 | — |
| 공개된 글만 고르기(초안 빼기) | `src/lib/posts.ts` `getPosts` — 개발 서버에서는 초안도 준다 | 같은 행 | `drafts`(기본값 = 개발 서버면 참 · 빌드가 내는 `llms` · 원문 쪽은 거짓을 넘긴다) | `git grep -nE '\.draft([^a-z-]\|$)\|\^draft:' -- src astro.config.mjs scripts ':!src/content' ':!*.md' ':!*.test.mjs' ':!src/lib/posts.ts' ':!src/components/PostList.astro' ':!src/components/PostTitles.astro' ':!scripts/check-seo.mjs' ':!scripts/new-post.mjs' ':!scripts/guards/review-rounds.mjs' ':!scripts/guards/test-guards.sh'`(표 안이라 `\|` 로 적음 · 돌릴 때는 `\|` 를 `|` 로) | 0 — 빌드 설정은 초안을 스스로 고르지 않고 빌드가 만든 페이지 목록에서 읽는다(T-013820) · 고치기 전 `3eb11f1` 에서는 1 | — |
| 글 · 메뉴 · 태그 주소 만들기 | `src/lib/posts.ts` `postUrl` · `postMdUrl` · `categoryUrl` · `tagUrl` | R-BLOG-BASE-URL | 글 · 분류 · 태그 | `git grep -nE '(posts\|tags)/\$\{' -- src scripts ':!src/content' ':!*.md' ':!*.test.mjs' ':!src/lib/posts.ts' ':!scripts/check-seo.mjs' ':!scripts/new-post.mjs' ':!scripts/import-doc.mjs' ':!scripts/indexnow/submit.mjs' ':!scripts/guards/test-guards.sh'`(위와 같이 읽음) | 0 | — |
| 분류 · 플랫폼 목록 | `site.config.mjs` `CATEGORIES` · `PLATFORMS` | R-BLOG-TAXONOMY | 분류 id | 스키마 enum(빌드) — 글의 값만 잰다. 코드에 손으로 적은 이름은 `grep -nE "ax.architecture" scripts/check-posts.mjs` | 0 — `check-posts.mjs` 도 `site.config.mjs` 에서 읽는다 | — |
| 색 · 글꼴 · 간격 | `src/styles/tokens.css` | R-BLOG-TOKENS · `docs/design-tokens.md` | 토큰 이름 | `node scripts/check-tokens.mjs`(빌드 안) | 0 — 가드 범위 밖(`public/` · 그림 SVG 색)은 안 잼(주인과 날짜는 `RULES.md` §5 `check-tokens` 행) | — |
| 용어의 대표 이름 | `src/data/glossary.json` | R-BLOG-WORDING | 용어 | `npm run check:wording`(글 레인 게이트) | 안 잼 — 글마다 `--strict` 로 재고 전체 수는 세지 않았다(주인 상설 헌법 개정 레인 · 다시 보는 날 2027-01-31) | — |
| 사이트 핵심 키워드 | `site.config.mjs` `SITE_KEYWORDS` | R-BLOG-SEO | 없음 | `git grep -nE "name: '(하네스\|AI 에이전트\|자동화)'" -- src scripts ':!src/content'`(위와 같이 읽음) | 0 | — |
| 글 그림 만들기 | `scripts/make-charts.mjs` 의 그 글 구간 | WORKFLOW 칸 16 «그림» | 글 숫자 | 추적 SVG 의 파일 이름이 생성기에 있는지 셈 — `for f in $(git ls-files 'src/content/blog/**/*.svg'); do grep -q -- "$(basename $f .svg)" scripts/make-charts.mjs \|\| echo $f; done`(위와 같이 읽음) | 0(그림 43) | — |
| 노출 시험표 읽기 | `scripts/check-seo.mjs` `readExposure` | `scripts/check-seo/SDD.md` D1 | 없음 | `git grep -n 'search\.md' -- scripts src astro.config.mjs ':!*.md' ':!scripts/check-seo.mjs' ':!scripts/guards/test-guards.sh'`(뺀 둘 = 담당과 그 시험 표본) | 0(`main-cicd`@145c31d) | — |

- **따로 두는 것**: 고정 페이지 주소(`posts/` · `tags/` · `about/` · `rss.xml` 등)는 쓰는 자리마다 `BASE_URL` 에 붙여 쓴다. 까닭: 함께 바뀌는 것은 앞머리 하나이고 그것은 `BASE_URL` 이 이미 쥔다(R-BLOG-BASE-URL 가드).
- **따로 두는 것**: `scripts/indexnow/submit.mjs` 는 글 주소를 스스로 짠다(위 표의 세는 명령에서 뺀다). 까닭: 배포 워크플로에서 도는 스크립트라 Astro 안의 `postUrl` 을 부를 수 없다. 대신 계획 단계에서 새 빌드에 있는 글의 주소를 그 글 페이지의 canonical 과 견주고, 다르면 실패한다. 자동으로 찾은 지운 글은 공개된 `llms.txt` 의 주소를 쓴다. 사람이 `resend` 로 고른 지운 글은 견줄 페이지가 없어 짠 주소를 그대로 보낸다.
- **세는 명령에서 뺀 파일과 까닭**(뺀 파일 안에 새로 생긴 것은 명령이 못 잡는다 — 그 파일을 고칠 때 리뷰에서 본다):
  - 초안 행: `PostList.astro` · `PostTitles.astro` 는 초안 표시만 한다. `check-seo.mjs` 는 담당의 결과를 원본과 견주는 검사라 담당을 거치면 담당의 잘못을 못 본다. `review-rounds.mjs` 는 커밋 사이에 초안이 발행으로 바뀌었는지를 본다. `new-post.mjs` 는 초안을 만든다. 명령은 `.draft` 와 줄 머리 `draft:` 만 잡는다. 값을 풀어 받아 `draft` 로만 쓰는 꼴은 못 잡는다 — 지금 그런 곳은 `src/layouts/BlogPost.astro` 하나이고 초안 표시만 한다.
  - 주소 행: `check-seo.mjs` 는 빌드 결과의 주소를 견준다. `new-post.mjs` · `import-doc.mjs` 는 사람에게 보이는 안내 글이다. `submit.mjs` 는 위 «따로 두는 것» 이다. `astro.config.mjs` 는 범위에 넣지 않았다 — 빌드가 만든 페이지 목록에서 찾는 이름이라 링크가 아니다.
  - 두 행 모두: `*.md` · `*.test.mjs` · `test-guards.sh` 는 설명과 시험 표본이다.
