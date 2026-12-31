# 글 목록 · 주소 — ARCHITECTURE

> BF: refactor «single-entry»(T-011061) · 계획서 `SINGLE_ENTRY_PLAN.md` · 기준 `main-cicd`@392c173 · 층 = lib(`docs/constitution/RULES.md` §1-1 에서 잘라 옴)

## 지금

```mermaid
flowchart LR
  llms["pages · llms.txt · llms-full.txt · 원문 .md"] --> lib["lib/posts.ts getPosts"]
  llms -. 초안을 다시 거름 .-> llms
  llms --> llib["lib/llms.ts — 전체 주소를 손으로 조립"]
  rss["pages · rss.xml.js — 경로를 손으로 조립"] --> lib
  llib --> lib
  cfg["astro.config.mjs — frontmatter 를 따로 읽음"]
```

## 바꾼 뒤

```mermaid
flowchart LR
  llms["pages · llms.txt · llms-full.txt · 원문 .md"] -- "drafts: false" --> lib["lib/posts.ts getPosts · postUrl · postMdUrl"]
  llms --> llib["lib/llms.ts — 앞에 사이트 주소만 붙임"]
  rss["pages · rss.xml.js"] --> lib
  llib --> lib
  cfg["astro.config.mjs — 따로 둠(까닭은 결정 3)"]
```

## 결정

| # | 결정 | 출처 |
| --- | --- | --- |
| 1 | 초안을 빼는 일은 `getPosts` 한 입구가 한다. 쓰는 쪽은 `drafts` 값만 넘긴다. 안 넘기면 지금처럼 개발 서버에서만 초안을 준다 | 헌법 RULES §9-7(«다른 점을 값으로 넘긴다») · 값의 이름은 에이전트 선택 |
| 2 | 글 주소는 `postUrl` · `postMdUrl` 이 경로로 주고, 전체 주소가 필요한 `llms.ts` 는 앞에 `SITE.url` 만 붙인다 | 헌법 R-BLOG-BASE-URL · `SINGLE_ENTRY.md` 표 |
| 3 | `astro.config.mjs` 의 초안 거르기는 따로 둔다. 빌드 설정은 콘텐츠 모음(`astro:content`)이 생기기 전에 읽혀 `getPosts` 를 부를 수 없다 | 티켓 T-011061 «까닭을 적을 후보» |
| 4 | 화면 페이지 · 컴포넌트는 고치지 않는다(이미 담당을 부른다). 페이지 가운데는 AI 용 셋과 `rss.xml.js` 만 고친다 | 조사 |
