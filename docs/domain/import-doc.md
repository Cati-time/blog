# 문서 가져오기 — 도메인 정의서

> canon C328 · 남는 정본. 처음 쓴 BF = T-011729.

1. **주인인 것**: 받은 문서(Markdown · HTML)를 내용은 그대로 두고 스타일만 걷어 초안 글로 만드는 일과, 그 결과와 다음 할 일을 알리는 일.
2. **용어**: 껍데기 태그 = 뜻이 없고 모양만 내는 태그 · 본문 대조 = 원본과 결과의 글자가 같은 순서인지 견주는 것 · 띄운 서버 = 지금 떠 있는 미리보기 서버. 포트는 뜰 때 정해진다.
3. **업무 규칙**

| 규칙 | 코드 자리 | 시나리오(`scripts/import-doc/BDD.md`) |
| --- | --- | --- |
| 가져온 글은 늘 초안이다 | `scripts/import-doc.mjs` frontmatter | — (이 BF 가 닿지 않음) |
| 본문이 원본과 다르면 끝값 3 으로 알린다 | `scripts/import-doc.mjs` 마지막 줄 | — (이 BF 가 닿지 않음) |
| 미리보기 안내는 포트를 짐작하지 않는다 | `scripts/import-doc.mjs` 끝 안내 | S1 · S2 |

4. **공개 면**: `npm run import -- <문서> --slug … --category … --platform …`.
5. **받는 것**: 원본 문서와 그 옆 이미지 · 메뉴 목록(`site.config.mjs`).
6. **주인 아닌 것과 그 주인**: 서버를 띄우고 포트를 정하는 일 = `npm run dev`(Astro) · 앱 미리보기 = `.claude/launch.json` · 레인 미리보기 = 로컬 CI(WORKFLOW 칸 15) · 글 검사 = `scripts/check-posts.mjs`.
