# 글 목록 · 주소 — 도메인 정의서

> canon C328 · 남는 정본. 처음 쓴 BF = T-011061 · 더한 BF = T-013740(원문의 글 사이 링크).

1. **주인인 것**: 공개할 글을 고르고 차례를 매기는 일 · 글 · 메뉴 · 태그의 주소를 만드는 일.
2. **용어**
   - 초안 = frontmatter `draft: true` 인 글. 개발 서버 화면에는 보이고 배포되지 않는다.
   - 경로 = `/blog/posts/<id>/` 처럼 사이트 주소를 뺀 것. 전체 주소 = 앞에 `SITE.url` 을 붙인 것.
   - 원문 주소 = 글의 마크다운 파일 주소(`….md`).
3. **업무 규칙**

| 규칙 | 코드 자리 | 시나리오(`src/lib/BDD.md`) |
| --- | --- | --- |
| 배포에는 초안이 나가지 않는다 | `src/lib/posts.ts` `getPosts` | S1 |
| AI 에게 주는 목차 · 전체 본문 · 원문에는 개발 서버에서도 초안이 없다 | `getPosts({ drafts: false })` 를 부르는 세 페이지 | S2 |
| 최신 글이 위다. 날짜가 같으면 slug 역순이다 | `src/lib/posts.ts` `getPosts` | S1 |
| 글 주소는 한 곳에서 만들고 `/blog` 아래에 있다 | `src/lib/posts.ts` `postUrl` · `postMdUrl` | S4 |
| AI 에게 주는 원문에서 다른 글로 가는 링크는 그 글 페이지의 전체 주소다. 글 파일에는 `../slug/` 로 둔다 | `src/lib/llms.ts` `postMarkdown` | S6 ~ S9 |

4. **공개 면**: `src/lib/posts.ts` 의 `getPosts` · `filterPosts` · `getTagCounts` · `postUrl` · `postMdUrl` · `categoryUrl` · `tagUrl` · `getCategory` · `getPlatform` 과 메뉴 목록 되내보내기(`CATEGORIES` · `PLATFORMS` · `platformsOf`).
5. **받는 것**: 콘텐츠 모음 `blog`(`src/content.config.ts`) · 메뉴 목록과 사이트 주소(`site.config.mjs`) · `BASE_URL`.
6. **주인 아닌 것과 그 주인**: 글의 형식 검사 = `scripts/check-posts.mjs` · 메뉴 목록 = `site.config.mjs` · 사이트맵 = `astro.config.mjs`(빌드 설정이라 이 담당을 부르지 못하고 frontmatter 를 따로 읽는다).
