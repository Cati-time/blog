# Cati time Tech Blog — 글 · 코드 규약

> **헌법이 먼저다**: 이 저장소는 canon 의 인스턴스다(판 = `docs/constitution/CANON_VERSION`). 규범은 `docs/constitution/` 의 `RULES.md`(코드 · 글) · `WORKFLOW.md`(흐름) · `AMENDMENT.md`(개정)에 있고, 이 파일과 겹치면 헌법이 이긴다. 하드룰 · 사람 몫 · 이 저장소의 값은 [CLAUDE.md](CLAUDE.md) 에 있으니 그것을 먼저 읽는다 — `AMENDMENT.md` §3 의 6

저장소 `Cati-time/blog` · 사이트 `https://cati-time.github.io/blog/` · 설정과 절차 [docs/claude-management.md](docs/claude-management.md) · 팀원용 글쓰기 [WRITING_GUIDE.md](WRITING_GUIDE.md)

## 도구

- 도구를 쓰기 전에 [RULES «도구 쓰는 길»](docs/constitution/RULES.md#10-도구-쓰는-길) 을 먼저 읽는다 — RULES §10

## 글

- 분류는 `site.config.mjs` 의 값만 쓰고, 애매하면 사용자에게 묻는다 — R-BLOG-TAXONOMY
- 용어는 용어집의 대표 이름을 쓴다 — R-BLOG-WORDING · 스킬 `blog-wording`
- AI 티는 서브에이전트가 고치고 본체가 판정한다 — WORKFLOW 칸 2-1 «문장 검수 세 회차» · 스킬 `blog-humanize`
- 독자가 검색하는 말로 쓰고, 초안을 점검한다 — R-BLOG-SEO · 스킬 `blog-seo`
- 발행한 글마다 묻지 않아도 검색 노출을 점검한다 — WORKFLOW 칸 2-1 «검색 노출 점검»

## 코드

- dev 서버는 직접 띄우지 않고 CI/CD 시스템의 큐로 띄운다 — WORKFLOW 칸 15 V1
- 링크와 자원 경로는 `BASE_URL` 로 만든다 — R-BLOG-BASE-URL
- 스타일은 토큰으로만 쓴다 — R-BLOG-TOKENS
- 다크 모드를 넣지 않는다 — RULES §5 «지향»
- 코드를 바꾸면 그 기능의 BF 산출물도 확인한다 — R-BLOG-BF-SYNC
- Astro 를 고치기 전에 그 주제의 공식 안내를 읽는다: [라우팅](https://docs.astro.build/en/guides/routing/) · [컴포넌트](https://docs.astro.build/en/basics/astro-components/) · [프레임워크 컴포넌트](https://docs.astro.build/en/guides/framework-components/) · [콘텐츠](https://docs.astro.build/en/guides/content-collections/) · [스타일](https://docs.astro.build/en/guides/styling/) · [다국어](https://docs.astro.build/en/guides/internationalization/) — 정본(이 줄)
