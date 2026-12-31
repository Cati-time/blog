# 글 목록 · 주소 — 도메인 정의서

> canon C328 · 남는 정본. 처음 쓴 BF = T-011061 · 더한 BF = T-013740(원문의 글 사이 링크) · T-013820(사이트맵).

1. **주인인 것**: 공개할 글을 고르고 차례를 매기는 일 · 글 · 메뉴 · 태그의 주소를 만드는 일.
2. **용어**
   - 초안 = frontmatter `draft: true` 인 글. 개발 서버 화면에는 보이고 배포되지 않는다.
   - 경로 = `/blog/posts/<id>/` 처럼 사이트 주소를 뺀 것. 전체 주소 = 앞에 `SITE.url` 을 붙인 것.
   - 원문 주소 = 글의 마크다운 파일 주소(`….md`).
3. **업무 규칙**

| 규칙 | 코드 자리 | 시나리오(`src/lib/BDD.md`) |
| --- | --- | --- |
| 배포에는 초안이 나가지 않는다 | `src/lib/posts.ts` `getPosts` | S1 |
| 사이트맵도 같은 판단을 따른다 | `astro.config.mjs` `read-built-posts` | S16 ~ S18 |
| AI 에게 주는 목차 · 전체 본문 · 원문에는 개발 서버에서도 초안이 없다 | `getPosts({ drafts: false })` 를 부르는 세 페이지 | S2 |
| 최신 글이 위다. 날짜가 같으면 slug 역순이다 | `src/lib/posts.ts` `getPosts` | S1 |
| 글 주소는 한 곳에서 만들고 `/blog` 아래에 있다 | `src/lib/posts.ts` `postUrl` · `postMdUrl` | S4 |
| AI 에게 주는 원문에서 다른 글로 가는 링크는 그 글 페이지의 전체 주소다. 글 파일에는 `../slug/` 로 둔다 | `src/lib/llms.ts` `postMarkdown` | S6 ~ S9 |

4. **공개 면**: `src/lib/posts.ts` 의 `getPosts` · `filterPosts` · `getTagCounts` · `postUrl` · `postMdUrl` · `categoryUrl` · `tagUrl` · `getCategory` · `getPlatform` 과 메뉴 목록 되내보내기(`CATEGORIES` · `PLATFORMS` · `platformsOf`).
5. **받는 것**: 콘텐츠 모음 `blog`(`src/content.config.ts`) · 메뉴 목록과 사이트 주소(`site.config.mjs`) · `BASE_URL`.
6. **주인 아닌 것과 그 주인**: 글의 형식 검사 = `scripts/check-posts.mjs` · 메뉴 목록 = `site.config.mjs` · 사이트맵 = `astro.config.mjs`(어떤 글을 냈는지는 이 담당이 고른 결과인 «만든 페이지 목록» 에서 읽고, 분류와 날짜만 frontmatter 에서 읽는다).
7. **알려진 한계**(지금 해당 0 · 2027-01-01)
   - `alsoIn` 으로만 글이 있는 플랫폼 페이지는 사이트맵에서 빠진다.
   - `check:seo` 는 사이트맵에서 플랫폼 페이지나 글 하나의 수정일이 빠져도 초록이다. 첫 화면 · 글 목록의 수정일과 글 주소만 본다.
