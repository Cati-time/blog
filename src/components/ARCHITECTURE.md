# 첫 화면의 글 목록 — ARCHITECTURE

> develop · T-013797. 기준 `main-cicd`@cd2372e

## 지금

- 첫 화면(`src/pages/index.astro`)은 `getPosts()` 의 앞 5편만 `PostList` 로 싣는다(`index.astro:9-10` · `site.config.mjs:20`).
- 나머지 글은 `/blog/posts/` 나 분류 · 태그 페이지를 한 번 더 열어야 링크가 나온다.
- 2026-12-31 에 AI 검색이 아는 우리 주소는 맨 위 주소 하나였고, 그 내용은 10월의 첫 화면이었다(`docs/domain/search.md`).

```mermaid
flowchart LR
  P["src/lib/posts.ts getPosts"] --> H["src/pages/index.astro"]
  H -- "앞 5편만" --> L["PostList.astro"]
  H -- "글 목록 링크 하나" --> A["src/pages/posts/index.astro · 나머지 글"]
```

## 바꾼 뒤

```mermaid
flowchart LR
  P["src/lib/posts.ts getPosts"] --> H["src/pages/index.astro"]
  H -- "앞 5편" --> L["PostList.astro"]
  H -- "나머지 모두" --> T["PostTitles.astro (새 파일)"]
  T --> U["posts.ts postUrl"]
  T --> F["FormattedDate.astro"]
  M["astro.config.mjs 사이트맵"] -- "첫 화면 · 글 목록의 수정일" --> S["sitemap-0.xml"]
  C["scripts/check-seo.mjs"] -- "첫 화면의 글 링크를 셈" --> H
```

## 결정

| # | 결정 | 까닭 | 출처 |
| --- | --- | --- | --- |
| 1 | 첫 화면에서 공개한 글 모두로 바로 가는 링크를 둔다 | 구글은 이미 아는 페이지의 링크로 새 주소를 찾고, 중요한 페이지마다 사이트 안의 링크를 걸라고 한다(`docs/domain/search.md` 근거) | 티켓 T-013797 의 후보 |
| 2 | 최근 글 5편은 그대로 두고 아래에 «지난 글» 을 제목과 날짜만으로 싣는다 | 첫 화면의 모양을 지키고 같은 글을 두 번 싣지 않는다 | 에이전트 선택 |
| 3 | 접거나 숨기지 않는다 | 사람과 검색엔진이 같은 것을 본다 | 에이전트 선택 |
| 4 | 새 컴포넌트를 두고 `PostList` 에 갈래를 더하지 않는다 | `PostList` 는 설명 · 분류 · 태그까지 싣는 카드라 꼴이 다르다 | 에이전트 선택 |
| 5 | 주소는 `postUrl` 로 만든다 | 글 주소의 담당이 정해져 있다(`docs/domain/posts.md`) | 헌법(단일 진입점) |
| 6 | 사이트맵의 첫 화면과 `/posts/` 에 수정일을 적는다. 값은 공개한 글의 가장 늦은 날짜다 | 구글은 정확한 `lastmod` 를 다시 읽을 차례를 정하는 데 쓰고, 첫 화면은 확실할 때만 적으라고 한다([안내](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping)). 두 페이지의 내용은 글 목록이라 글 날짜를 바뀐 날로 본다. 배치만 바꾼 날은 드러나지 않는다 | 에이전트 선택 |
| 7 | 첫 화면의 글 링크가 공개한 글과 같은지 `check:seo` 가 본다 | 지금 검사는 첫 화면의 머리만 봐서 링크가 빠져도 초록이다. 예외 찾기 두 서브가 따로 짚었다 | 에이전트 선택 |
| 8 | 글 수의 상한을 두지 않는다 | 지금 25편이고 `/posts/` 도 쪽을 나누지 않는다. 100편이 되면 다시 본다 | 에이전트 선택 |
