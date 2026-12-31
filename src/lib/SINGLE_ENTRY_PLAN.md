type: refactor

# 글 목록 · 주소를 담당 하나로 — 계획서

> 티켓 T-011061 · 가지 `refactor/single-entry` · 출발 `main-cicd`@392c173 · 다룰 이슈: 없음(이 폴더에 `ISSUES.md` 가 없다)
> 끝 술어: 동작이 그대로입니다.

## 조사

- 닿는 기능의 정의서: 없음 → 이 BF 가 `docs/domain/posts.md` 를 쓴다.
- 어긋난 자리(392c173 에서 `SINGLE_ENTRY.md` 의 명령으로 다시 셈): 초안 거르기 4 · 글 주소 3.
  - 초안: `src/pages/llms.txt.ts:6` · `src/pages/llms-full.txt.ts:6` · `src/pages/posts/[slug].md.ts:7` · `astro.config.mjs:23`
  - 주소: `src/lib/llms.ts:7` · `:8` · `src/pages/rss.xml.js:16`
- 빌드에서는 `getPosts` 가 이미 초안을 뺀다(`src/lib/posts.ts:16`). 세 페이지의 거르기는 개발 서버에서만 일한다. 그래서 그냥 지우면 개발 서버의 동작이 바뀐다.
- `BaseHead.astro:29` 는 지금 페이지 주소에서 원문 주소를 만든다. 글 id 로 조립하지 않고 표의 세는 명령에도 걸리지 않아 이번 범위 밖이다.
- `llms.ts` 의 주소 함수를 부르는 곳은 그 파일 안뿐이다.

## 슬라이스

| # | 할 일 | 파일 | 끝 술어 |
| --- | --- | --- | --- |
| 1 | `getPosts` 가 `drafts` 값을 받고 세 페이지가 그 값을 넘긴다. `astro.config.mjs` 에 따로 두는 까닭을 적는다 | `src/lib/posts.ts` · 세 페이지 · `astro.config.mjs` | 초안 세는 명령 = `astro.config.mjs` 한 줄(까닭 있음) |
| 2 | `postMdUrl` 을 `posts.ts` 로 옮기고 `llms.ts` · rss 가 담당의 주소를 쓴다 | `src/lib/posts.ts` · `src/lib/llms.ts` · `src/pages/rss.xml.js` | 주소 세는 명령 = 0 |
| 3 | 고치기 전후 산출물을 견준다 | — | `llms.txt` · `llms-full.txt` · rss · 사이트맵 둘 · 원문 `.md` 전부 차이 0(S1 · S4 · S5) |
| 4 | 임시 초안 하나를 두고 개발 서버(로컬 CI 입구 `localci with` · 포트 3310)에서 고치기 전과 후를 잰다. 초안은 커밋하지 않고 지운다 | — | S2 · S3 이 전후 모두 참 |

## 감사

독립 감사 R1(단계 1b ~ 5b 를 한 번에 · 두 계획서 함께): 막음 0 · 고침 9 · 사소 7 → 모두 반영했다. 정의서가 가리키는 코드 자리 가운데 실행 뒤에 생기는 것은 착지 전에 다시 대조한다.

## 진행

- [x] 0 ~ 5 조사 · 설계 · 계획
- [x] 6 실행 전 관문 — 감독 답 T-013666(진행)
- [x] 7 슬라이스 1 · 2 — f87f8d1
- [x] 8 슬라이스 3 · 4 — 아래 잰 값. 통합선 착지 sha 는 티켓 T-011061 에 적는다

## 잰 값(2026-12-31 · 고치기 전 392c173 ↔ 고친 뒤 f87f8d1)

| 잰 것 | 결과 |
| --- | --- |
| 초안 세는 명령 | 4 → 1(`astro.config.mjs` — 까닭을 주석과 `ARCHITECTURE.md` 결정 3 에 적음) |
| 주소 세는 명령 | 3 → 0 |
| 빌드 산출물 | `llms.txt` · `llms-full.txt` · `rss.xml` · `sitemap-index.xml` · `sitemap-0.xml` 바이트까지 같음 · 원문 `.md` 25/25 같음 |
| 개발 서버(임시 초안) | 주소 여덟의 상태와 초안이 보이는 자리, 네 파일의 해시가 같음 |
| 로컬 CI 게이트 | `localci gate` rc 0 |
