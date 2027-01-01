# ADR-0011: 문서만 회차 판별을 기본 꼴로 — `*.md` + 예외 `src/*` · `public/*`

- **상태**: 채택 — 법제처 T-009875 적합(심사 `c08a9d8`) · 사용자 합의 불요(canon 칸 13 MUST 에 맞춤 · 새 정책 0) · 착지 main-cicd@a9cc929
- **날짜**: 2026-12-22
- **범위**: WORKFLOW(칸 13-1) · 레포 선언 `scripts/localci.sh` · 짝 가드 `scripts/guards/docs-glob.sh` · 짝 시험 `scripts/guards/test-guards.sh`
- **관련**: 레인 티켓 T-009862 · 민원과 남김 T-009449 · ADR-0002(이 ADR 이 그 «안 A» 를 갈음) · localci `2a08fba`(T-002765 · 법제처 T-003813) · CHANGELOG 2026-12-22

## Context — 발단

- 설치 때(ADR-0002) 러너는 예외 목록을 줄마다 정확한 경로로만 맞췄다(`grep -xF`). 글 61 개를 다 적고 새 글마다 고쳐야 해서, 기본 `*.md` 대신 문서 쪽을 좁게 적었다 — `LOCALCI_DOCS_GLOB='docs/*.md readme.md writing_guide.md agents.md claude.md .claude/*.md'`(`docs/adr/workflow/ADR-0002-install-audit-fixes.md`@e47db5b:24 «문서 판별 패턴을 좁힌다» · :25 «글 61 개를 다 적고»).
- 그 까닭이 없어졌다. 지금 러너는 예외를 정확히 또는 패턴으로 맞춘다(`~/.claude/bin/localci` `docs_excluded` «MUT:docs-exclude-glob»). 민원과가 T-009449 로 «다음에 이 줄이 일할 때 기본 꼴로 맞춘다» 를 남겼다.
- 실측(2026-12-22 · `docs/constitution`@e47db5b): 추적 `.md` 중 옛 좁힌 목록 밖이면서 `src/` · `public/` 밖인 파일은 0 이다(`git ls-files` 셈). 그래서 바꿔도 지금 파일의 판별은 같고(문서 34 · 빌드 입력 0) 선언 꼴만 canon 기본으로 돌아온다.

## 논의된 대안 (Options)

| 안 | 내용 | 장점 | 단점 | 판정 |
|---|---|---|---|---|
| A | `LOCALCI_DOCS_GLOB` 를 지우고(러너 기본 `*.md`) `LOCALCI_DOCS_EXCLUDE` 에 `src/*` · `public/*` 를 한 줄에 하나 | canon 기본 꼴 · 형제 레포와 같은 꼴 · 새 안내 문서가 저절로 문서로 잡힌다 | 예외 줄이 빠지면 글이 문서로 새어 나간다 — 짝 가드가 잡는다 | **채택** |
| B | 좁힌 GLOB 를 그대로 둔다 | 바꿀 것 0 | 까닭이 사라진 레포 고유 꼴을 남긴다 · 뿌리에 새 안내 `.md` 를 두면 전수 빌드로 돈다 | 기각 — T-009449 «선언이 기본 꼴이다» |
| C | `LOCALCI_DOCS_GLOB='*.md'` 를 적고 예외를 더한다 | 판별 패턴이 선언에 보인다 | 기본값을 되풀이해 적는 줄 하나 — 러너 기본이 바뀌어도 따라가지 않는다 | 기각 — 기본값은 적지 않는다 |

## 토론 히스토리

- **민원과**(T-009449): localci 가 예외 패턴을 받게 되었으니 좁힘을 거두고 기본 `*.md` + `LOCALCI_DOCS_EXCLUDE='src/*' · 'public/*'`(한 줄에 하나)로 — 급하지 않음 · 이 일만으로 줄을 깨우지 않음.
- **감독**(T-009862): 글 작업(T-009858)으로 줄이 깨어 이 레인에 넘김 · 헌법(WORKFLOW 칸 13-1)이 값을 적고 있어 AMENDMENT 절차 · 법제처 적합 뒤 착지.
- **레인**: 선언 파일을 source 해 값을 읽던 첫 판이 훅(«레포 선언 파일을 source 하지 않는다»)에 막혔다 → 짝 가드를 글자 읽기(`sed` · `awk`)로 바꿨다. 러너의 판별 함수 둘(`docs_excluded` · `docs_names_ok`)을 그대로 꺼내 판별 시험을 했다(아래).
- **합의 지점**: 안 A.

## Decision — 결정

1. `scripts/localci.sh`: `LOCALCI_DOCS_GLOB` 줄을 지우고 `LOCALCI_DOCS_EXCLUDE='src/*` · `public/*'`(한 줄에 하나)를 둔다.
2. 짝 가드 `docs-glob.sh`: 러너와 같은 판별(GLOB 없으면 `*.md` · 예외를 원래 대소문자 경로에 정확히 또는 패턴으로)로 잰다 — 선언은 source 하지 않고 글자로 읽는다. 짝 시험 넷: 예외 없음 → 1 · 예외에서 `src/*` 빠짐 → 1 · 대소문자 어긋난 `SRC/…md` → 1 · 기본 선언으로 `docs` · `README` · 글 · `public` md → 0.
3. WORKFLOW 칸 13-1: «문서만» 행 · «그 밖 전부» 행 · 판별 설명 줄 · 짝 가드 줄을 위 꼴로.

## Consequences — 영향

- 판별 시험(러너 함수 그대로 · 이 선언 값): 글 md 만 → 빌드 돎(전수) · 글 md + 그림 → 전수 · docs md 만 → 문서(가드만) · 뿌리 안내 md → 문서 · `.claude` 스킬 md → 문서 · public md → 전수 · docs md + 스크립트 → 전수.
- 대소문자: 러너는 GLOB 를 소문자 경로에, 예외를 원래 경로에 맞춘다 — `SRC/…md` 같은 경로는 예외를 지나 문서로 판별된다. 이 저장소에 그런 경로는 0 이고(실측), 생기면 짝 가드가 rc 25 로 막는다.
- 되돌리는 비용: 선언 두 줄 · 가드 몇 줄 · 표 줄 넷 — 낮다.
- **반영 대상**: `scripts/localci.sh` · `scripts/guards/docs-glob.sh` · `scripts/guards/test-guards.sh` · `WORKFLOW.md`(칸 13-1) · `CHANGELOG.md`(한 줄) · ADR-0002 상태 줄(«안 A 는 ADR-0011 로 갈음» — 상태 줄만 바꾸는 기록). `AMENDMENT.md` · `AGENTS.md` 는 바뀌지 않는다.
