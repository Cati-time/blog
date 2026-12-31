type: refactor

# W7 의 분류 이름을 메뉴 목록에서 — 계획서

> 티켓 T-011061 · 가지 `refactor/single-entry` · 출발 `main-cicd`@392c173 · 다룰 이슈: 없음 · 실행 전 보고서 = `src/lib/PRE_EXEC_REPORT.md`(한 티켓이라 한 장)
> 끝 술어: 동작이 그대로입니다.

## 조사

- 닿는 기능의 정의서: 없음 → `docs/domain/check-posts.md` 를 쓴다.
- 어긋난 자리 1: `scripts/check-posts.mjs:124` 에 대분류 이름 둘이 손으로 적혀 있다. 지금 `CATEGORIES` 의 id 도 그 둘이다(`site.config.mjs:62-75`).
- 같은 목록을 이미 읽는 도구: `new-post.mjs` · `import-doc.mjs` · `make-og.mjs`.

## 슬라이스

| # | 할 일 | 끝 술어 |
| --- | --- | --- |
| 1 | `CATEGORIES` 로 정규식을 만든다 | 세는 명령 = 0 · 고치기 전후 `check:posts` 전체 출력이 같다 · S1 ~ S3 을 담은 시험 글(저장소 밖)의 출력이 전후 같다 |

## 감사

독립 감사 R1(단계 1b ~ 5b 를 한 번에 · 두 계획서 함께): 막음 0 · 고침 9 · 사소 7 → 모두 반영했다. 정의서가 가리키는 코드 자리 가운데 실행 뒤에 생기는 것은 착지 전에 다시 대조한다.

## 진행

- [x] 0 ~ 5 조사 · 설계 · 계획
- [ ] 6 실행 전 관문 — 감독 답
- [ ] 7 슬라이스 1
- [ ] 8 검증 · 착지
