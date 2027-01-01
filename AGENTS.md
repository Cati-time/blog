# Cati time Tech Blog — 일하는 세션의 길잡이

> **헌법이 먼저다**: 이 저장소는 canon 의 인스턴스다(판 = `docs/constitution/CANON_VERSION`). 규범은 `docs/constitution/` 의 `RULES.md`(코드 · 글) · `WORKFLOW.md`(흐름) · `AMENDMENT.md`(개정)에 있고, 이 파일과 겹치면 헌법이 이긴다. `CLAUDE.md` 는 이 파일의 심링크라 따로 고치지 않는다 — `AMENDMENT.md` §3 의 6

저장소 `Cati-time/blog` · 사이트 `https://cati-time.github.io/blog/` · 설정과 절차 [docs/claude-management.md](docs/claude-management.md) · 팀원용 글쓰기 [WRITING_GUIDE.md](WRITING_GUIDE.md)

## 블로그 운영 규칙

- 헌법은 단독으로 고치지 않고 개정 절차로 고친다 — `AMENDMENT.md` §3
- 레인 가지에서 일하고, 로컬 CI 가 초록일 때 통합선에 착지한다 — WORKFLOW 칸 6
- 도구를 쓰기 전에 [RULES «도구 쓰는 길»](docs/constitution/RULES.md#10-도구-쓰는-길) 을 먼저 읽는다 — RULES §10
- `main` 머지와 push(= 공개 배포)는 하지 않고, 사용자에게 하자고 말하지도 않는다. 착지하면 감독에게 착지한 가지와 sha 를 보고한다 — WORKFLOW §감독 «`main` 알림»
- 끝났다고 말하기 전에 그 일의 완료 기준을 맞춘다 — WORKFLOW 칸 5
- 커밋 메시지는 접두어로 시작한다: `post:` 새 글 · 발행 / `edit:` 글 수정 / `fix:` 버그 / `style:` 디자인 / `config:` 설정 / `chore:` 의존성 · 도구 / `docs(constitution):` 헌법 — 정본(이 줄)
- 저장소 설정은 바꾸기 전에 사용자에게 확인한다 — RULES §7

### 글

- 새 글은 초안으로 만들고, 사용자가 «발행» 이라고 할 때만 공개로 바꾼다 — R-BLOG-DRAFT · 명령은 RULES §10
- 취재해서 쓰는 글은 루트 플로우대로 쓴다 — WORKFLOW 칸 2-1 · 스킬 `blog-compose`
- 받은 문서는 본문을 그대로 옮긴다 — R-BLOG-VERBATIM · 스킬 `blog-write`
- 분류는 `site.config.mjs` 의 값만 쓰고, 애매하면 사용자에게 묻는다 — R-BLOG-TAXONOMY
- 용어는 용어집의 대표 이름을 쓴다 — R-BLOG-WORDING · 스킬 `blog-wording`
- AI 티는 서브에이전트가 고치고 본체가 판정한다 — WORKFLOW 칸 2-1 «문장 검수 세 회차» · 스킬 `blog-humanize`
- 독자가 검색하는 말로 쓰고, 초안을 점검한다 — R-BLOG-SEO · 스킬 `blog-seo`
- 발행한 글마다 묻지 않아도 검색 노출을 점검한다 — WORKFLOW 칸 2-1 «검색 노출 점검»
- 숫자는 실측만 쓴다 — R-BLOG-FACTS
- 인용은 뜻이 같을 때만 쓰고 원문을 확인받는다 — R-BLOG-QUOTES
- 팀원 · 프로젝트 정보는 받은 그대로 쓴다 — R-BLOG-REAL-PEOPLE
- 비밀값 · 내부 주소를 글 · 파일 · 채팅에 남기지 않는다 — R-BLOG-PUBLIC-SAFE

### 코드

- dev 서버는 직접 띄우지 않고 로컬 CI 큐로 띄운다 — WORKFLOW 칸 15 V1
- 링크와 자원 경로는 `BASE_URL` 로 만든다 — R-BLOG-BASE-URL
- 스타일은 토큰으로만 쓴다 — R-BLOG-TOKENS
- 다크 모드를 넣지 않는다 — RULES §5 «지향»
- 코드를 바꾸면 그 기능의 BF 산출물도 확인한다 — R-BLOG-BF-SYNC
- Astro 를 고치기 전에 그 주제의 공식 안내를 읽는다: [라우팅](https://docs.astro.build/en/guides/routing/) · [컴포넌트](https://docs.astro.build/en/basics/astro-components/) · [프레임워크 컴포넌트](https://docs.astro.build/en/guides/framework-components/) · [콘텐츠](https://docs.astro.build/en/guides/content-collections/) · [스타일](https://docs.astro.build/en/guides/styling/) · [다국어](https://docs.astro.build/en/guides/internationalization/) — 정본(이 줄)
