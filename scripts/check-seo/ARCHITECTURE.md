# 초안 점검의 시험표 줄 — ARCHITECTURE

> BF: develop «check-seo-exposure-row»(T-014289) · 계획서 `CHECK_SEO_PLAN.md` · 기준 `main-cicd`@f0c1217 · 층 = 도구(`docs/constitution/RULES.md` §1-1 개관 그래프의 `enforce` 에서 잘라 옴)

## 지금

```mermaid
flowchart LR
  post["src/content/blog/<slug>/index.md"] --> tool["scripts/check-seo.mjs — 초안 점검"]
  table["docs/domain/search.md 시험표"] -. "사람이 눈으로 봄" .-> lane["글 레인"]
  lane --> tool
  ci["scripts/localci.sh — 바뀐 글마다 --strict"] --> tool
```

## 바꾼 뒤

```mermaid
flowchart LR
  post["src/content/blog/<slug>/index.md"] --> tool["scripts/check-seo.mjs — 초안 점검"]
  table["docs/domain/search.md 시험표"] --> tool
  lane["글 레인"] --> tool
  ci["scripts/localci.sh — 바뀐 글마다 --strict"] --> tool
```

## 결정

| # | 결정 | 출처 |
| --- | --- | --- |
| 1 | 초안 점검(슬러그를 준 때)에서만 본다. 빌드 뒤 전체 점검은 그대로다 | 티켓 T-014289 «글 하나에 돌릴 때» |
| 2 | 시험표는 읽기만 한다. 줄을 대신 넣지 않는다 — 질문은 글 쓰는 쪽이 정한다 | 티켓 «한 줄로 알리고 실패한다» · WORKFLOW 칸 2-1 단계 6 |
| 3 | 새 파일이나 새 명령을 만들지 않고 `scripts/check-seo.mjs` 안에 둔다. `scripts/localci.sh` 도 안 바뀐다 — 이미 바뀐 글마다 이 명령을 부른다 | 에이전트 선택(부르는 자리가 늘지 않음) |
| 4 | 산출물 자리는 `scripts/check-seo/` 다 | 헌법 WORKFLOW 칸 3 |

## 단일 진입점

시험표를 읽는 코드는 지금 없다(`git grep -n 'search\.md' -- scripts src ':!*.md'` → 0). 이 BF 가 첫 입구다. 표에 행을 더하는 일은 헌법 문서라 덧으로 청한다.
