<!-- claude-md-spec: repo 1 — 규격: harness canon «지침 파일 규격» · 고칠 때는 이 레포의 헌법 개정 절차로. 전역 규칙을 여기 다시 적지 않는다. -->
# Cati time Tech Blog — web · 팀의 기술 글을 공개하는 정적 사이트(Astro · GitHub Pages)

## R1. 헌법 — 먼저 읽는다
- 코드와 글의 규범은 [`RULES.md`](docs/constitution/RULES.md), 일하는 흐름은 [`WORKFLOW.md`](docs/constitution/WORKFLOW.md) 에 있다. 이 파일과 겹치면 헌법이 이긴다. 조문은 `law find <낱말>` 로 찾는다.
- 도구를 쓰기 전에 [`RULES.md` «도구 쓰는 길»](docs/constitution/RULES.md#10-도구-쓰는-길) 을 먼저 읽는다 — RULES §10
- 헌법은 단독으로 고치지 않고 개정 절차로 고친다 — [`AMENDMENT.md` §3](docs/constitution/AMENDMENT.md)
- 구현하는 판은 [`CANON_VERSION`](docs/constitution/CANON_VERSION), 결정 기록은 [`docs/adr/`](docs/adr/) 에 있다.

## R2. 이 레포의 하드룰 · 일의 성격
- 레인 가지에서 일하고, 로컬 CI 가 초록일 때 통합선에 착지한다 — [`WORKFLOW.md` 칸 6](docs/constitution/WORKFLOW.md)
- 취재해서 쓰는 글은 루트 플로우대로 쓴다 — [`WORKFLOW.md` 칸 2-1](docs/constitution/WORKFLOW.md) · 스킬 `blog-compose`
- 커밋 메시지는 접두어로 시작한다: `post:` 새 글 · 발행 / `edit:` 글 수정 / `fix:` 버그 / `style:` 디자인 / `config:` 설정 / `chore:` 의존성 · 도구 / `docs(constitution):` 헌법 — 정본(이 줄)
- 글(분류 · 용어 · AI 티 · 검색)이나 코드(링크 · 스타일 · Astro)를 쓰거나 고치거나 발행하기 전에 그 규약을 끝까지 읽는다 — [`AGENTS.md`](AGENTS.md)
- 비밀값 · 내부 주소를 글 · 파일 · 채팅에 남기지 않는다 — [`RULES.md` R-BLOG-PUBLIC-SAFE](docs/constitution/RULES.md)
- 새 글은 초안으로 만들고, 사용자가 «발행» 이라고 할 때만 공개로 바꾼다 — [`RULES.md` R-BLOG-DRAFT](docs/constitution/RULES.md)
- 받은 문서는 본문을 그대로 옮긴다 — [`RULES.md` R-BLOG-VERBATIM](docs/constitution/RULES.md) · 스킬 `blog-write`
- 숫자는 실측만 쓴다 — [`RULES.md` R-BLOG-FACTS](docs/constitution/RULES.md)
- 인용은 뜻이 같을 때만 쓰고 원문을 확인받는다 — [`RULES.md` R-BLOG-QUOTES](docs/constitution/RULES.md)
- 팀원 · 프로젝트 정보는 받은 그대로 쓴다 — [`RULES.md` R-BLOG-REAL-PEOPLE](docs/constitution/RULES.md)

## R3. 게이트
- 끝났다고 말하기 전에 그 일의 완료 기준을 맞춘다 — [`WORKFLOW.md` 칸 5](docs/constitution/WORKFLOW.md)
- 게이트 명령은 «도구 쓰는 길» 표에서 찾고, 판정은 그 명령이 찍은 줄과 rc 로 읽는다 — [`RULES.md` §10](docs/constitution/RULES.md#10-도구-쓰는-길)

## R4. 이 레포의 값
- BF 대상 폴더: `src/` 아래 바꾸는 층 폴더 하나, 또는 `scripts/` 의 하위 단위 하나 — [`WORKFLOW.md` 칸 3](docs/constitution/WORKFLOW.md)
- V1 환경 정본: `astro.config.mjs` 와 `site.config.mjs` · 사전 상태 준비: 해당 없음(상태 없는 정적 빌드)
- V2 포트: 3300 — [`WORKFLOW.md` 칸 15](docs/constitution/WORKFLOW.md)
- V3 배포 뒤 확인 길: 공개 주소 `https://cati-time.github.io/blog/` 의 그 페이지 · `https://cati-time.github.io/blog/llms.txt` · 사이트맵 — [`WORKFLOW.md` 칸 15](docs/constitution/WORKFLOW.md)
- 배포 건의 대상: 해당 없음 — 건의하지 않는다([`WORKFLOW.md` 칸 13](docs/constitution/WORKFLOW.md))
- 다른 서비스 주소의 자리: 해당 없음(부르는 서비스 없음)

## R5. 사람 몫
- `main` 머지와 push(= 공개 배포) — 사용자. 세션은 하지 않고, 사용자에게 하자고 말하지도 않는다. 착지하면 감독에게 착지한 가지와 sha 를 보고한다 — [`WORKFLOW.md` §감독 «`main` 알림»](docs/constitution/WORKFLOW.md)
- 저장소 설정 — 바꾸기 전에 사용자에게 확인한다 — [`RULES.md` §7](docs/constitution/RULES.md)

## R6. 지도
| 무엇 | 어디 |
|---|---|
| 글 · 코드 규약 | [`AGENTS.md`](AGENTS.md) |
| 저장소 설정과 절차 | [`docs/claude-management.md`](docs/claude-management.md) |
| 팀원용 글쓰기 안내 | [`WRITING_GUIDE.md`](WRITING_GUIDE.md) |
| 검색 노출의 정본 | [`docs/domain/search.md`](docs/domain/search.md) |
