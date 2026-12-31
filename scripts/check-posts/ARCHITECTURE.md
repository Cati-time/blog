# 글 검사 — ARCHITECTURE

> BF: refactor «single-entry»(T-011061) · 계획서 `CHECK_POSTS_PLAN.md` · 기준 `main-cicd`@392c173 · 층 = 도구(`docs/constitution/RULES.md` §1-1 에서 잘라 옴)

## 지금

```mermaid
flowchart LR
  posts["src/content/blog"] --> tool["scripts/check-posts.mjs — 대분류 이름을 손으로 적음"]
  build["npm run check · build · localci_guards"] --> tool
```

## 바꾼 뒤

```mermaid
flowchart LR
  posts["src/content/blog"] --> tool["scripts/check-posts.mjs"]
  cfg["site.config.mjs CATEGORIES"] --> tool
  build["npm run check · build · localci_guards"] --> tool
```

## 결정

| # | 결정 | 출처 |
| --- | --- | --- |
| 1 | W7 의 대분류 이름을 `CATEGORIES` 에서 읽는다 | 헌법 R-BLOG-TAXONOMY · `SINGLE_ENTRY.md` 표 |
| 2 | `href="…"` 쪽 검사는 지금처럼 글 · 태그만 본다. 넓히면 경고가 늘어 refactor 가 아니다 | 에이전트 선택(동작 그대로) |
| 3 | 도구 파일은 옮기지 않는다 | 헌법 WORKFLOW 칸 3 |
