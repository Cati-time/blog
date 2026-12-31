# 첫 화면의 글 목록 — SDD

> develop · T-013797 · 바깥이 부르는 면이 없어 `API.md` 는 해당 없음

| # | 설계 | 자리 |
| --- | --- | --- |
| D1 | `const older = posts.slice(SITE.recentPostsCount)`. 최근 글과 같은 값으로 잘라 빠지거나 겹치는 글이 없다. 그 값의 주석에 «나머지는 지난 글» 을 더한다 | `src/pages/index.astro` · `site.config.mjs` |
| D2 | `older.length > 0` 일 때만 «지난 글» 구역(`section` · `.section-head` 의 `h2`)을 최근 글과 간격을 두고 만든다. «전체 글 보기» 도 같은 조건을 쓴다 | `src/pages/index.astro` |
| D3 | `PostTitles.astro` 는 `posts` 를 받아 `<ul>` 에 제목 링크(`postUrl`)와 날짜(`FormattedDate`)를 싣는다. 항목에 소제목을 달지 않는다. 초안 표시는 `PostList` 와 같은 낱말이고 스타일은 이 파일에 둔다 | `src/components/PostTitles.astro` |
| D4 | 스타일은 토큰만 쓴다. 링크가 줄의 위아래 여백까지 차지하고, 제목은 `min-width: 0` 과 `overflow-wrap: anywhere` 로 넘치지 않는다. 좁은 화면에서는 날짜를 제목 아래로 내린다 | 〃 |
| D5 | 사이트맵 수정일 표에 첫 화면(`/`)과 `/posts/` 를 더한다. 값은 공개한 글마다 고른 날짜(수정일, 없으면 발행일)의 최댓값이다. 시각으로 견주고 못 읽는 날짜는 뺀다. 하나도 없으면 적지 않는다(못 읽는 날짜로 만들면 플러그인이 사이트맵을 통째로 안 쓴다). 두 줄에 수정일이 있는지는 `check:seo` 가 본다 | `astro.config.mjs` |
| D6 | `dist/index.html` 의 글 링크를 글마다 센다. 주소 앞부분은 `SITE.base` 로 만든다. `<a>` 의 `href` 가 `<앞부분>/posts/<slug>/` 인 것만 센다(`<link>` · 글 목록 · 원문 `.md` 는 아님). 공개한 글이 1 개가 아니거나, 빌드된 글 페이지가 없는 주소로 가면 글마다 오류 하나. 공개한 글이 0 편이면 셀 것이 없으니 오류. 짝 시험은 링크 표본 다섯과 수정일 표본 셋이고 오류 문구로 가른다 | `scripts/check-seo.mjs` |

| 순서도 칸 | 설계 칸 | 코드 자리 |
| --- | --- | --- |
| A · B | D1 | `src/pages/index.astro` |
| C · E | D2 | 〃 |
| D · F | D3 · D4 | `src/components/PostTitles.astro` |
| M · N · O · Q · R | D5 | `astro.config.mjs` |
| K · L · L1 · L2 | D6 | `scripts/check-seo.mjs` |

S4(초안 제외)는 `src/lib/posts.ts` 의 `getPosts` 가 맡고 이번에 바꾸지 않는다.
