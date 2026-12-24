# 단일 진입점 표 — blog

> 원칙은 `RULES.md` §9-7(`rules.single-entry` · canon C339)이 갖고, 이 문서는 표만 갖는다. 행을 더하거나 고치는 때: 비슷한 것을 새로 찾은 변경 · 담당에 닿은 일을 닫을 때.
> 수의 기준 ref = `main-cicd`@4304822(2026-12-25). 명령은 저장소 뿌리에서 돌린다. 못 센 것은 «안 잼» 으로 적는다.

| 하는 일 | 담당과 입구 | 설계 자리 | 쓰는 쪽이 넘기는 값 | 재는 가드 · 세는 명령 | 어긋난 자리 | 남은 것을 받을 티켓 |
| --- | --- | --- | --- | --- | --- | --- |
| 글 목록 읽기 | `src/lib/posts.ts` `getPosts` · `filterPosts` | `RULES.md` §1-2 «lib» 행 | 분류 · 플랫폼 | `git grep -nE "getCollection\('blog'" -- src ':!src/content' ':!src/lib/posts.ts'` | 0 | — |
| 공개된 글만 고르기(초안 빼기) | `src/lib/posts.ts` `getPosts` — 개발 서버에서는 초안도 준다 | 같은 행 | 없음 | `git grep -nE "data\.draft\)\|meta\.draft" -- src astro.config.mjs ':!src/content' ':!src/lib/posts.ts'`(표 안이라 `\|` 로 적음 · 돌릴 때는 `\|` 를 `|` 로) | 4 — `llms.txt.ts` · `llms-full.txt.ts` · `[slug].md.ts` 가 초안을 다시 거르고, `astro.config.mjs` 는 frontmatter 를 따로 읽어 거른다 | 감독이 연다(T-011010 덧으로 청함) |
| 글 · 메뉴 · 태그 주소 만들기 | `src/lib/posts.ts` `postUrl` · `categoryUrl` · `tagUrl` | R-BLOG-BASE-URL | 글 · 분류 · 태그 | `git grep -nE '(posts\|tags)/\$\{' -- src ':!src/content' ':!src/lib/posts.ts'`(위와 같이 읽음) | 3 — `src/lib/llms.ts` 둘(사이트 전체 주소) · `rss.xml.js` 하나 | 감독이 연다(T-011010 덧으로 청함) |
| 분류 · 플랫폼 목록 | `site.config.mjs` `CATEGORIES` · `PLATFORMS` | R-BLOG-TAXONOMY | 분류 id | 스키마 enum(빌드) — 글의 값만 잰다. 코드에 손으로 적은 이름은 `grep -nE "ax.architecture" scripts/check-posts.mjs` | 1 — `scripts/check-posts.mjs`(`RULES.md` §5 간극) | 감독이 연다(T-011010 덧으로 청함) |
| 색 · 글꼴 · 간격 | `src/styles/tokens.css` | R-BLOG-TOKENS · `docs/design-tokens.md` | 토큰 이름 | `node scripts/check-tokens.mjs`(빌드 안) | 0 — 가드 범위 밖(`public/` · 그림 SVG 색)은 안 잼 | — |
| 용어의 대표 이름 | `src/data/glossary.json` | R-BLOG-WORDING | 용어 | `npm run check:wording`(글 레인 게이트) | 안 잼 — 글마다 `--strict` 로 재고 전체 수는 세지 않았다 | — |
| 사이트 핵심 키워드 | `site.config.mjs` `SITE_KEYWORDS` | R-BLOG-SEO | 없음 | `git grep -nE "name: '(하네스\|AI 에이전트\|자동화)'" -- src scripts ':!src/content'`(위와 같이 읽음) | 0 | — |
| 글 그림 만들기 | `scripts/make-charts.mjs` 의 그 글 구간 | WORKFLOW 칸 16 «그림» | 글 숫자 | 추적 SVG 의 파일 이름이 생성기에 있는지 셈 — `for f in $(git ls-files 'src/content/blog/**/*.svg'); do grep -q -- "$(basename $f .svg)" scripts/make-charts.mjs \|\| echo $f; done`(위와 같이 읽음) | 0(그림 42) | — |

- **따로 두는 것**: 고정 페이지 주소(`posts/` · `tags/` · `about/` · `rss.xml` 등)는 쓰는 자리마다 `BASE_URL` 에 붙여 쓴다. 까닭: 함께 바뀌는 것은 앞머리 하나이고 그것은 `BASE_URL` 이 이미 쥔다(R-BLOG-BASE-URL 가드).
