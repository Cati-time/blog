# blog 구조 헌법 — RULES

> 판: canon **0.48.0** · web-kind **0.1.0** · 이 헌법은 canon 판 0.48.0 의 인스턴스다(정본 = `CANON_VERSION` 한 줄 · C190) · 틀: harness `canon/` · 개정 수신: `AMENDMENT.md` §5.
> 개정은 `AMENDMENT.md` 절차로만. 조문 id 범위 `R-BLOG-`.

## 범위

- **규정한다**: 이 저장소의 코드(`src/` · `scripts/` · 설정)와 공개 글(`src/content/`)이 따라야 하는 것 — 어디에 두나 · 어떻게 만드나 · 무엇으로 확인하나 · 바깥과 어떻게 잇나 · 글 규칙.
- **규정하지 않는다**: 일하는 흐름(→ `WORKFLOW.md`) · 개정 절차(→ `AMENDMENT.md`) · 글쓰기 문체 안내(→ `WRITING_GUIDE.md`) · 설정 안내(→ `docs/claude-management.md`).

## 1. 현재 1 — 어디에 두나

### 1-1. 개관 그래프

```mermaid
flowchart TB
  subgraph axis_code["axis.code — 화면 코드"]
    route["route · src/pages"] --> layout["layout · src/layouts"]
    layout --> component["component · src/components"]
    route --> component
    component --> lib["lib · src/lib"]
    route --> lib
    layout --> lib
    component --> style["style · src/styles"]
  end
  subgraph axis_content["axis.content — 글 · 데이터"]
    content["content · src/content"]
    data["data · src/data"]
    config["설정 정본 · consts · content.config · site.config · astro.config"]
  end
  subgraph enforce["enforce — 검사 · 게이트"]
    scripts["도구 · scripts/check-*"]
    localci["scripts/localci.sh"]
  end
  subgraph seam_out["seam.outside — 바깥"]
    pages_gh["GitHub Pages"]
    giscus["Giscus 댓글"]
    ga["GA 분석"]
  end
  lib --> content
  layout --> content
  route --> config
  lib --> config
  scripts --> content
  scripts --> data
  scripts --> style
  localci --> scripts
  route -. 빌드 결과 .-> pages_gh
  component -. 위젯 .-> giscus
  component -. 스크립트 .-> ga
```

### 1-2. 층 · 역할 처분 (web-kind 규칙 2)

셈 명령(K7 · S13 — 역할 목록과 수를 한 번에): `git -c core.quotepath=false ls-tree -r --name-only <ref> src scripts public | awk -F/ '$1=="src" && NF>2 {print $1"/"$2; next} $1!="src" {print $1; next} {print}' | sort | uniq -c` — 줄마다 «수 · 폴더(또는 `src` 바로 아래 파일)». 나온 줄 하나하나가 아래 표의 행에 들어야 한다(처분 안 된 줄 0). 폴더 하나만 셀 때는 `git ls-tree -r --name-only <ref> <폴더> | wc -l`. 기준 ref = 이 판을 착지한 통합선 sha — 지금 `main-cicd`@0af4d7c(설치 감수 ② · `src` + `scripts` 106 파일 = src 92 · scripts 14 · 여기에 public 3). **처분 안 된 역할 0** — 새 폴더 · 뿌리 파일이 생기면 같은 변경에서 이 표에 행을 둔다.

| 층 · 역할 | 폴더 · 파일 | 수 | 책임 | 소유(이 층만) | 의존 가능 | 관찰 근거 |
| --- | --- | --- | --- | --- | --- | --- |
| route | `src/pages/` | 13 | 주소 하나 = 파일 하나 · 정적 생성 | URL 구조 · `getStaticPaths` | layout · component · lib · 설정 정본 · content | `src/pages/posts/[...slug].astro` |
| layout | `src/layouts/` | 1 | 글 한 편의 틀 | 글 머리 · 구조화 데이터 조립 | component · lib · 설정 정본 · content | `src/layouts/BlogPost.astro` |
| component | `src/components/` | 9 | 화면 조각 | 헤더 · 내비 · 글 목록 · 댓글 위젯 | lib · 설정 정본 · style · 같은 층 component | `src/components/PostList.astro` |
| lib | `src/lib/` | 3 | 글 목록 · 읽기 시간 · AI 용 출력 | 글 고르기 · llms 문서 조립 | 설정 정본 · content | `src/lib/posts.ts` |
| style | `src/styles/` | 2 | 토큰 정본 · 전역 CSS | 색 · 글꼴 · 간격 값 | — | `src/styles/tokens.css` |
| data | `src/data/` | 1 | 용어집 | 대표 이름 · 피할 말 | — | `src/data/glossary.json` |
| content | `src/content/{blog,team,projects}/` | 61 | 글 · 팀원 · 프로젝트 | 본문 · frontmatter | — | `src/content/blog/*/index.md` |
| 설정 정본 | `src/consts.ts` · `src/content.config.ts` · `site.config.mjs` · `astro.config.mjs` | 4 | 분류 · 주소 · 스키마 · 빌드 설정 | 분류 목록 · 스키마 refine · 본문 글자 보존 설정 | — | `site.config.mjs` |
| 도구 | `scripts/`(guards 포함) | 16 | 검사 · 글 생성 · 원본 대조 · 그림 · 게이트 | 검사 술어 | content · 설정 정본 · data · style | `scripts/check-tokens.mjs` |
| 정적 파일 | `public/` | 3 | 아이콘 · 이미지 | — | — | `public/` |
| 층 밖 — 헌법 · 안내 | `docs/` · `README.md` · `WRITING_GUIDE.md` · `CLAUDE.md` · `AGENTS.md`(몫은 `AMENDMENT.md` §3 의 6) · `LICENSE` | — | 규칙 · 안내 · 지침 | — | — | 까닭: 코드가 아님 |
| 층 밖 — 에이전트 절차 | `.claude/skills/` · `.claude/launch.json` | — | 스킬 · 미리보기 | — | — | 까닭: 절차 · MUST 는 헌법이 가짐 |
| 층 밖 — 빌드 · CI 설정 | `package.json` · `package-lock.json` · `tsconfig.json` · `.nvmrc` · `.gitignore` · `.github/workflows/` · `.vscode/` | — | 의존성 · 타입 · 노드 판 · CI · 배포 | — | — | 까닭: 게이트가 읽는 설정 |

### 1-3. 고칠 때는 근본 원인 (C297 · canon `RULES.md` §1-3 — 절 번호는 canon 을 따름)

- 이 저장소의 코드 · 글 · 설정 · 문서를 고칠 때는 canon `RULES.md` §1-3(1 ~ 7)을 따른다. 원인은 기록(빌드 · 가드 · 검사 출력 원문 · 재현 · 코드 줄)으로 확정하고, 같은 원인 자리를 셈 명령과 함께 전수로 찾아 고친다. 보고에는 원인 · 같은 원인 자리 표 · 고친 범위를 싣는다. 본문은 canon 이 갖고 여기 옮기지 않는다.
- **문제를 보면 다섯**(canon `RULES.md` §1-3 의 5 · 모든 세션): ① 헌법에 있나 ② 표면 문제 ③ 근본 문제(기록으로) ④ 근본을 풀면 표면도 풀리나 ⑤ 비슷한 다른 문제가 있었나 — 못 쟀으면 «안 잼» 이라 적는다. 문제가 작다고 다섯을 빼지 않고, 한두 줄에 이어 적는다. 이 저장소에서 ⑤ 를 찾는 자리는 커밋 이력 · `docs/adr/` · 감독 티켓 · 기능 이슈 리스트(WORKFLOW 칸 3)다.
- **집행**: 리뷰 — 레인 완료 보고와 fix 갈래 실행 전 보고(WORKFLOW 칸 2-2)의 «원인 · 같은 원인 자리 표 · ④ ⑤ 답» 칸을 감독이 닫기 전에 대조한다. 기계 검사는 없다. 까닭: «같은 원인» 인지는 코드 · 글의 뜻을 읽어야 판정된다(보고 칸 실재 가드는 canon 쪽 집행 대기 — 주인 도구 세션 `tool`).

## 2. 현재 2 — 어떻게 만드나

| 층 | 해야 | 하지 말 것 | 공개 표면 | 본보기 |
| --- | --- | --- | --- | --- |
| route | 링크 · 자원 경로는 `import.meta.env.BASE_URL` 기준 | 하드코딩 `href="/…"` · `src="/…"` | 주소 | `src/pages/posts/index.astro` |
| component · layout | 색 · 간격은 토큰 변수 | 색상 값 · 원시 토큰 `--p-*` · 정의 안 된 토큰 | props | `src/components/Header.astro` |
| content | §10 «새 글의 초안을 만든다» 행으로 만들고 스키마를 따른다 | 분류 값을 지어냄 · 실존 인물 정보를 지어냄 | frontmatter | `src/content/blog/<slug>/index.md` |
| 도구 | 그림 숫자는 글 숫자와 같은 데이터에서(`scripts/make-charts.mjs` 구간) | 그림에 숫자를 손으로 옮겨 적음 | 명령 | `scripts/make-charts.mjs` |

## 3. 현재 3 — 어떻게 확인하나

- 단위 시험은 없다. 대신 아래가 확인한다(무엇을 대체하나):
  - `astro check` — 타입 · 컴포넌트 props
  - `check-tokens` · `check-posts` · 콘텐츠 스키마 — 토큰 · 공개 글 안전 · 분류(빌드 안)
  - `check:seo` · `check:wording` — 검색 · AI 전달 · 용어(글 레인 게이트)
  - 브라우저 미리보기(V1) · 공개 페이지(V3) — 화면
