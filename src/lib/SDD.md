# 글 목록 · 주소 — SDD

> refactor «single-entry»(T-011061). 옮김 · 바뀜 대조다. `API.md` 는 해당 없음 — 정적 사이트라 바깥이 부르는 면이 없다(RULES §4).

## 설계 칸

| 칸 | 지금 | 바꾼 뒤 | 바깥에서 보이는 차이 |
| --- | --- | --- | --- |
| D1 `getPosts` | 인자 없음. 개발 서버면 초안도 준다 | `getPosts({ drafts })`. 기본 매개변수로 받고 기본값은 개발 서버 여부다 | 없음 |
| D2 초안을 빼는 세 페이지 | 받은 뒤 초안을 다시 거름 | `getPosts({ drafts: false })` | 없음(개발 서버에서도 초안이 빠지는 것까지 같다) |
| D3 `postUrl` | 경로 `/blog/posts/<id>/` | 그대로 | 없음 |
| D4 `postMdUrl` | `llms.ts` 안에 전체 주소로 있음 | `posts.ts` 로 옮기고 경로를 준다 | 없음 |
| D5 `llms.ts` 의 주소 | 사이트 뿌리 + 손 조립 | 글 주소 두 곳(원문 머리의 «주소» · 목차의 링크)을 `SITE.url` + D3 · D4 의 문자열 이어 붙이기로 만든다. 용어집 · 전체 본문 · RSS 주소가 쓰는 `siteRoot` 는 남긴다 | 없음 |
| D6 rss 의 `link` | `SITE.base` + 손 조립 | D3 | 없음 |

## 순서도 칸 ↔ 설계 칸 ↔ 코드 자리

| 순서도 칸(`BDD.md`) | 설계 칸 | 코드 자리 |
| --- | --- | --- |
| F1 글 목록을 부름 | D1 · D2 | `src/lib/posts.ts` `getPosts` · 세 페이지 |
| F2 초안을 뺄까 | D1 | `src/lib/posts.ts` `getPosts` |
| F3 글 주소를 만듦 | D3 · D4 | `src/lib/posts.ts` `postUrl` · `postMdUrl` |
| F4 전체 주소가 필요한가 | D5 · D6 | `src/lib/llms.ts` · `src/pages/rss.xml.js` |
| F5 파일로 냄 | D2 · D5 · D6 | `src/pages/` 의 네 파일 |
