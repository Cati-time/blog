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

## 원문의 글 사이 링크 — fix(T-013740 · 계획서 `RAW_LINKS_PLAN.md`)

층은 그대로다. `lib/llms.ts` 가 이미 부르는 `lib/posts.ts` 의 `postUrl` 을 본문 링크에도 쓴다.

```mermaid
flowchart LR
  md["글 파일 — ../slug/"] --> body["lib/llms.ts postMarkdown"]
  url["lib/posts.ts postUrl"] --> body
  body -- "지금: ../slug/ 그대로 · 바꾼 뒤: 전체 주소" --> out["원문 .md · llms-full.txt"]
  md -- "안 바꿈" --> html["글 페이지"]
  code["lib/markdown-code.mjs blankCode — 코드 안 글자를 빈칸으로"] --> body
  code --> chk["scripts/check-seo.mjs — 나간 원문의 링크 검사"]
  out --> chk
```

| # | 결정 | 출처 |
| --- | --- | --- |
| 5 | 링크는 내보낼 때만 바꾼다. 글 파일은 규칙대로 `../slug/` 로 둔다 | 티켓 T-013740 · R-BLOG-BASE-URL |
| 6 | 바뀐 링크는 원문 `.md` 가 아니라 글 페이지를 가리킨다. 원문 머리의 «주소» 줄과 같은 꼴이라 `llms-full.txt` 안에서도 짝이 맞는다 | 티켓이 200 으로 든 주소가 글 페이지다 · 에이전트 선택 |
| 7 | `postUrl` 은 `id` 만 있으면 부를 수 있게 받는 꼴을 넓힌다(`Pick<Post, 'id'>`). 목록을 새로 넘기거나 꼴을 속이지 않는다 | 에이전트 선택 |
| 8 | 바꾸는 쪽은 대상 글이 있는지 보지 않는다. 있는지는 나간 원문을 보는 검사(결정 9)가 본다. 지금 있는 원문 쪽 검사(`check-seo.mjs:63-68`)는 `../slug/` 한 꼴만 막는다 | 감사 지적 2 · 감독 덧(2026-12-31) |
| 9 | 재발은 `check:seo` 의 빌드 결과 점검에 항목 하나를 더해 막는다. 새 도구를 만들지 않는다. 이 항목만 도는 `--raw-links <dist>` 를 두어 짝 시험이 부른다 | 감독 덧(2026-12-31) · 뒤 문장은 에이전트 선택 |
| 10 | «코드 안인가» 를 가르는 일은 바꾸는 쪽과 검사하는 쪽이 `blankCode` 하나를 쓴다. 글 검사 · 용어 검사 · 가져오기에 이미 있는 비슷한 코드는 이번에 옮기지 않는다(계획서 곁 발견) | canon C339 |