- **진짜로 돌리는 것** = `npm run build`(정적 생성 전체 — 스키마 · 콘텐츠 검사 포함 · `localci_ci`) · **시험 이음새**(가짜를 끼우는 자리) = 없음 — 까닭: 정적 생성이라 런타임 요청 · 저장소 · 상태가 없어 갈아 끼울 경계가 없다.
- 바깥 HTTP · 저장소 · 시계 · 라우터 대체: **해당 없음** — 정적 생성이라 런타임 요청이 없다.

## 4. 현재 4 — 옆과 어떻게 잇나

- (가) 서버 계약 — **해당 없음**: 정적 사이트 · API 없음.
- (나) 오류가 화면까지 — 없는 주소는 `src/pages/404.astro` · 스키마 · 검사 오류는 빌드에서 막혀 배포되지 않는다.
- (다) 상태 경계 — 클라이언트 상태는 거의 없다 · 댓글(Giscus) · 분석(GA)은 외부 서비스가 상태를 소유한다.

## 5. 지향 · 간극

- **지향** — 다크 모드는 지원하지 않는다(출처: 사용자 결정 2026-09-29). 다크 테마 · 토글을 다시 넣지 않는다.
- **간극**(경로마다 한 행 · 맞출 때 = 그 자리를 처음 쓰거나 다시 쓰는 변경 · 소급 없음):

