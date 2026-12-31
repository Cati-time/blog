# 게이트 — 도메인 정의서

> canon C328 · gate-care 단계 4c 의 자리. 처음 쓴 BF = T-013740. 돌본 게이트만 적는다 — 전부가 아니다(수는 `docs/gates/LEDGER.md` 머리).

1. **주인인 것**: 통합선에 들어오는 변경을 기계가 막을지 가르는 일.
2. **용어**: 게이트 = 어기면 멈추게 하는 기계 확인 · 깨는 장면 = 넣으면 빨개져야 하는 위반 · 짝 시험 = 그 장면을 회차마다 다시 넣는 시험.
3. **업무 규칙**(이 BF 가 닿은 것만)

| 규칙(막는 위반) | 가드 자리 | 깨는 장면 |
| --- | --- | --- |
| AI 용 원문의 링크가 없는 주소로 간다 | `scripts/check-seo.mjs` `checkRawLinks` — 자세한 규칙은 `docs/domain/check-seo.md` | 원문의 `../slug/` · 짝 시험 `rl` 표본(`scripts/guards/test-guards.sh`) |
| 레인 게이트가 남의 커밋을 검사하고 이 가지의 커밋을 놓친다 | `scripts/localci.sh` `localci_ci` 의 기준점 `from` — 레인 게이트는 `LOCALCI_BASE_SHA`, 러너는 `HEAD^1` | `scripts/guards/localci-range.test.sh` R1 ~ R7 · G1 ~ G7 · L1 ~ L5 |

4. **공개 면**: `scripts/localci.sh` 의 `localci_ci` · `localci_guards` — 끝값이 어느 게이트인지 말한다(10 ~ 17 · 20 ~ 27).
5. **받는 것**: 머지된 트리 · 빌드 결과 `dist`.
6. **주인 아닌 것과 그 주인**: 게이트를 언제 돌보나 = `docs/constitution/RULES.md` §9-6 · 게이트마다의 기록 = `docs/gates/LEDGER.md` · 줄과 락 = 전역 러너 `localci`.
