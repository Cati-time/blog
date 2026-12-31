# 글 검사 — 도메인 정의서

> canon C328 · 남는 정본. 처음 쓴 BF = T-011061.

1. **주인인 것**: 공개 글을 배포하기 전에 막을 것(오류)과 고치면 좋은 것(경고)을 가르는 일.
2. **용어**: 오류 = 빌드를 막는다(P1 ~ P5) · 경고 = 알리기만 한다(W1 ~ W8) · 절대 링크 = `/` 로 시작하는 링크.
3. **업무 규칙**(이 BF 가 닿은 것만)

| 규칙 | 코드 자리 | 시나리오(`scripts/check-posts/BDD.md`) |
| --- | --- | --- |
| 마크다운 링크는 글 · 태그 · 대분류, `href` 는 글 · 태그로 가는 절대 링크에 `/blog` 가 빠지면 경고한다 | `scripts/check-posts.mjs` W7 | S1 · S2 |
| 대분류 이름은 메뉴 목록에서 읽는다 | `scripts/check-posts.mjs` 의 `CATEGORIES` | S1 |

4. **공개 면**: `npm run check:posts [slug …]` — 끝값 0 통과 · 1 오류 있음 · 2 검사할 글 없음.
5. **받는 것**: `src/content/blog` 의 글 파일 · 메뉴 목록(`site.config.mjs`).
6. **주인 아닌 것과 그 주인**: 분류 값이 맞는지 = 콘텐츠 스키마(`src/content.config.ts`) · 용어 = `check-wording` · 검색 노출 = `check-seo`.
