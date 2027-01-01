type: develop

# 초안 점검이 시험표 줄을 본다 — 계획서

> 티켓 T-014289 · 가지 `feat/check-seo-exposure-row` · 출발 `main-cicd`@f0c1217 · 다룰 이슈: 없음(`ISSUES.md` 0 개)
> 끝 술어: 새 동작이 생깁니다 — 시험표에 줄이 없는 초안은 `check:seo --strict` 가 rc 1, 있는 글은 rc 0.

## 조사

- 까닭: 새 글 연습에서 시험표 줄이 두 번 빠졌다. 막는 것이 없어 발행 뒤 잴 물음이 없는 글이 생긴다.
- 기준선(f0c1217): 시험표 줄 26 · 글 26 · 줄 없는 글 0 · 빈 질문 0(`docs/domain/search.md:29-56`). 글 26 편의 `--strict` 는 오류 0 · 경고 0. 초안 점검은 `scripts/check-seo.mjs:149-166` 이고 경고를 오류처럼 막는 것은 165 줄이다.
- 부르는 자리: `scripts/localci.sh` 가 바뀐 글마다 `--strict` 로 부른다(`scripts/localci.sh:59` · 안 바꿈). `scripts/guards/test-guards.sh` 의 표본은 임시 폴더에서 돌아 시험표가 없다(`scripts/guards/test-guards.sh:65` `kw` · `:71` `rv` · 함께 바꿈).
- 닿는 기능의 정의서: `docs/domain/check-seo.md`(있음 · 규칙 한 줄을 더한다).

## 슬라이스

| # | 할 일 | 끝 술어 |
| --- | --- | --- |
| 1 | `check-seo.mjs` 에 검사 · 머리 주석 · `test-guards.sh` 표본에 시험표를 넣고 새 표본을 더함 · `docs/domain/check-seo.md` · `docs/gates/LEDGER.md` G-SEO · `WRITING_GUIDE.md` 한 줄 | `BDD.md` 시나리오가 모두 기대한 rc · 글 26 편 rc 0 · 슬러그 없는 전체 점검의 출력이 앞뒤 같음 · 짝 시험 rc 0 |
| 2 | 새 눈의 레드팀 한 번(게이트를 고쳤으므로 · `docs/gates/LEDGER.md` 의 선례) | 막는 지적 0 · 검사 규칙을 하나씩 망가뜨리면 짝 시험이 빨강 |

## 안 하는 것

- `docs/constitution/` 은 고치지 않는다. 필요한 글은 티켓 덧으로 낸다.
- `search.md` 만 고쳐 줄을 지우는 회차는 못 막는다(바뀐 글이 없어 검사가 안 돈다). 그 글이 다음에 바뀔 때 걸린다.
- 스킬 셋은 헌법 레인이 T-014288 에서 고치는 중이라 이 레인은 안 고친다(감독 덧). 필요한 문장은 덧으로 낸다.
- «새 글의 기록» 표와 «기준값» 칸은 보지 않는다.

## 진행

- [x] 0 ~ 1 받기 · 조사
- [x] 2 구조
- [x] 3 행위(예외 A 17 · B 18 → 22 행)
- [x] 4 설계
- [x] 1b ~ 5b 독립 감사 R1(한 번에) — 막음 2 · 고침 6 · 사소 5 → 모두 반영. 정의서의 코드 자리는 실행 뒤 다시 대조
- [ ] 6 실행 전 관문 — 감독 답
- [ ] 7 슬라이스 1 · 2
- [ ] 8 검증 · 착지