| 간극 | 주인 | 닫는 조건 |
| --- | --- | --- |
| `check-posts` 가 `src/content/team` · `projects` 를 읽지 않는다(R-BLOG-PUBLIC-SAFE · R-BLOG-REAL-PEOPLE) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 검사 범위에 둘을 더함 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| `tokens.css` ↔ `docs/design-tokens.md` 같은 커밋 · `WRITING_GUIDE` ↔ 글 규칙 같은 커밋(술어 없음) | 상설 헌법 개정 레인 | 가드 또는 리뷰 줄 · 확인 날짜: 사건(첫 해당 개정)이 먼저면 그때 · 늦어도 2027-01-31 |
| node 판 적힌 곳 불일치(README · engines 22.12 · `.nvmrc` · deploy 24) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 한 판으로 맞춤 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| `check-tokens` 범위 밖(`public/` · 글 본문 · 그림 SVG 색 · `.ts` 주입 스타일) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 범위를 정하거나 «범위 밖» 을 조문에 둠 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 집행 대기 — 역할 목록 ↔ 현재 1 처분 표 대조 가드(K2 · K7 · S13 · 지금은 셈 명령 + 사람 대조) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 가드가 `localci_guards` 에 들고 짝 시험 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 집행 대기 — Subflow 선언 수 = WORKFLOW 칸 16 행 수 가드(지금은 리뷰) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 가드가 `localci_guards` 에 듦 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 집행 대기 — R-BLOG-BF-SYNC 기계 검사(바뀐 코드 → 그 기능 산출물 확인 흔적 · 지금은 리뷰) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 코드 ↔ 기능 산출물 자리 표가 서고 가드가 `localci_guards` 에 듦 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 집행 대기 — 그림 글자 검수 표지 가드(`scripts/guards/review-rounds.mjs` 가 그 글의 `make-charts.mjs` 구간 · 그림 alt 바뀜에도 «그림 글자 한 회차» 또는 세 회차 표지를 요구 · WORKFLOW 칸 2-1 «검수 범위» · ADR-0010 · 지금은 `index.md` blob 만 봄 — 그동안 감독 대조) | 감독(`supervisor / blog code-main` — 가드 고칠 코드 레인을 열 때) | 그 코드 레인 착지 뒤 이 줄을 걷는다 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 집행 대기 — 게이트 대장 행 = 선언 게이트 집합 대조(§9-6 · 지금은 리뷰) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 대장 첫 행이 선 뒤 가드가 `localci_guards` 에 듦 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 일부 — `scripts/localci.sh` 에 `HEAD^1` 로 짐작하는 자리가 둘 남았다(canon C231 «짐작하지 않는다»). ㉠ `localci_guards` 는 셋째 인자가 비면 `HEAD^1` 을 쓴다. 러너는 코드 회차의 «가드 먼저» 에서 이 인자를 비워 부른다(그 자리는 통합선에 머지한 트리라 지금 값은 맞다). ㉡ `localci_ci` 는 회차 표지가 없거나 모르는 값이면 통합선 회차로 보고 `HEAD^1` 을 쓴다(표지가 `gate` 면 건네받은 기준 커밋을 쓴다 — T-013856) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 두 함수 모두 `LOCALCI_ROUND` 로 가름 — `line` 이면 `HEAD^1`, `gate` 이면 건네받은 기준 커밋, 표지가 없거나 모르는 값이면 전수(canon `SYSTEMS.md` §2 «회차 표지»). 셋째 인자가 비었다는 것만으로 멈추게 하지 않는다 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 일부 — 새 의존을 들일 때 정확한 판을 레포 설정으로 강제하지 않는다(`.npmrc` 없음 · `package.json` 의존이 `^` · canon C266 ⑵ N2 — 새로 들이는 이름만 · 소급 없음) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | `.npmrc` `save-exact=true` · 그 전엔 새 의존을 들이는 레인이 정확한 판 · lock 같은 커밋을 리뷰로 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 일부 — 가드 통과 증거를 추적본으로만 세는지 문면 · 양성 표본이 없다(canon C300 · `docs-glob.sh` · `layer.sh` · `base-url.sh` 는 `git ls-files` 를 씀) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | `test-guards.sh` 에 «추적 안 된 증거 파일로는 초록이 안 남» 짝 한 줄 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |
| 일부 — 조문 이행 표 `docs/constitution/CONFORMANCE.md` 첫 판에서 «일부 · 없다» 이고 빠진 것에 MUST 가 있는 행(canon C155 · 분모 = 이 저장소가 구현하는 판의 canon 조문이고 이 저장소의 `R-…` 조문이 아니다 · 판 올림을 막지 않는다). 행마다의 빠진 행동 · 주인 · 확인 날짜는 그 표가 갖는다 | 상설 헌법 개정 레인 | 그 행이 «있다» 나 «해당 없음» 이 됨 · 확인 날짜 2027-01-31 — 다 메우는 날이 아니라 메울 차례를 정하는 날 |
| 일부 — 레포 `AGENTS.md` 에 canon «헌법 먼저» 블록이 없다(canon C270 · 손으로 옮기지 않는다) | 상설 헌법 개정 레인 | 생성기가 서면 그것으로 싣는다 · 넘기는 것: 앞선 일(생성기 T-011218) · 늦어도 2027-01-31 |
| 집행 대기 — 도구 표의 후보를 뽑아 처분 안 된 수 0 을 재는 가드(§10 · canon C362 · 지금은 법제처 심사와 판 올림 감수) | 감독(`supervisor / blog code-main` — 상설 도구 레인이 서면 넘김) | 가드가 `localci_guards` 에 들고 짝 시험 · 넘기는 것: 앞선 일(이 가드를 만들 코드 레인) · 다시 보는 날 2027-01-31 |
| 상설 도구 레인 자리가 서지 않았다(canon 이 §9-6 과 위 간극 행들의 주인으로 두는 자리 · 그동안 주인은 감독 · 2026-12-18 감독 간선 실측 · 감독 답 T-008985 덧 #2) | 감독 | 자리가 서거나 주인을 바꾸는 개정 · 확인 날짜: 사건(첫 해당 변경)이 먼저면 그때 · 늦어도 2027-01-18 |

## 6. 글 규칙 — `R-BLOG-*`

조문 꼴: **id · 뜻 · 집행 · 어긋나면**. 집행이 «리뷰» 인 조문은 사람이(또는 감수 세션이) 읽어 판정한다.

### R-BLOG-LAYER — 의존은 한 방향
- **뜻**: 의존은 route → layout → component → lib 한 방향이다. route 는 lib · 설정 정본을 바로 불러도 되고(같은 방향 건너뛰기), component 는 같은 층 component 를 불러도 된다. lib · style 은 component · route · layout 을 부르지 않는다.
- **집행**: 가드 `scripts/guards/layer.sh`(localci_guards) — `src/lib` · `src/styles` 에서 components · pages · layouts import 0 · 검사 대상 0 이면 실패.
- **어긋나면**: 게이트 빨강.

### R-BLOG-TOKENS — 스타일은 토큰으로만
- **뜻**: 컴포넌트 · 페이지 스타일은 `src/styles/tokens.css` 에 정의된 토큰만 쓴다. 색상 값 · 원시 토큰 · 정의 안 된 토큰을 쓰지 않는다. 토큰 정본을 바꾸면 정의서 `docs/design-tokens.md` 도 같은 커밋에서 고친다.
- **집행**: `scripts/check-tokens.mjs` R1 ~ R3(빌드 안) · 검사 대상 0 이면 실패(exit 2). 범위는 `src/**/*.css` 와 `.astro` 의 스타일 — 범위 밖은 §5 간극.
- **어긋나면**: 빌드 실패.

### R-BLOG-PUBLIC-SAFE — 공개 글은 안전하게
- **뜻**: 공개 글(`src/content/blog`)에 비밀값 · 내부 주소 · 금지 HTML 이 없고 그림에 설명(alt)이 있다. 토큰 · 비밀값은 파일 · 채팅 어디에도 남기지 않는다.
- **집행**: `scripts/check-posts.mjs` P1 ~ P5(빌드 안 · 오류) · 범위 밖(team · projects · docs · 채팅)은 리뷰 + §5 간극.
- **어긋나면**: 빌드 실패.

### R-BLOG-TAXONOMY — 분류는 한 곳에서
- **뜻**: 글의 대분류 · 하위 메뉴는 `site.config.mjs` 의 `CATEGORIES` · `PLATFORMS` 값만 쓴다. 분류가 애매하면 사람에게 묻는다.
- **집행**: 콘텐츠 스키마 enum · refine(`src/content.config.ts` · 빌드 안).
- **어긋나면**: 빌드 실패.

### R-BLOG-BASE-URL — 주소는 BASE_URL 기준
- **뜻**: 사이트는 `/blog` 아래에 있다. 코드의 링크 · 자원 경로는 `import.meta.env.BASE_URL` 로 만들고, 글 본문의 다른 글 링크는 상대 경로(`../<slug>/`)로 쓴다.
- **집행**: 코드 — 가드 `scripts/guards/base-url.sh`(`src` 의 `href` · `src` · `srcset` 이 `"/…"` · `'/…'` · `{"/…"}` · `{'/…'}` · `` {`/…`} `` 로 시작하는 줄 0 — 뿌리만인 `"/"` · 중괄호 안 빈칸(`{ '/…' }`)도 잡는다 · `//` 로 시작하는 프로토콜 상대 주소는 바깥 주소라 뺀다 · `BASE_URL` · `withBase` · `${base}` 를 쓰는 줄은 뺌 · 오류 · 짝 시험 `test-guards.sh`) · 글 본문 — `check-posts` W7(경고).
- **어긋나면**: 코드는 게이트 빨강 · 글 본문은 경고(리뷰).

### R-BLOG-BF-SYNC — 코드를 바꾸면 BF 산출물도 같은 변경에서
- **뜻**: 코드(`src/` · `scripts/` · 설정)를 바꾸는 변경은 그 코드가 속한 기능의 BF 산출물(WORKFLOW 칸 3 «코드 BF 산출» — `ARCHITECTURE.md` · `BDD.md` · `SDD.md` · 계획서)을 확인한다. BF 안(Execute)이든 밖(fix · 작은 수정 · 손 수정)이든 같다. 어긋나면 같은 변경(같은 커밋 · 같은 슬라이스)에서 산출물을 고친다. 완료 보고에는 셋 중 하나를 적는다 — «고침: 어느 문서 · 어느 절 · 왜» · «확인함 — 어긋남 0» · «산출물 없음». 계약(끝 상태)이 바뀌면 정지점 규칙 1(감독에게 묻기)로 간다. RULES 구조 그래프는 이 조로 고치지 않고 헌법 개정으로 올린다. 있는 산출물을 확인하고 고치라는 조이지, 없는 산출물을 새로 만들라는 조가 아니다. 소급하지 않는다 — 다음에 그 코드를 바꿀 때 적용한다(canon C319 · canon WORKFLOW 칸 2 책임 6).
- **집행**: 리뷰 — 감독이 코드 레인 완료 보고의 «BF 산출물 확인» 칸(위 셋 중 하나)을 닫기 전에 대조한다. 기계 검사는 **집행 대기**(§5 간극 — 주인 감독 · 확인 날짜 늦어도 2027-01-18 · 그동안 사람 눈). 까닭: 바뀐 코드가 어느 기능의 산출물에 속하는지 가를 자리 표가 아직 없다. 코드 BF 산출 파일은 2027-01-01 통합선 3eb11f1 에서 16 개다(`find . \( -name BDD.md -o -name SDD.md -o -name '*_PLAN.md' \) -not -path './node_modules/*' -not -path './docs/constitution/*' | wc -l` → 16).
- **어긋나면**: 감독이 닫지 않고 되묻는다. 착지 뒤 드러나면 같은 기능의 다음 변경이 먼저 맞춘다.

### R-BLOG-VERBATIM — 받은 문서는 본문 그대로
- **뜻**: 사용자가 준 Markdown · HTML 문서는 스타일만 걷어내고 본문 글자를 바꾸지 않는다(허용: frontmatter · alt · 비밀값 가리기 · 강조 표기 · 화면에 안 보이는 점검 표지 주석(`site-keyword-skip` · `wording-ok`) · 사용자가 콕 집은 곳). 문장부호 자동 변환은 끈다.
- **집행**: `npm run import` 가 원본과 본문 글자를 대조(불일치 exit 3) · `astro.config.mjs` `smartPunctuation: false` · 그 뒤 손 편집은 리뷰.
- **어긋나면**: 옮기기 실패 · 리뷰 반려.

### R-BLOG-DRAFT — 새 글은 초안, 발행은 사용자 말로
- **뜻**: 새 글은 `draft: true` 로 시작한다. `draft: false` 로 바꾸는 것은 사용자가 «발행» 이라고 했을 때뿐이다.
- **집행**: `npm run new` 기본값 `draft: true` · 정지점(WORKFLOW 루트 플로우) · 리뷰.
- **어긋나면**: 리뷰 반려 · 발행 커밋 되돌림.

### R-BLOG-REAL-PEOPLE — 실존 인물 정보는 받은 그대로
- **뜻**: 소개 페이지의 팀원(`src/content/team/`) · 프로젝트(`src/content/projects/`)는 실존 인물 · 실제 업무 정보다. 이름 · 역할 · 소개 · 프로젝트 내용을 지어내지 않고 사용자에게 받은 그대로 넣는다.
- **집행**: 리뷰 · 스키마 형식(빌드) · 내용 검사는 §5 간극.
- **어긋나면**: 리뷰 반려.

### R-BLOG-SEO — 검색 · AI 전달
- **뜻**: 초안은 `check:seo -- <slug>` 오류 0 · 경고 0, 발행은 빌드 뒤 `check:seo` 오류 0.
- **뜻(들어오는 링크)**: 새 글을 발행할 때, 관련 발행 글 1 ~ 2 편에서 새 글로 가는 한 줄을 같은 발행 묶음에 넣는다. 관련 글은 같은 시리즈 · 새 글이 가리키는 글 · 같은 platform 이나 태그에서 고른다. 문장은 사용자가 정지점에서 본다(WORKFLOW 칸 2-1). 관련 글이 없으면 «없음 + 까닭» 을 적는다. 그 옛 글이 `check:seo -- <옛 slug> --strict` 에서 이미 막히면 넣지 않고 «막힘 · 까닭» 을 적는다. 잇는 줄만 넣을 때는 `updatedDate` 를 올리지 않는다.
- **뜻(독자의 검색어)**: 글은 독자가 실제로 검색하는 말로 찾을 수 있게 쓴다(사용자 2026-12-31 · ADR-0015). 뼈대를 정할 때 독자 질문 둘 · 고른 검색어 · 그 말을 본 자리를 계획 메모에 적는다. 본 자리는 같은 주제의 검색 결과 · 검색창 자동완성 · Search Console «실적» 이고, 못 본 곳은 «안 봄 + 까닭» 이다. 제목과 설명에 우리가 붙인 이름(Subflow · Business Flow 처럼 팀 밖에서 검색하지 않는 말)만 있으면 사람들이 아는 말을 함께 쓴다. 두 질문의 답이 본문에 문장으로 있다. **방향**(사용자 2027-01-01 · ADR-0019): 첫째 질문이 그 글의 중심 질문이고, «## 한 줄로» 절이나 첫 단락이 그 질문에 바로 답한다. 본문에는 우리가 직접 잰 수나 겪은 사례를 하나 이상 둔다. 없는 수나 경험을 지어내지 않고(R-BLOG-FACTS), 없으면 계획 메모에 «없음 + 까닭» 을 적는다. 시리즈는 뼈대를 사용자에게 확정받을 때 대표 글 하나도 정하고, 나머지 글마다 대표 글로 가는 링크를 둔다. 대표 글이 아직 초안이면 대표 글을 공개하는 묶음에서 넣는다. 용어집의 사용자 결정이 검색어보다 앞이다 — 부딪히면 대표 이름을 쓰고 검색어는 괄호나 설명에 둔다. 아래 «키워드 채우기 금지» 가 고른 검색어에도 걸리고, 숫자 · 사실 · 인용 · 필자의 뜻은 검색 때문에 바꾸지 않는다. 넣을 자리가 없으면 «없음 + 까닭» 을 적는다. 받은 문서(R-BLOG-VERBATIM)는 검색 때문에 본문과 제목을 고치지 않는다 — 더 나은 제목과 설명은 관문 보고에 안으로만 적고 사용자가 정한다. 이미 낸 글에는 소급하지 않는다.
- **뜻(노출 점검)**: 발행한 글마다 WORKFLOW 칸 2-1 «검색 노출 점검» 을 한다.
- **뜻(사이트 핵심 키워드)**: 사이트 핵심 키워드는 **하네스 · AI 에이전트 · 자동화**다(사용자 결정 2026-11-25). 정본 = `site.config.mjs` `SITE_KEYWORDS`(대표 말 · 영어 이름 · 글에서 드러났다고 칠 한글 꼴 — 한글 «하네스 · 에이전트 · 자동화»). 글마다 그중 하나 이상이 ① 제목 또는 `description` 에, ② «## 한 줄로» 절 또는 첫 단락에 드러난다. 글 주제와 맞는 말을 자연스러운 한 문장으로만 넣는다 — **키워드 채우기 금지**(같은 말 되풀이 · 글과 무관한 삽입 · `description` 에 세 번 넘게 · 제목에 같은 말 두 번). 숫자 · 사실 · 사람이 한 말의 인용은 키워드 때문에 바꾸지 않는다. 사이트의 머리 · JSON-LD · `llms.txt` 도 같은 목록을 싣는다(자리마다의 꼴은 ADR-0006 결정 2). 용어집 첫 등장 꼴은 키워드를 따른다(예: «공통 규칙 쪽(하네스 · harness)»). 키워드를 바꾸는 것은 사용자 결정 · `SITE_KEYWORDS` 한 곳만 고친다(ADR-0006). **건너뜀**: 글 주제와 무관해 넣으면 무관 삽입이 되는 글은 본문 머리에 `<!-- site-keyword-skip: <까닭> -->` 를 달아 ① · ② 를 건너뛴다(까닭 빈 표지는 경고). 사용자가 «모든 포스트» 를 정했으므로 건너뜀은 레인이 혼자 확정하지 않는다 — 발행 정지점(또는 그 글을 고친 레인의 관문 보고)에서 건너뛴 글 · 까닭 목록을 사용자에게 보이고 사용자가 정한다(법제처 T-003385 정정).
- **뜻(받은 문서의 점검)**: 받은 그대로 두는 것(R-BLOG-VERBATIM)이 이 조문의 점검보다 앞이다(ADR-0018). 받은 문서에 «## 한 줄로» 절이나 핵심 키워드가 없거나 제목이 점검에 걸리면, 본문과 제목을 고치지 않고 본문 첫 줄에 `<!-- site-keyword-skip: 받은 문서 — <까닭> -->` 를 이 꼴 그대로 단다(자리나 문구가 다르면 받은 문서로 보지 않는다). 그러면 요약 절 · 제목 · 핵심 키워드 경고만 건너뛴다. 설명 길이 · 태그 · 그림 alt 와 모든 오류는 그대로 막히므로 맞춘다. 본문의 글 링크가 깨졌으면 스스로 고치지 않고, 어떻게 할지 사용자에게 물어 정한 대로 고친다. 이 까닭은 사용자가 준 문서를 옮긴 글에만 쓴다. 건너뛴 경고도 위의 목록에 실어 사용자에게 보인다.
- **집행**: `scripts/check-seo.mjs` — 초안 게이트는 `--strict`(경고도 실패). 초안 점검은 노출 시험표(`docs/domain/search.md`)에 그 글의 줄이 하나 있고 질문 둘이 찼는지도 본다(T-014289). 사이트 핵심 키워드 — 글마다 ① · ② 가 빠지거나 채우기면 경고 · 건너뜀 표지가 있으면 건너뛰고 출력에 «건너뜀 <slug>: <까닭>» 과 수를 싣는다 · 본문 첫 줄이 까닭 «받은 문서» 또는 «받은 문서 — …» 인 표지면 요약 절 · 제목 경고도 건너뛰고 무엇을 건너뛰었는지 싣는다(T-013859)(짝 시험 `test-guards.sh` 둘)(글 레인 `--strict` 에서 실패 · 발행 전체 점검에서는 경고) · 빌드 결과의 홈 `meta keywords` · 홈 JSON-LD `about` · `llms.txt` 핵심 주제 줄 · 키워드가 드러난 글의 JSON-LD `about` 이 없으면 오류(`localci_ci` 가 회차마다 발행 전체 점검을 돈다). AI 용 원문(`posts/<slug>.md` · `llms-full.txt`)의 우리 사이트 링크가 없는 주소로 가거나, 글 페이지의 링크 수와 어긋나거나, 셀 원문이 없으면 오류다(정의서 `docs/domain/check-seo.md` · 대장 `docs/gates/LEDGER.md` G-SEO · T-013740). 키워드 기준선은 ADR-0006 에 있고, 글 본문 맞춤은 다음 글 레인 몫이다. 들어오는 링크는 리뷰다 — 6 관문 보고 · 발행 보고에 «들어오는 n 편 · 잇는 문장» 을 싣는다. 셈: `grep -l "](../<slug>/)" src/content/blog/*/index.md | xargs grep -L '^draft: true' | wc -l` — 출처 초안을 빼고 발행 글만 센다(법제처 T-002888 정정 · 양성 대조 business-flow-story 6 · 음성 대조 hello-world 0). 기준선 2026-11-24 `main-cicd`@1ffa3ca = 발행 17 편 중 들어오는 0 인 글 2 편(hello-world · why-architecture-in-ai-era). 독자의 검색어도 리뷰다 — 6 관문 보고에 «고른 검색어 · 넣은 자리» 를 싣고, 감독은 시험표의 질문이 계획 메모의 질문과 같은지, 계획 메모에 그 말을 본 자리나 «안 봄 + 까닭» 이 있는지, 독자가 실제로 검색할 물음인지만 본다(까닭: 물음이 좋은지는 글을 읽어야 안다). 줄이 있고 질문이 찼는지는 위 초안 점검이 잰다.
- **어긋나면**: 글 레인 게이트 빨강(바뀐 글이 키워드 기준에 못 미치면 착지 막힘). 사이트 머리 · JSON-LD · llms 의 키워드 오류는 모든 회차 빨강. 들어오는 링크 칸이나 고른 검색어 칸이 빠진 보고는 감독이 되묻는다.

### R-BLOG-WORDING — 개발자가 쓰는 말
- **뜻**: 글은 한국 개발자가 실제로 쓰는 말로 쓰고, 용어는 용어집(`src/data/glossary.json`)의 대표 이름을 쓴다. AI 티(세어서 끝나는 문장 · 세는 말 · 분류어 되풀이 · 같은 종결 연속 · AI 관용구)를 남기지 않는다 — 잡는 목록은 `check-wording.mjs` 의 `AI_TELL` · `AI_DENSE`(정본)이고, «경계의 형태는 아래와 같습니다» 꼴은 사용자 결정(2026-11-23)이다. 사람이 한 말의 인용은 원문 그대로 둔다(`<!-- wording-ok -->`).
- **사용자 용어 결정의 등록**: 절차는 스킬 `blog-wording` «용어집 고치기»(`decided: 'user'` · `evidence` · 정규식이면 `TERMS`)다 — 이 조항은 새 규칙이 아니라 그 걸음을 **같은 묶음에서** 하라는 집행이다. 결정을 본문에 반영한 커밋 메시지에 «용어 결정»(또는 «사용자 짚음» · 꼬리 줄 `Wording-Decision:`)을 적고, 같은 착지 묶음에서 `src/data/glossary.json` · `check-wording.mjs` 를 고친다. «다음 개정 때 · 사전 후보» 로 미루지 않는다. 등록하지 않을 까닭(이 글 한 곳만의 예외 등)이 있으면 꼬리 줄 `Glossary-Skip: <까닭>`(ADR-0005).
- **집행**: `scripts/check-wording.mjs` — 글 레인 게이트는 `--strict`(경고 있으면 실패) · 가드 `scripts/guards/wording-decision.sh`(`localci_ci` · `localci_guards` — 머지가 들인 커밋에 용어 결정이 있는데 용어집 · `TERMS` 변경 0 이면 실패 · 짝 시험 `test-guards.sh`) · 감독 대조(§감독 §4-2 ③ — 레인 완료 보고의 «용어 등록 커밋» · «스킬 호출» 칸).
- **어긋나면**: 글 레인 게이트 빨강 · 용어 결정 등록 0 이면 착지 막힘.

### R-BLOG-FACTS — 숫자는 실측으로
- **뜻**: 글의 숫자는 실측 값만 쓴다. 원천 세션 값은 블로그 세션이 따로 다시 세어 맞추고, 원천 주장이 언제 잰 값인지 확인한다. 실측 없는 효과는 «판단 + 단서» 로만 쓰고, 달력 기간을 작업 시간처럼 쓰지 않는다.
- **집행**: 리뷰 — 사실 확인 회차(WORKFLOW 루트 플로우 5b) · 표는 저장소 밖(`../blog-notes/fact-checks/`).
- **어긋나면**: 사실 확인 반려 · 발행 뒤 정정.

### R-BLOG-QUOTES — 인용은 뜻이 같을 때만
- **뜻**: 외부 인물 · 글의 인용은 필자 주장과 뜻이 정확히 같을 때만 쓰고, 원문을 확인해 나란히 보여 확인받는다.
- **집행**: 리뷰.
- **어긋나면**: 리뷰 반려.

## 7. 바깥 접점 (M2)

```mermaid
flowchart LR
  subgraph seam_repo["이 저장소"]
    wf["배포 · 검사 선언 · .github/workflows"]
    notify["배포 알림 · scripts/indexnow"]
    screen["화면 · src/layouts · src/components"]
  end
  session["사람 · 세션"]
  subgraph seam_outside["seam.outside — 바깥"]
    pages_out["GitHub Pages"]
    prcheck["PR 검사 · GitHub Actions"]
    settings["저장소 설정 · GitHub"]
    giscus_out["Giscus"]
    ga_out["GA"]
    font["글꼴 CDN · jsdelivr"]
    indexnow["IndexNow"]
    search_console["구글 Search Console"]
    source["원천 저장소"]
  end
  wf -- "빌드 결과 올리기 · Actions · 배포 토큰(pages 쓰기)" --> pages_out
  wf -- "npm run build · Actions · 읽기 토큰" --> prcheck
  notify -- "POST /indexnow · HTTPS · 공개 키 파일" --> indexnow
  screen -- "client.js · 독자 브라우저 · 댓글은 독자의 GitHub 로그인" --> giscus_out
  screen -- "gtag.js · 독자 브라우저 · 인가 없음(측정 ID 공개)" --> ga_out
  screen -- "글꼴 CSS · 독자 브라우저 · 인가 없음" --> font
  session -- "gh api · 사람의 GitHub 로그인" --> settings
  session -- "git 읽기 · 조사 티켓" --> source
  session -- "색인 생성 요청 · 사이트맵 다시 제출 · 사람의 구글 로그인" --> search_console
  session -- "data-pass · 사람의 구글 로그인 · 읽기만" --> ga_out
```

- **서비스 간 호출 없음** — 이 저장소는 다른 레포의 서버를 부르지 않고, 불리지도 않는다. 이 저장소의 코드가 밖으로 내는 호출은 위 화살표가 전부다(`npm ci` 와 GitHub Actions 가 받는 패키지는 뺀다).

| 접점 | 무엇 | 규칙 |
| --- | --- | --- |
| GitHub Pages | 검수선 push → `.github/workflows/deploy.yml` → 공개 | 배포는 사람(push) |
| PR 검사 | `.github/workflows/check.yml`(`npm ci` → `npm run build`) | 레인 게이트와 같은 명령 |
| 저장소 설정(Pages · Discussions 등) | GitHub 가 쥔 설정 값 | 바꾸기 전 사용자 확인 · 조회는 바로 · 명령은 §10 «저장소 설정을 본다» · «저장소 설정을 바꾼다» |
| Giscus · GA | 댓글 · 분석(외부) | 설정 정본 `site.config.mjs` |
| 글꼴 CDN | 본문 글꼴 CSS 를 독자 브라우저가 `cdn.jsdelivr.net` 에서 받음 | 주소와 판은 `src/components/BaseHead.astro` 한 곳 |
| IndexNow | 배포 뒤 바뀐 글 주소를 `api.indexnow.org` 로 알림(`deploy.yml` 의 `notify` → `scripts/indexnow/submit.mjs`) | 나가는 것은 공개된 주소와 공개된 키뿐 · 진짜 주소로는 GitHub Actions 안에서만 보낸다 |
| 구글 Search Console | 색인 생성 요청 · 사이트맵 다시 제출 | 할 수 있는 것은 WORKFLOW 칸 2-1 «맡긴 범위» · 로그인은 사람 |
| 원천 저장소 | 글의 사실(다른 레포) | 읽기만 · 조사 · 사실 확인은 그 레포 세션에 |

## 8. 로그 · 오류 · 텔레메트리 (M7 · M8 · telemetry)

- **로그(M7)** — 안 정함: 정적 사이트라 런타임 로그가 없다. 빌드 · 검사 로그는 CI/CD 시스템 · GitHub Actions 출력이 갖는다. 주인 상설 헌법 개정 레인 · 다시 볼 때: 서버에서 도는 코드가 처음 들어오는 변경이 먼저면 그때 · 늦어도 2027-01-31.
- **오류(M8)** — 검사는 «오류 = 빌드 · 게이트 실패 · 경고 = 출력만» 두 단계. 화면 오류는 404 페이지.
- **텔레메트리** — GA(외부). 측정 ID 는 `site.config.mjs` · 개인 정보는 수집 설정 밖.
- **텔레메트리를 읽는 길** — 블로그 방문 자료(GA4 속성 «Tech Blog» → BigQuery 내보내기 · 웹 스트림)는 전역 도구 `data-pass`(옛 이름 `firebase-ga`)의 웹 행 `--app blog` 로만 읽는다. 명령 이름과 쓰는 법의 정본은 그 도구의 `SKILL.md` 표다 — 지금 설치판은 `ga-visits`(날 · 글 · 유입 집계) · `ga-sync`(쌓기) · `ga-show`(쌓은 것 보기)다. 쌓는 갈래를 쓰기 전에 볼 셋은 WORKFLOW 칸 20 «저장 길» 이 갖는다. 집계 값만 낸다. 속성 · 데이터셋 · 스트림 번호는 레포에 적지 않고 도구 설정 장에 둔다. 내보내기는 연결한 날부터만 쌓이므로 그 전 날의 0 은 «방문 없음» 이 아니다.
  - **선언**(WORKFLOW 칸 20 · canon C349): 자료 = 블로그 웹 스트림의 방문 집계 · 조건 = `--app blog` 와 한 번에 31 일까지 · 받는 칸 = 날 · 글 경로 · 유입별 방문자 수 · 세션 수 · 페이지 보기 수 · 받는 프로그램 = 없음(세션이 도구 출력의 집계만 읽는다).
  - **부르는 때**(MUST): 사용자가 묻지 않은 것을 운영 자료에서 먼저 꺼내 보지 않는다. 빅쿼리 조회는 사용자가 시킨 질문에만 한다. 사용자가 직접 쓴 질문 원문을 티켓에 인용하고, 그 질문에 답하는 조회는 뒤 턴에 해도 된다. 원문에 없는 새 질문은 그 원문을 새로 받는다. 고장을 알리면서 확인하거나 고쳐 달라고 한 말은 그 고장의 까닭을 묻는 질문이다. 그 고장이 공개된 사이트에서 났으면 까닭을 찾는 조회는 시킨 것에 든다. 미리보기에서 났으면 이 말만으로는 시킨 것이 아니다. 어디서 났는지 모르면 운영 자료를 열지 않고 그것부터 가린다. 그 증상과 상관없는 것은 새 질문이다. (C122)
  - 이 길은 WORKFLOW 칸 20(`wf.analysis` · canon C303)의 ⒝ 구글 로그인 GA 길을 이 저장소에 세운 것이다. 조회 길 목록 · 대시보드 흐름은 그 칸이 갖는다.
  - **집행**: 리뷰 — 감독이 블로그 방문을 볼 때 이 길로만 부른다. 조회한 티켓에 사용자 질문 원문이 있는지, 고장 신고면 그 원문과 난 환경이 조회 기록보다 앞에 적혔는지 본다. 기계 검사는 없다(까닭: 도구는 레포 밖 · 부르는 때는 세션의 턴이라 CI 가 볼 수 없다). 어긋나면(손 `bq` · 레포에 값 박기) 감독이 되돌린다(ADR-0008).

## 9. 거버넌스

### 9-1. 가드 진입점 (M4)

- `scripts/localci.sh` 하나 — `localci_ci`(`npm ci --no-audit --no-fund` → `npm run build` — PR `check.yml` 과 같은 명령) · `localci_guards`(check-tokens · check-posts · R-BLOG-LAYER · R-BLOG-BASE-URL 가드 · 가드 짝 시험 `test-guards.sh` · 문서만 회차 짝 가드 `docs-glob.sh` — WORKFLOW 칸 13-1 · 용어 결정 등록 가드 `wording-decision.sh` — R-BLOG-WORDING · 빌드 길에도 듦 · 그림 겹침 가드 `svg-overlap.mjs` — 그 착지에서 바뀐 그림만 · WORKFLOW 칸 16 «그림» · ADR-0012) · 문장 검수 세 회차 가드 `review-rounds.mjs`(빌드 길 · WORKFLOW 칸 2-1) · 레인 게이트의 기준점(`localci_ci` 는 러너가 건넨 `LOCALCI_BASE_SHA` 뒤의 이 가지 커밋만 본다 · 그 값이 HEAD 와 같으면 마지막에 착지한 묶음을 본다 · 못 쓰면 exit 17 로 멈춤 · T-013856) · 글 레인 덧(바뀐 글마다 `check:seo -- <slug> --strict` · `check:wording --strict`) · 발행 기준 `check:seo`(전체 · 오류만 · 회차마다 — 사이트 핵심 키워드 머리 · JSON-LD · llms 포함 · ADR-0006).

### 9-2. 섹터 맵 (M5)

| 섹터 | 이 저장소 | 조문 | 워크플로우 대응 |
| --- | --- | --- | --- |
| `axis.code` | route · layout · component · lib · style | R-BLOG-LAYER · TOKENS · BASE-URL · BF-SYNC | 코드 변경(Business Flow 표준 단계) |
| `axis.content` | content · data · 설정 정본 | R-BLOG-TAXONOMY · PUBLIC-SAFE · DRAFT · REAL-PEOPLE · VERBATIM · SEO · WORDING · FACTS · QUOTES | 루트 플로우 «글 한 편» |
| `seam.outside` | Pages · PR 검사 · Giscus · GA · 원천 저장소 | §7 | 루트 플로우 7 · 8 · Subflow «조사 요청» |
| `enforce` | `scripts/` · `scripts/localci.sh` | §9-1 · §9-6 게이트 돌봄 | 완료 기준 · 게이트 · rootflow gate-care |
| `gov` | 이 절 · §1-3 근본 원인 · §9-7 단일 진입점 | — | `AMENDMENT.md` · WORKFLOW 칸 2-2 · 칸 21 |

### 9-3. 빈칸 (M6)

- `[X]` 표지 — 아직 정하지 않은 것은 «안 정함 + 까닭» 으로 둔다. 지금: M7 로그(§8 — 주인과 다시 보는 날도 그 줄이 갖는다).

### 9-4. 구조 칸의 분모 (web-kind 규칙 7 · canon §0-1 ⑤)

- 심사 · 판 올림 대조는 그 sha 의 역할 목록을 명령으로 뽑아(§1-2 셈 명령 · 수 기록) 처분 표와 대조한다. 처분 안 된 역할 0 · 관찰 근거 없는 «현재» 문장 0 · 그래프 노드가 코드에 있음. 양성 대조: 표에서 한 행을 뺀 대조는 «처분 안 된 폴더 1» 로 실패해야 한다. 구조 그래프는 canon `RULES.md` §1 M9 규칙 4 그대로 둔다(MUST): 층 · 바깥 접점 · 이음새(M1 · M2 · M5)를 바꾸는 변경은 같은 변경에서 그래프를 고치고, 그래프가 조문이나 코드와 어긋나면 그 어긋남을 고친다. 설정 키 · URL · 포트는 그래프에 넣지 않는다. 집행 = 사람 눈 — 심사가 그래프를 조문 · 코드와 견준다(까닭: 그래프의 뜻은 읽어야 안다).

### 9-5. 근간 데이터 (M10 · `rules.foundation` · canon C287)

- **해당 없음** — 까닭: 이 저장소는 사용자 · 계정 사실을 읽어 동작을 가르지 않는다. 정적 생성 사이트라 로그인 · 사용자 · 소속 상태가 없다(§3 · §4 (다)). 2026-12-18 실측으로 `src` 의 코드 파일에 `localStorage` · `sessionStorage` · `document.cookie` · 로그인 처리가 없다(`grep -rln "localStorage\|sessionStorage\|document.cookie\|login" src` → 글 본문 한 편만 걸림). 댓글(Giscus)의 GitHub 로그인은 외부 서비스가 쥐고 이 코드가 판정하지 않는다.
- 다시 볼 때: 사용자 · 계정 사실로 화면이나 동작을 가르는 코드가 처음 들어오는 변경. 그 변경이 이 칸을 «현재 · 간극» 으로 세운다.

### 9-6. 게이트 돌봄 (canon C272 · canon `RULES.md` M4 덧)

게이트는 어기면 멈추게 하는 기계 확인이다(가드 · 판정자 · 레포 훅 · CI 선언의 단계 · 막는 시험). 사람 심사 · 독립 감사 · 실환경 검증은 게이트가 아니다. 규범 본문은 canon 과 rootflow 장이 갖고, 이 절은 아래 다섯만 적는다.

| 칸 | 이 저장소 |
| --- | --- |
| 대장 자리 | `docs/gates/LEDGER.md` — 부분 회차로 자라는 중이다(전수 회차 안 함 · 선 행 수는 대장 머리가 갖는다). 게이트를 만들거나 고치는 레인이 그 행부터 세운다(전수를 미리 세우지 않는다) |
| 주인 | 감독 `supervisor / blog code-main`. canon 의 주인은 상설 도구 레인이지만, 2026-12-18 실측으로 감독 간선(`svts qry edges from="supervisor / blog code-main"`)에 그 자리가 없어 서지 않았다(§5 간극 · 감독 답 T-008985 덧 #2). 서면 그 레인에 넘긴다 |
| 부르는 때 | ① 게이트를 만들거나 고친 레인이 닫힐 때(부분 회차 — 그 게이트와 이웃) ② 점호에서 마지막 회차 뒤 게이트 파일(`scripts/localci.sh` · `scripts/guards/` · `scripts/check-*.mjs` · `.github/workflows/`)이 바뀌었거나, 게이트 전체 시간이 기준을 넘었을 때(전수 회차). 시간 기준은 **공란**이다 — 까닭: 아직 잰 적이 없다 · 주인 감독 · 확인 날짜: 첫 회차 단계 0 이 먼저면 그때 · 늦어도 2027-01-18 ③ 사람 · 진료과 처방. 부분 회차만 돈 대장을 «전부» 라 하지 않는다 |
| rootflow 주소 | `docs/constitution/workflow/rootflow/gate-care-flow.md` |
| 집행 줄 | gate(사람 리뷰) — 레드팀 서브에이전트 검수 + 감독 close 대조. §6 조문의 집행 줄(M3)이 부르는 게이트를 걷거나 바꾸면 그 조문과 같은 헌법 커밋으로 한다(상설 헌법 개정 레인). 레포 밖 게이트(전역 러너 · 훅)는 감독을 거쳐 harness 도구로 넘긴다. 대장 행 = 선언 게이트 집합 대조 가드는 **집행 대기**(§5 간극 — 주인 감독 · 확인 날짜 늦어도 2027-01-18) |

### 9-7. 단일 진입점 (M11 · `rules.single-entry` · canon C339)

- **여러 곳이 같은 일을 부탁하면 담당 하나 · 입구 하나로 간다**(MUST). 쓰는 쪽은 부탁하고 다른 점을 값으로 넘긴다. 비슷한 것을 만나면 «합칠까» 보다 «이미 정한 담당과 설계가 있나» 를 먼저 찾는다.
- **표**: `docs/constitution/SINGLE_ENTRY.md`. 새로 찾은 쪽이 담당과 설계를 확인하고 그 변경에서 행을 더한다. 담당을 새로 정하거나 바꾸는 것은 `AMENDMENT.md` §3 절차로 간다. 찾는 차례 · 끝 조건 · 닫을 때의 물음은 canon `WORKFLOW.md` «단일 진입점 — 책임» 과 이 저장소 WORKFLOW 칸 2-2 가 갖는다.
- **집행**: 표의 «재는 가드» 가 있는 행은 게이트 · 없는 행은 리뷰(닫을 때 세는 명령을 돌려 «어긋난 자리 몇» 을 적고 감독이 대조한다). 어긋나면 감독이 닫지 않고 되묻는다. 어긋난 자리가 남은 행은 §5 간극이다.

## 10. 도구 쓰는 길

> canon C362(M12 · 칸 id `rules.tools` · `canon/PENDING.md`)의 이 저장소 절이다(ADR-0023). **손으로 칠 수 있어 보여도, 치기 전에 이 표에서 할 일을 먼저 찾는다.** 행이 있으면 그 명령으로 하고 «쓰지 않는 길» 로 가지 않는다.
> 읽는 법: `<slug>` 는 글 폴더 이름, `<T-번호>` 는 티켓 번호다. `<base>` 와 `<통합선>` 의 값은 WORKFLOW 칸 6 표에 있다. «안 잼» 은 적은 꼴로 돌아간 것을 확인하지 못했다는 뜻이다. 도구가 기계에 있는지는 `README.md` «이 저장소에서 일하기 전에» 가 잰다. 이 표는 허가를 주지 않는다 — 허가와 차례는 적힌 조문이 갖는다.

| 할 일 | 쓰는 자리와 먼저 할 것 | 도구와 치는 명령 | 선언 자리 | 쓰지 않는 길과 막는 것 | 막히면 |
| --- | --- | --- | --- | --- | --- |
| 조문을 찾아 읽는다 | 없음 | `law find <낱말>` · `law get <주소나 번호>` · `law refs --path <파일>`(주소는 `find` 출력) | `docs/constitution/` | 기억으로 적기 · 출력을 잘라 읽기 — 막는 것 없음 | `docs/constitution/` 을 바로 연다 |
| 헌법을 고친다 | 상설 헌법 개정 레인만 · 차례는 `AMENDMENT.md` §3 · §5 | `/law <단계>`(debate · propose · enact · promulgate) — 안 잼 | `docs/constitution/AMENDMENT.md` | 다른 레인이 헌법 파일을 바로 고치기 — 막는 것 없음 | 감독에게 티켓을 낸다 |
| 전용 가지를 딴다 | 추적되는 파일을 처음 쓰기 전 · 가지 이름은 WORKFLOW 칸 6 | `/branch-out <가지>` | 필요 없음 | 통합선이나 검수선 위에서 커밋하기 — 막는 것 없음 | 감독에게 가지 이름을 묻는다 |
| 새 글의 초안을 만든다 | 글 레인 가지에서 | `npm run new -- "<제목>" <slug> --category <분류> --platform <플랫폼> --tags <태그,태그> --draft`(분류 · 플랫폼은 `site.config.mjs`) — 인자가 전달되는 것까지 잼 · 이 꼴로 글을 만든 것은 안 잼 | `package.json` · `site.config.mjs` | `new` 뒤에 `--` 없이 치기(npm 11 이 `--category` 등을 삼켜 실패한다) · `--publish` — 막는 것 없음 | 출력이 대는 분류 · 플랫폼 목록에서 고른다 |
| 주제를 취재해 글을 쓴다 | 글 레인 · 차례는 WORKFLOW 칸 2-1 | `/blog-compose` | `.claude/skills/blog-compose/SKILL.md` | 원천 저장소의 사실을 짐작해 쓰기 — 막는 것 없음 | 블로그 감독에게 티켓을 낸다(감독이 원천 저장소의 감독에게 잇는다) |
| 받은 문서를 글로 옮긴다 | 글 레인 · R-BLOG-VERBATIM | `/blog-write` · 그 안에서 `npm run import -- "<문서>" --slug <slug> --category <분류> --platform <플랫폼>` — 명령은 안 잼 | `.claude/skills/blog-write/SKILL.md` | 손으로 붙여 넣기(본문 대조가 없다) — 막는 것 없음 | 출력이 대는 어긋난 글자를 본다 |
| 글의 용어를 점검하고 고친다 | 차례는 WORKFLOW 칸 2-1 «문장 검수 세 회차» | `/blog-wording` · 검사만이면 `npm run check:wording -- <slug> --strict` | `src/data/glossary.json` · `scripts/check-wording.mjs` | 검사 명령만으로 용어 걸음을 닫기 — 막는 것 없음 | 사용자에게 대표 이름을 묻는다 |
| 글의 AI 티를 고친다 | 용어 걸음 뒤 | `/blog-humanize` | `.claude/skills/blog-humanize/SKILL.md` | 본체가 스스로 고치고 스스로 판정하기 — 막는 것 없음 | 스킬의 차례를 다시 읽는다 |
| 초안의 검색 · AI 전달을 점검한다 | 초안을 마무리할 때 · 먼저 노출 시험표(`docs/domain/search.md`)에 그 글의 줄을 넣는다 | `/blog-seo` · 검사만이면 `npm run check:seo -- <slug> --strict` | `scripts/check-seo.mjs` | — | 출력에 나온 줄을 고친다 |
| 발행 전체를 점검한다 | `npm run build` 를 먼저 | `npm run check:seo` | `scripts/check-seo.mjs` | 초안 점검만으로 발행하기 — 레인 게이트가 막는다 | 오류 줄을 고치고 빌드부터 다시 한다 |
| 글의 공개 안전과 형식을 점검한다 | 없음 | `npm run check:posts` | `scripts/check-posts.mjs` | — | 출력에 나온 줄을 고친다 |
| 스타일 토큰을 점검한다 | 없음 | `npm run check:tokens` | `scripts/check-tokens.mjs` | — | 출력에 나온 값을 토큰으로 바꾼다 |
| 사이트를 빌드한다(검사 포함) | 자기 워크트리에서 · 차례표는 WORKFLOW 칸 13-2 | `machine-budget run --label <이름> -- npm run build` — 감싼 꼴은 안 잼(`npm run build` 는 잼) | `package.json` | `npm run astro -- build`(검사를 건너뛴다) — 막는 것 없음 | 처음 실패한 검사 줄을 고친다 |
| 글의 그림을 만든다 | 그림 글자와 숫자를 그 글의 구간에서 고친 뒤 | `node scripts/make-charts.mjs` | `scripts/make-charts.mjs` | SVG 를 손으로 고치기(다음 실행이 덮는다) — 막는 것 없음 | 그 글의 구간만 다시 본다 |
| 그림의 겹침을 잰다 | 그림을 만든 뒤 | `node scripts/guards/svg-overlap.mjs <그림.svg>` · 전체는 `node scripts/guards/svg-overlap.mjs --report` | `scripts/guards/svg-overlap.mjs` | — | 상자와 선의 좌표를 고친다 |
| 그림을 눈으로 본다 | 그림을 만든 뒤 | `rsvg-convert -w 1200 <그림.svg> -o <임시 폴더>/<이름>.png` 다음에 그 PNG 를 연다 | 필요 없음 | — | 브라우저에서 SVG 를 연다 |
| 공유용 대표 이미지를 만든다 | 없음 | `node scripts/make-og.mjs` — 안 잼 | `scripts/make-og.mjs` | — | 스크립트 머리의 설명을 읽는다 |
| 문장 검수 표지를 손으로 확인한다 | 검수 커밋을 한 뒤 | `node scripts/guards/review-rounds.mjs <통합선>..HEAD`(이름은 WORKFLOW 칸 6) | `scripts/guards/review-rounds.mjs` | — | 출력이 대는 회차의 커밋을 본다 |
| 용어 결정의 등록을 손으로 확인한다 | 용어 결정 커밋을 한 뒤 | `bash scripts/guards/wording-decision.sh <통합선>..HEAD`(이름은 WORKFLOW 칸 6) | `scripts/guards/wording-decision.sh` | — | 용어집 등록을 같은 묶음에 더한다 |
| 가드의 짝 시험을 돌린다 | 가드를 고친 뒤 | `bash scripts/guards/test-guards.sh` | `scripts/guards/` | — | 빨간 장면을 고친 뒤 다시 돌린다 |
| 조문 이행 표를 잰다 | 표나 표가 댄 줄을 고치고 커밋한 뒤 · 제출하기 바로 앞 | `machine-budget run --label <이름> --grade light --timeout 600 -- conformance-check <레포 폴더> --ref <제출할 머리> --list <harness 폴더>@main-cicd:desks/guide/rule-addresses` | `docs/constitution/CONFORMANCE.md` | 눈으로 세기 — 막는 것 없음 | 출력이 댄 주소의 행만 다시 잰다 · rc 2 는 못 잰 것이라 통과가 아니다 |
| 레인 게이트를 돌린다 | ① 커밋 ② 감독 허가(WORKFLOW 칸 6 «통합선 동시 회차») | `localci gate --base <base> --wait 3600` | `scripts/localci.sh` | `scripts/localci.sh` 를 바로 실행하기 — 훅 `localci-decl-guard` · `--base` 빼기 — 막는 것 없음 | 로그의 처음 실패한 줄을 읽는다 |
| 통합선에 착지한다 | ① 게이트 rc 0 ② 헌법이면 심사 적합(`AMENDMENT.md` §3 의 7) | `localci submit --base <base> --branch <내 가지> --ticket <T-번호>` 다음에 `localci run --base <base> --wait 3600`(백그라운드) | `scripts/localci.sh` | 통합선에 손으로 머지하기 — 막는 것 없음 | 통합선 상태의 막힘 줄을 읽는다 |
| 통합선 상태와 게이트 자리를 본다 | 없음 | `localci status --base <base>` | 필요 없음 | `--base` 없이 부르기 — 막는 것 없음 | 감독에게 알린다 |
| 낸 요청을 거두거나 멈추거나 다시 넣는다 | 먼저 통합선 상태에서 그 요청이 기다림 · 막힘 · 도는 중 가운데 무엇인지 본다 | 기다림 · 막힘이면 `localci withdraw --base <base> --id <요청id>`(낸 워크트리에서) · 도는 중이면 `localci abort --base <base> --id <요청id> --reason "<T-번호> <까닭>"` — 안 잼 · 막힌 것을 고쳤으면 `localci continue --base <base>` — 안 잼(요청id 는 상태 출력) | 필요 없음 | 큐 파일을 손으로 옮기기 — 막는 것 없음 · 이름으로 러너 죽이기 — 훅 `svt-killguard` | 감독에게 알린다 |
| 통합선이 막히거나 느린 까닭을 찾는다 | 없음 | `/local-cicd`(상황표에서 고른다) | 필요 없음 | 러너 로그만 보고 짐작하기 — 막는 것 없음 | 감독에게 티켓을 낸다 |
| 레인 미리보기를 띄운다(V1) | 포트는 3310 ~ 3319 가운데 빈 것(WORKFLOW 칸 15) | `localci with --kind web --wait 400 --serve-ready http://127.0.0.1:<포트>/blog/ --serve-cap 600 --serve-wait 90 -- npx astro dev --port <포트> --host 127.0.0.1`(백그라운드) | `astro.config.mjs` | `npm run dev` · `npx astro dev` 를 바로 치기 — 막는 것 없음(사람이 앱 미리보기로 띄우는 `.claude/launch.json` 은 걸리지 않는다) | 다음 빈 포트로 다시 띄운다 |
| 레인 미리보기를 확인하고 끈다 | 띄울 때 찍힌 pid 와 같은지 먼저 본다 | `npx astro dev status` 다음에 자기 것이면 `npx astro dev stop` | 필요 없음 | 이름으로 프로세스 죽이기 — 훅 `svt-killguard` | 남의 서버면 그대로 둔다 |
| 통합선 미리보기를 본다(V2) | 보기만이면 `http://localhost:3300/blog/` 를 연다(WORKFLOW 칸 15) | 서버가 있나 `localci server who` · 빌린 것 보기 `localci leases` · 빌리기 `localci lease` 는 지금 안 된다(rc 7 «기동 선언 없음») · 돌려주기 `localci return <대여 id>` — 안 잼 | 아직 없음(`scripts/localci.sh` 의 `localci_serve`) | 3300 에 손으로 띄우기 — 막는 것 없음 | V2 줄에 «못 함 · 까닭» 을 적는다 |
| 무거운 명령을 돌린다 | WORKFLOW 칸 13-2 | `machine-budget run --label <이름> --grade light --timeout 900 -- <명령>`(무거우면 `--grade` 를 뺀다 — 안 잼) | 필요 없음 | 감싸지 않고 돌리기 — 기계가 바쁠 때 `machine-budget` 의 훅이 막는다 | 줄을 선다 |
| 기계가 바쁜지 본다 | 없음 | `machine-budget status` | 필요 없음 | — | 감독에게 알린다 |
| 레인을 깨울 기계 자리를 받는다 | 세션을 깨우기 바로 앞 · WORKFLOW §감독 «깨움» | `machine-budget seat --for <깨울 세션 id> --by <내 세션 id> --wait 3600` | 필요 없음 | 여럿을 한꺼번에 깨우기 — 막는 것 없음 | 자리가 날 때까지 기다린다 |
| 내 차례와 티켓을 읽는다 | 없음 | `svts turn` · `svts show <T-번호>` · 조건으로 찾기 `svts ls state=open` | 필요 없음 | 옛 `svt` 쓰기 — 훅 `svts-legacy-block` | 스킬 `svt` 의 rc 진단을 본다 |
| 넘김 · 덧 · 막힘 · 완료를 적는다 | 칸은 WORKFLOW 칸 13 · §감독 §6 | `svts open` · `svts accept` · `svts note <T-번호> --text "<글>"` · `svts block` · `svts unblock` · `svts done` · `svts ready` · `svts close`(인자는 그 명령의 `--help` · 쓰는 법은 스킬 `svt`) | 필요 없음 | 앱 메시지로 일 넘기기 — 막는 것 없음 | 거절 글이 대는 칸을 고쳐 다시 친다 |
| 깨움을 기다린다 | «구독 거둠» 으로 켜진 자리는 이 행을 쓰지 않는다(C332) — 차례를 `svts turn` 으로 보고 턴을 끝낸다 · 그 밖은 백그라운드로 하나만 · 깨면 같은 턴에 다시 | `svts subscribe --wait 3600 --exec-nc` | 필요 없음 | 되풀이해 들여다보기 — 구독 없이 멈추면 훅 `svts-subscribe-guard` 가 막는다 | 다시 건다 |
| 명부 · 구독 · 쥔 티켓을 점호로 대조한다 | 감독만 · WORKFLOW §감독 §4-2 | `svts qry rollcall` | 필요 없음 | 앱 세션 목록을 눈으로 세기 — 막는 것 없음 | 못 잰 칸을 «안 잼» 으로 적는다 |
| 명부의 자리를 본다 | 없음 | `svts roster ls` | 필요 없음 | 앱 세션 목록으로 짐작하기 — 막는 것 없음 | 감독에게 알린다 |
| 명부의 자리를 닫는다 | 감독만 · 까닭 값은 canon `WORKTREE.md` §5 규칙 4 | `svts roster close "<자리>" --why landed` · 넣을 커밋이 없던 일이면 `--no-commit "<가지> · 통합선 밖 커밋 0 · 산출 <자리>"` 를 더한다 — 안 잼 | 필요 없음 | — | 사람 확인 티켓을 연다 |
| 일을 레인으로 나누고 지켜본다 | 감독만 · WORKFLOW §감독 | `/supervisor-flow` — 안 잼 | `docs/constitution/WORKFLOW.md` | — | 민원과에 티켓으로 묻는다 |
| 코드 변경 한 건을 단계대로 한다 | 맡은 레인만 · WORKFLOW 칸 2-2 | `/business-flow` — 안 잼 | `docs/constitution/WORKFLOW.md` | 단계를 건너뛰고 코드부터 고치기 — 막는 것 없음 | 감독에게 티켓을 낸다 |
| 블로그 방문 자료를 본다 | 사용자가 시킨 질문만(§8 «부르는 때») · 로그인은 사람 | `data-pass ga-visits --app blog`(기간 등은 `data-pass ga-visits --help`) — 안 잼 | §8 «선언» 줄 · 도구 설정 장 | 손 `bq` — 막는 것 없음 | `data-pass status --json` 으로 로그인을 본다 |
| 배포와 PR 검사 기록을 본다 | 없음 | `gh run list --repo Cati-time/blog --limit 3` · 로그는 `gh run view <id> --log` — 로그 명령은 안 잼 | `.github/workflows/` | — | `gh` 가 없으면 공개 페이지를 열어 본다 |
| 지침 파일(`CLAUDE.md` · `AGENTS.md`)을 잰다 | 상설 헌법 개정 레인 · 지침 파일을 고친 커밋 뒤 | `machine-budget run --label claude-md-check --grade light --timeout 600 -- claude-md-check --repo <워크트리 절대 경로>` | `CLAUDE.md` | — | 실패한 항목이 대는 줄을 고치고 다시 잰다 |
| 저장소 설정을 본다 | 없음 | `gh api repos/Cati-time/blog` | 필요 없음 | — | 감독에게 알린다 |
| 저장소 설정을 바꾼다 | 바꾸기 전 사용자 확인(§7) | 바꾸는 꼴은 `docs/claude-management.md` — 안 잼 | 필요 없음 | 묻지 않고 바꾸기 — 막는 것 없음 | 사용자에게 바꿀 값 한 줄을 보인다 |
| 배포 알림에 실릴 주소를 미리 본다 | `npm run build` 를 먼저 | `node scripts/indexnow/submit.mjs plan --dist dist` | `scripts/indexnow/submit.mjs` | 손으로 알림을 보내기(보내는 것은 GitHub Actions 만) — 막는 것 없음 | 출력이 대는 글을 고친다 |
| 새 의존을 들인다 | WORKFLOW 칸 13-2 · 자기 워크트리에서 | `npm install --save-exact <이름>@<판>` 다음에 `npm audit` — 안 잼 | `package.json` · `package-lock.json` | 메인 클론에 설치하기 — 막는 것 없음 | 감독에게 티켓을 낸다 |
| 워크트리 폴더를 지운다 | 감독만 · 사용자 승인 또는 예외 셋(WORKFLOW 칸 6) | `git worktree remove <폴더 전체 경로>`(`--force` 를 붙이지 않는다) — 안 잼 | 필요 없음 | `--force` · `rm -r` 로 지우기 — 훅 `tunnel-guard` 가 사용자에게 묻는다 | 남기고 까닭을 적는다 |
| 기계를 처음 준비한다 | 사람 · 저장소를 처음 받은 때 | `./scripts/setup.sh` — 안 잼 | `scripts/setup.sh` · `.nvmrc` | — | `README.md` 표의 없는 것부터 깐다 |

### 10-1. 후보와 처분

기준 ref = `main-cicd`@bad0f9c(2027-01-01). 후보를 뽑는 글은 ADR-0023 «도구 표의 후보를 뽑은 명령» 에 그대로 있다. 처분 안 된 것 0.

| 후보 | 수 | 행 | 뺌 — 까닭 |
| --- | --- | --- | --- |
| ㉮ 추적된 실행 진입점(`package.json` 스크립트 · `scripts/` · 워크플로 · 앱 실행 선언 · 저장소 스킬) | 40 — 양성 대조: `scripts/localci.sh` 가 든다 | 29 — 스크립트 `new` · `import` · `build` · `check:tokens` · `check:posts` · `check:wording` · `check:seo` / 스킬 다섯 / 워크플로 둘 / `localci.sh` · `setup.sh` · `new-post.mjs` · `import-doc.mjs` · `check-posts.mjs` · `check-seo.mjs` · `check-tokens.mjs` · `check-wording.mjs` · `make-charts.mjs` · `make-og.mjs` · `submit.mjs` · `svg-overlap.mjs` · `review-rounds.mjs` · `wording-decision.sh` · `test-guards.sh` | 11 — 서버를 바로 띄우는 길이라 표의 «쓰지 않는 길»: `dev` · `start` · `preview` / `build` 가 안에서 부름: `check` / 다른 명령의 입구: `astro` / 게이트나 짝 시험이 안에서 부름: `base-url.sh` · `docs-glob.sh` · `layer.sh` · `localci-range.test.sh` · `submit.test.mjs` / 사람이 앱에서 띄움: `launch.json` |
| ㉯ 헌법 문서와 `CLAUDE.md` · `AGENTS.md` 에 명령 꼴로 적힌 이름 | 55 — 양성 대조: `svts qry` 가 든다 | 32 — `localci` 일곱 · `svts` 여섯 · `npm run` 다섯(`build` · `check:*` · `check:wording` · `import` · `new`) · 스킬 여섯(`blog-*` 다섯 · `data-pass`) · `machine-budget` 둘 · `gh` 둘 · `data-pass` · `astro dev` · `git worktree` · `node scripts/check-tokens.mjs` | 23 — 어느 기계에나 있는 기본 명령: `git -c` · `grep` · `log` · `ls-files` · `ls-tree` · `merge-base` · `rev-list` · `rev-parse` · `switch` 와 `find` · `grep` · `ls` · `rm` / 재는 명령: `node -v` · `npm -v` · `npm ls` / 빌드나 준비가 안에서 부름: `npm ci` · `npm run check` · `astro check` · `astro build` / 쓰지 않는 길: `bq` / 이 저장소의 명령이 아님: `/blog-dev`(앱 실행 선언의 이름) · `/supervisor-open`(감독이 이미 서 있다) |
| ㉰ 기계 전제와 환경 정본의 자원 | 9 — 기계 전제 다섯(`README.md` «이 저장소에서 일하기 전에») · 공유 자원 넷(WORKFLOW 칸 15) | 8 | 1 — 기기 · 배포 자리 · 공유 시나리오 서버: 이 저장소에 없다 |
| ㉱ 세션 둘 이상이 실제로 친 도구 | 56 — 앞 14 일 · 블로그 세션 기록 · 출력 첫 줄 «2026-12-18T03:18:17Z 부터 · 도구 호출 6444 · 후보 56(세션 2 이상)» | 47 | 9 — 셈 도구의 잡음: `null` / 일회용 스크립트: `mut.py` / 기본 읽기 도구: `pdftotext` / 드물게 쓰는 티켓 덧 명령이라 `svts --help` 가 갖는다: `svts ack` · `done-when` · `report` · `rewait` / 지금 도구에 없는 이름이라 쳐도 안 된다: `svts read` · `svts respond` |

㉯ 를 다시 뽑음(2027-01-01 · ADR-0025 — `CLAUDE.md` 를 더하고, 표 자신이 세어지지 않게 이 절을 뺌): 51. 새 이름 다섯 가운데 `law find` 는 행이 있고, `git diff` · `git merge` · `git merge-tree` · `git status` 는 어느 기계에나 있는 기본 명령이라 뺀다. 사라진 이름 아홉은 이 표로 옮겨 온 것이다. 처분 안 된 것 0.

### 10-2. 지키는 법

- **옮긴 줄의 가름**: 명령을 치라고 정하던 줄은 이 표로 옮기고 그 자리에는 행 이름을 둔다. 누가 언제 하나를 정하면서 도구 이름만 부르는 줄 · 집행과 증거 줄 · 완료 기준의 검사 이름(WORKFLOW 칸 5) · `README.md` 의 재는 명령은 그대로 두었다.
- **행을 더하고 고치는 때**: 표에도 «뺌» 에도 없는 도구를 쓰게 되면 허가된 일은 잇고, 행을 더하는 청을 상설 헌법 개정 레인에 티켓으로 낸다(그 레인이면 직접 더한다). 저장소의 명령을 더하거나 바꾸거나 지우는 커밋은 같은 커밋에서 이 표의 행을 고친다.
- **막는 것 없는 길로 간 것을 보면**(심사 · 점호 · 세션 기록): 먼저 그 할 일의 행이 있는지 본다. 없으면 행부터 더하고 그 전에는 막지 않는다. 행이 있는데도 갔으면 막는 것을 청한다(저장소 가드는 상설 헌법 개정 레인 · 전역 훅은 감독을 거쳐 tool). 간 것을 본 적이 없으면 새로 만들지 않는다. 되돌릴 수 없는 길과 실환경에 닿는 길은 본 적이 없어도 청한다.
- **집행**: `gate` — 법제처 심사와 판 올림 감수가 후보를 다시 뽑아 처분 안 된 것을 세고, 행의 명령과 선언 파일이 실재하는지 본다(까닭: 무엇을 직접 치는지와 같은 일인지는 뜻을 읽어야 안다). 후보를 뽑아 처분 0 을 재는 가드는 **집행 대기**(§5 간극).
