# 검색 · AI 전달 점검 — 도메인 정의서

> canon C328 · 남는 정본. 처음 쓴 BF = T-013740 · 더한 BF = T-013797(첫 화면의 글 링크) · T-013859(받은 문서) · T-013909(코드 예시) · T-014289(시험표 줄).

1. **주인인 것**: 발행한 글이 검색엔진과 AI 에 제대로 전달되는지 가르는 일. 원문과 빌드 결과를 본다.
2. **용어**: 오류 = 게이트를 막는다 · 경고 = 전체 점검에서는 알리기만 하고 초안 점검(`--strict`)에서는 막는다 · 원문 = AI 에게 주는 `posts/<slug>.md` 와 `llms-full.txt`.
3. **업무 규칙**(이 BF 가 닿은 것만)

| 규칙 | 코드 자리 | 시나리오(`src/lib/BDD.md`) |
| --- | --- | --- |
| 원문의 링크 가운데 우리 사이트로 가는 것은 모두 있는 파일로 간다. 그림과 코드 안 예시는 보지 않는다 | `scripts/check-seo.mjs` 의 원문 링크 항목 | S11 ~ S13 · S15 |
| 글 페이지에서 다른 글로 가는 링크는 원문에서도 전체 주소로 나간다(글마다 수를 견준다) | 〃 | S11 · S12 |
| 셀 원문이나 링크가 없으면 통과가 아니다 | 〃 | S14 |
| 첫 화면에 공개한 글마다 링크가 하나 있고, 없는 주소로 가는 링크가 없다. 사이트맵의 첫 화면과 글 목록의 수정일이 가장 늦은 글 날짜와 같다 | `scripts/check-seo.mjs` 의 첫 화면 항목 | `src/components/BDD.md` S7 |
| 본문 첫 줄이 `<!-- site-keyword-skip: 받은 문서 — … -->` 인 글은 본문이나 제목을 고쳐야 풀리는 경고(요약 절 · 제목 길이와 되풀이 · 핵심 키워드)를 건너뛰고, 건너뛴 것을 출력에 적는다. 오류와 설명 · 태그 · alt 경고는 그대로다. 다른 자리나 다른 문구의 표지는 전처럼 핵심 키워드만 건너뛴다 | `scripts/check-seo.mjs` `isReceived` · `checkSource` | — (짝 시험 `rv` 표본 · `scripts/guards/test-guards.sh`) |
| 코드(펜스 · 들여쓴 코드 · 한 줄 인라인) 안의 글 링크와 그림은 문법 예시라 보지 않는다. 코드가 아닌 들여쓰기는 그대로 본다 | `scripts/check-seo.mjs` `checkSource` · 초안 점검 · `src/lib/markdown-code.mjs` | — (짝 시험 `code` 표본 · `scripts/guards/test-guards.sh`) |
| 슬러그를 주고 부르면 그 글의 줄이 노출 시험표에 하나 있고 질문 둘이 찼는지 본다. 없거나 둘 이상이거나 비었으면 고칠 자리와 꼴을 경고로 알리고, 시험표를 못 찾으면 오류다. 받은 문서도 본다. 슬러그 없는 전체 점검은 시험표를 보지 않는다 | `scripts/check-seo.mjs` `readExposure` · `checkExposure` | `scripts/check-seo/BDD.md` S1 ~ S16 |

4. **공개 면**: `npm run check:seo`(전체 · 빌드 뒤) · `-- <slug …> [--strict]`(초안) · `-- --raw-links <dist>`(원문 링크만) — 끝값 0 통과 · 1 오류 있음(`--strict` 면 경고도) · 2 `dist` 없음.
5. **받는 것**: `src/content/blog` 의 글 · 빌드 결과 `dist` · 사이트 주소와 핵심 키워드(`site.config.mjs`) · 코드 가리기(`src/lib/markdown-code.mjs`) · 노출 시험표(`docs/domain/search.md`).
6. **주인 아닌 것과 그 주인**: 원문을 만드는 일 = `docs/domain/posts.md` · 글의 형식 = `docs/domain/check-posts.md` · 용어 = `check-wording` · 시험표의 질문과 잰 값 = `docs/domain/search.md`.
