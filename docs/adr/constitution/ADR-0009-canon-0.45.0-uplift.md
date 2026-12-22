# ADR-0009: canon 0.45.0 판 올림 — 칸 18 ~ 21 · M10 · §1-3 · C319 · C272 게이트 절

- **상태**: 착지(`main-cicd`@a7d5fce · 고침 4184dee · 61b2b30 은 @6565634 — 심사 전 착지) · 법제처 사후 심사 T-009099 반송 → T-009118 적합(심사 f049e56) · 착지 = 이 상태 줄 커밋의 `main-cicd` 머지(localci · sha 는 T-008985 done) · 적용 감수 ② 반송 1/3(T-008967) → 감수 ② 고침 — 법제처 T-009191 적합(심사 a187514) · 착지 = 이 상태 줄 커밋의 `main-cicd` 머지(sha 는 T-009188 done) · 재감수 대기(보급과)
- **날짜**: 2026-12-18
- **범위**: RULES · WORKFLOW · AMENDMENT(판 올림 — 세 문서 머리 판 줄 · `AGENTS.md` 포인터)
- **관련**: 레인 티켓 T-008985 · 보급 T-008967(보급 한 장 harness `desks/guide/pages/canon-0.45.0-supply.md`@ac08478b1) · canon 0.45.0 공포 harness `main-cicd`@3d9a440a9(법제처 T-008949 · T-008957) · ADR 번호 T-009101(민원과 · 겹침 0) · 심사 T-009099 · 기준선 ADR-0001 · 감수 ② PASS T-002763 · CHANGELOG 2026-12-18

## Context — 발단

- canon 0.44.0(2026-11-15) 뒤 33 일 동안 채택된 87 행(새 규칙 50 · 정오 37)은 canon `PENDING.md` 에만 있었다. 행마다 «지금 효력» 으로 운영됐지만 이 저장소 헌법에는 문면이 없었다. 그래서 이 저장소 헌법만 읽는 세션은 옛 행동을 할 수 있었다. 사용자 원문(2026-12-18 · 보급 한 장 §1 인용): «펜딩만 해놓고 처리는 안하더라».
- canon 0.45.0 이 그 87 행을 문면으로 올렸다(canon `CHANGELOG.md` «## 0.45.0» · 번호 대조 87 = C223 ~ C323 중 84 + C6 · C73 · C74). 이 저장소는 판 올림으로 문면과 칸을 맞춰야 한다(`AMENDMENT.md` §5 · canon 칸 14 · 칸 18).
- 이 저장소에는 기준선이 있다 — canon 0.44.0 · web-kind 0.1.0 첫 설치 전수 분모(`INSTALL_DENOMINATOR.md`)가 감수 ② PASS(T-002763)를 받았다. 그래서 분모는 판 차이다(canon 칸 18 책임 2).
- 실측(2026-12-18 · 이 가지 머리 = `main-cicd`@ad0396b 를 받은 뒤): 판 줄 «canon 0.44.0» 네 자리(`RULES.md:3` · `WORKFLOW.md:3` · `AMENDMENT.md:3` · `AGENTS.md@f2a24ff:20`) · WORKFLOW 칸은 1 ~ 18(칸 18 은 «canon PENDING C236 · 지금 효력» 표지) · RULES 에 M10 · §1-3 · C319 조문 · 게이트 절 없음 · `docs/constitution/workflow/` 없음.

## 논의된 대안 (Options)

| 안 | 내용 | 장점 | 단점 | 판정 |
|---|---|---|---|---|
| A | 보급 한 장 §3 여섯을 세우고, 판 차이 87 행을 모두 대조해 레포 값이 걸리는 행(C226 갈래 셋 · C278 · C280 이슈 리스트 · C73 · C321 · C323)도 같은 착지에 맞춘다 | 판 차이 분모를 한 번에 닫는다(`AMENDMENT.md` §5 의 3 «한 번에») | 착지 한 번이 커진다 | **채택** |
| B | 보급 한 장 §3 여섯만 세우고 나머지 행은 다음 개정으로 | 착지가 작다 | `AMENDMENT.md` §5 의 4(일부 · 없다는 개정)를 어긴다 · 감수 ② 의 판 차이 분모에서 «없다» 가 남는다 | 기각 — 절차 위반 |
| C | 게이트 대장을 이번에 전수로 세운다 | 대장이 바로 쓸모 있다 | 보급 한 장 §4 🔴 «대장 전수를 시키지 않는다» 에 어긋난다(시범 한 행 약 80 분) | 기각 — 보급 함정 |

## 토론 히스토리

- **사용자**(2026-12-18 · 보급 한 장 §1 인용): «펜딩만 해놓고 처리는 안하더라» → canon 0.45.0 이 공포되고 모든 감독 줄에 판 올림 보급이 나갔다. 판 올림은 사용자에게 묻지 않는다(canon `SUPERVISOR.md` §8 · 이 저장소 `AMENDMENT.md` §5 의 2).
- **감독**(T-008985): 보급 한 장을 끝까지 읽고 그대로 · 여섯마다 파일:줄 · ① 자체 감수 표 · push · main 머지는 하지 않음 → 이 레인이 받았다.
- **에이전트**(이 레인 · 레포 값을 고른 근거):
  - 게이트 대장 자리 = `docs/gates/LEDGER.md` 로 했다. 대장은 운영 기록이라 헌법 폴더 밖에 둔다. 그래서 WORKFLOW 칸 3 의 최상단 `docs/` 허용 목록에 `gates/` 를 더했다.
  - 게이트 주인 · 간극 행 주인 = 지금 선 자리 **감독**(`supervisor / blog code-main`) + 확인 날짜(사건이 먼저면 그때 · 늦어도 2027-01-18). canon 이 주인으로 두는 상설 도구 레인은 실측(`svts qry edges from="supervisor / blog code-main"` — 이 자리 간선 없음)으로 서지 않았다 — 없는 주인은 주인이 아니다(canon WORKFLOW 칸 18 «빈칸 ②» · 법제처 T-009099 ②). 서면 넘긴다.
  - C319 집행 = 리뷰 + 가드 집행 대기. 2026-12-18 실측으로 코드 BF 산출 파일이 0 개라 «바뀐 코드 → 속한 산출물» 을 기계로 가를 자리 표가 없다. 가드를 지어내지 않았다.
  - M10 = 해당 없음. `src` 코드에 사용자 · 계정 상태가 없다(RULES §9-5 의 셈 명령).
  - 칸 19 = 해당 없음(입력에 기획 없음). 칸 20 = ⒝ 구글 GA 길 하나 — ADR-0008 의 RULES §8 «읽는 길» 이 그 인스턴스다. 칸 21 = rootflow 장 공란 + 까닭(첫 건 때 세움).
  - §1-3 은 RULES §1 «현재 1» 아래에 canon 절 번호를 따라 두었다. 보급 한 장과 감수 ② 가 «§1-3» 으로 찾기 때문이다. 제목에 «절 번호는 canon 을 따름» 을 밝혔다.
- **자체 감수 ①**(constitution-auditor 서브에이전트 · 작성자 아님 · 946733e 를 읽음): 판정 없이 «짚을 것» 다섯을 냈다 — ㉠ 대조 표 «있다» 에 `경로:줄` + 인용 문구가 없음(canon 칸 14 · C6) ㉡ C6 레포 값(앵커 꼴 · 범위 · 집행 · 소급) 없음 ㉢ C231 · C266 · C300 은 «해당 없음 · 있다» 가 아니라 «일부» ㉣ C319 · C297 집행 줄이 대조할 보고 칸이 문면에 없음 ㉤ 전수 표 여부. → ㉠ ~ ㉣ 를 같은 레인 고침 커밋에서 받았다(`AMENDMENT.md` §2 의 5 · `RULES.md` §5 간극 셋 · WORKFLOW 칸 5 «코드 변경» 보고 칸 · 칸 2-2 fix 보고 줄 · 이 표). ㉤ 는 위 «전수 표» 줄로 보급과에 맡긴다. C285(공유 파일 차례표)는 «해당 없음» 그대로 둔다 — 지금 감독이 통합선 한 줄로 가르고, 한 파일을 여러 레인이 같이 고친 충돌 기록이 없다(감수도 «낮은 우선순위»).
- **합의 지점**: 판 올림은 사용자 결정 거리가 아니다. 위 레포 값의 적합성은 법제처 심사와 보급과 감수 ② 가 판정한다.

- **법제처 사후 심사 T-009099 반송(2026-12-18)**: 첫 착지 a7d5fce 가 심사 청(07:11Z)보다 먼저(06:29Z) 들어갔다 — canon `SUPERVISOR.md` 규칙 1-2 «착지 전 심사» 를 놓쳤다. 되돌리지 않고 판정이 사후 심사를 겸한다. 고침 둘(4184dee · 61b2b30)도 판정 28초 전에 착지했다(@6565634 · 거두려 했으나 이미 줄 밖). 막는 정정 셋 — ① C226 BF type 표(갈래 · 끝 술어 · 계획서 머리 칸 · fix 실행 전 보고 ① ② ③) ② 없는 주인(상설 도구 레인) 대신 감독 + 확인 날짜 ③ 이 상태 줄 — 과 작은 덧 넷(C242 행 → 표 밑 · 앵커 이름 · 앵커 없는 인용 · CHANGELOG · 칸 18 기준선 줄)을 한 덧 커밋으로 고쳤다. AMENDMENT §3 의 7 에 «법제처 적합 뒤 착지» 를 넣었다.

## Decision — 결정

1. **판 표지 0.45.0** — `RULES.md:3` · `WORKFLOW.md:3` · `AMENDMENT.md:3` · `AMENDMENT.md` §4 · `AGENTS.md@f2a24ff:20`.
2. **WORKFLOW 새 칸 넷** — 칸 18(고쳐 세움 · 판 올림 기록 · 레포가 정하는 것 표) · 칸 19(해당 없음 + 까닭) · 칸 20(⒝ 길 · 레포 값 표) · 칸 21(차례 · 레포 값 표). 값이 없는 칸은 «공란 + 까닭 + 주인 · 확인 때».
3. **RULES M10** — §9-5 «해당 없음 — 까닭» 과 다시 볼 때.
4. **RULES §1-3** — C297 매핑(canon §1-3 가리킴 · 문제를 보면 다섯 · «안 잼» · 집행 리뷰).
5. **RULES `R-BLOG-BF-SYNC`** — C319 한 조문 · 집행 줄(리뷰 + 가드 집행 대기 §5).
6. **RULES §9-6 게이트 돌봄** — 다섯 칸(대장 자리 · 주인 · 부르는 때 · rootflow 주소 · 집행 줄) + `docs/constitution/workflow/rootflow/gate-care-flow.md`(harness 틀 4cb11a836 복사 · 레포 값 채움) — **같은 커밋**.
7. 판 차이로 걸린 레포 값 — `AMENDMENT.md` §2 의 5 인용 꼴(C6) · RULES §5 간극 «일부» 셋(C231 · C266 · C300) · WORKFLOW 칸 5 코드 변경 보고 칸(C319 · C297 집행이 대조할 칸) · WORKFLOW 칸 2-2 BF 갈래 셋(C226) · 기능 이슈 리스트(C278 · C280) · 칸 3 행(이슈 리스트 · rootflow 장 · 게이트 대장 · «BF 대상 폴더» C323) · `AMENDMENT.md` §3 ADR 상태 줄(C73) · 착지 뒤 열린 BF 대조(C321 — AMENDMENT §3 의 7 · WORKFLOW §감독 §8) · RULES §8 → 칸 20 가리킴 · §5 간극 행 셋 · §9-2 섹터 맵.

> **선언 판 0.44.0 · 이 회차가 기준선 회차다**(canon 칸 18 책임 2 · C246 ⑴ · 보급 한 장@ac08478b1 §3 🔴). 대조 표는 둘이다 — ⑴ 판 차이 행 ⑵ 설치 분모 표 전수 행.

### ⑴ 판 차이 대조 표 (0.44.0 → 0.45.0 · 분모 = canon `CHANGELOG.md` 0.45.0 «번호 대조» 87 · 판 밖 C242 는 표 밑 한 줄)

셈: `git -C <harness> show 3d9a440a9:canon/PENDING.md | grep -c "반영 — 0.45.0"` → 89(머리 설명 줄 1 · 판 밖 C242 표지 1 포함). 행 = 상태 칸 끝 «반영 — 0.45.0» 을 단 `| C` 행 88(87 + C242).

| 번호 | 행 | 이 저장소 |
|---|---|---|
| C6 | 역사 인용은 커밋으로 고정 | 있다 — `docs/constitution/AMENDMENT.md@f2a24ff:27` «인용은 맨 줄번호만 적지 않는다» |
| C73 | ADR 상태 줄은 사실을 적는다 · 맞추기는 기록 일 | 있다 — `docs/constitution/AMENDMENT.md@f2a24ff:36` «ADR 상태 줄은 사실을 적는다» |
| C74 | 변화 0 창은 앞 보고 연장 한 줄 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C223 | 도구 결함을 본 세션은 그 턴에 도구 세션에 티켓 한 장 — 기다리지 않는다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C224 | 적용 보고는 감독이 보급과에 낸다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C225 | SUPERVISOR §5 규칙 7 한 구 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C226 | BF 갈래 셋 · fix 정지점 기능 확인 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:50` «BF type 표» · `docs/constitution/WORKFLOW.md@f2a24ff:56` «fix — 실행 전 보고 ① ② ③» |
| C227 | 끝난 레인 정리 차례 — 보고 → 자리 닫기 → 침묵 → 보관 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C228 | idle 은 점호를 품지 않는다 — 점호만 도는 줄은 idle · idle 감독은 구독 하나만 남기고 쉰다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C229 | 잠재우기는 보류가 먼저다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C230 | 깨우기는 일이 정한 자리만 · 보관 · 보관 풀기는 감독이 묻지 않고 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C231 | 회차 표지 — 시스템이 레포 선언에 «통합선 회차 · 레인 게이트» 를 명시로 건넨다 · 레포 선언은 짐작하지 않는다 | 일부 — 간극 행 `docs/constitution/RULES.md@f2a24ff:120` «레포 선언이 회차 종류를 HEAD^1..HEAD 로 짐작한다» (canon «걷기 전엔 일부 · 다음 개정») |
| C232 | 러너를 띄우는 손과 자원을 쥐는 손은 다르다 — 한 뜻 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C233 | «점호 외 사건» 에서 빼는 것과 세는 것을 글자로 — 감독 · 민원과 · 도구가 같은 시작 시각을 잰다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C234 | kind 하나에 뜻 하나 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C235 | kind 마다 상위 헌법 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C236 | 헌법 설치 flow — kind 판정 먼저 · 분모 = canon 칸 + kind 영역 · «설치 끝» 은 DoD 관문(설치 완료 잣대)과 감수 ② PASS 만 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:211` «칸 18 — 헌법 설치 · 판 올림 flow» |
| C237 | 감독은 설치 DoD 뒤에 연다 · 설치 바탕도 분모 · 감독 자리도 공포를 받는다 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:211` «칸 18» (canon 책임 가리킴 · 감독은 이미 섬) |
| C238 | 감독 워크트리가 통합선으로 ff 되지 않으면 머지로 맞춘다 · 묻지 않는다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C239 | 새 rootflow 는 BF 꼴로 세운다 | 있다 — `docs/constitution/workflow/rootflow/gate-care-flow.md@f2a24ff:45` «단계 표 — canon 칸 2 의 단계에» |
| C240 | 같은 판 base 가 둘인 레포의 가지 판 마디 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C241 | 여러 레포가 걸린 시험은 시작 전에 «시험 합의» 를 맺는다 | 해당 없음 — 칸 17: 블로그는 코어 레포가 아니고 여러 레포 시험 · 화면 선행 공급 관계가 없다 |
| C243 | 개발계(dev) 안에서는 시험 시나리오상의 모든 것을 에이전트 판단으로 한다 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C244 | 기획 갈래(칸 19 `wf.plan-input` · C242 흡수) | 해당 없음 + 까닭 — `docs/constitution/WORKFLOW.md@f2a24ff:224` «칸 19 — 기획 갈래» «해당 없음 — 입력에 기획 없음» |
| C245 | canon 규범 줄의 모델 이름을 등급 낱말로 · 통합선 레인 = §2 의 예외 명시 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C246 | 판 차이 분모는 전수 기준선 위에서만 · 판 표지는 면제가 아니다 · 칸은 세우고 값만 비운다 · 칸 11 은 층마다 MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:216` «이 회차 = 기준선 회차다» |
| C247 | idle 사람 보고 · 도구 결함은 그 턴 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C248 | V 단은 목적으로 가른다 — 실환경을 보는 일은 읽기 전용이어도 레인 몫 · 감독이 읽는 것은 줄의 기록뿐 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:177` «칸 15 — 실환경 검증» (V3 = 공개 페이지) |
| C249 | 통합선 유령 락 — 10 분 점검 · 잡고 다 알림 · 낸 줄은 고칠 때까지 lock 금지 · 고친 뒤 맨 뒤 | 있다 — `docs/constitution/WORKFLOW.md` 칸 6 «유령 락 대기 확인(C249)» 행(주기 5 분 · 대기 줄 꼴 · 원인 보고 자리 · 감수 ② T-009188 반송 1/3 고침) |
| C250 | 가드는 기계 락 전에 — 코드 회차도 머지 트리 가드를 락 앞에서 · FAIL 이면 락 없이 반송 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C251 | 고르는 원칙 — 간단보다 정확 · 복잡(덧대기)보다 근원 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C252 | PENDING 상태 칸 머리에 «효력:» 표지 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C253 | 가지 판 마디(WORKTREE §3 2 번) | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C255 | V1 포트 대역 = 그 레포 V2 포트 + 10 ~ + 19 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:182` «V1 · 포트 3310 ~ 3319» |
| C256 | 막힘 신고 · 재정 문의는 민원과로 · 그 턴 실측 답 · 조문이 없으면 harness 가 그 턴에 세운다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C257 | V2 포트 표 blog 행 3300 · V1 대역 3310 ~ 3319 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:183` «V2 · 포트 3300» · `docs/constitution/WORKFLOW.md@f2a24ff:182` «V1 · 3310 ~ 3319» |
| C258 | 구독 · 깨움 예외 표 — 사건마다 누가 알아채고 누가 다시 붙이나 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C259 | Superpowers 에서 가져온 일하는 법 다섯 + 한 줄 시험 뒤 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C260 | 구조 인터뷰 — 칸 2 «2 Architecture» 앞 차례 | 있다(가리킴) — `docs/constitution/WORKFLOW.md@f2a24ff:49` «canon 칸 2 단계 … 를 그대로 돈다» |
| C263 | «사람이 짚어서야 고친 것» 한 칸 → law 토론 · 워크플로우 제안의 입구 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:263` «사람이 짚어서야 고친 것» |
| C264 | 등급 낱말 · 통합선 레인 = 실행 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C265 | 점호 계기 · 셀 것 다섯 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) · 감독 점호 절은 canon 양식 그대로(`docs/constitution/WORKFLOW.md@f2a24ff:265` «§4-4 점호 보고») |
| C266 | 새 의존은 결정 | 일부 — 간극 행 `docs/constitution/RULES.md@f2a24ff:121` «정확한 판을 레포 설정으로 강제하지 않는다» (소급 없음) |
| C268 | content 레포 안 웹 대상(content-metrics-report)의 V2(통합선 실환경 · CD) | 해당 없음 — content 레포 행 |
| C269 | §진행 꼴(기계가 읽는 꼴) | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C270 | 헌법 먼저 · 전역 지침 파일의 꼴 | 해당 없음 — 전역 지침 파일 꼴은 tool 설치 몫 · 레포 판 포인터는 `AGENTS.md@f2a24ff:20` «canon 판 0.45.0 · web-kind 0.1.0 의 인스턴스» |
| C271 | base 마감 전제 ① — 후속 base 로 옮긴 줄 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C272 | 개발 레포는 자기 게이트를 돌볼 의무가 있다 | 있다 — `docs/constitution/RULES.md@f2a24ff:245` «게이트 돌봄» · `docs/constitution/workflow/rootflow/gate-care-flow.md@f2a24ff:2` «gate-care — 게이트 돌봄 흐름(blog)»(같은 커밋 946733e) |
| C273 | base 가 바뀐 줄의 통합선 원장 등록 — 손과 차례 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C274 | 앱 세션으로 연 감독 자리의 폴더도 명부 짝이 정본이다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C275 | 사람을 기다리는 물음은 턴을 붙잡지 않는다 — 막는 카드는 사용자 말로 열린 턴에서만 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C276 | «매번 사용자 허가» 는 그 동작을 하는 세션의 창에서 받는다 — 감독은 받은 허가를 옮기지 않고 사람을 그 창으로 한 번 안내한다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C277 | 제품 결정은 사용자 말이 정본 — 감독 · 레인은 그대로 짓고, 조건 · 기본 끔 · 실험 칸 · 보류 · 숨김을 덧붙이지 않는다(요지: 감독은 적당히 나댄다 — 사용자가 정한 것을 넘어서 스스로  | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C278 | 기능마다 이슈 리스트 하나 — 해결은 높은 우선순위 · BF 가 그 기능을 건드리면 먼저 읽고 놓치지 않는다 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:60` «기능 이슈 리스트» · `docs/constitution/WORKFLOW.md@f2a24ff:77` «기능 이슈 리스트 자리» |
| C280 | 이슈 꼴 일반화 + 이슈 루트 흐름 둘(정리 issue-triage · 해결 방안 issue-resolve) — BF 갈래(develop · refactor · fix)와 같은 겹 · 무조건 서브에 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:77` «issues/triage-<날짜>.md · issues/<번호>-resolve.md» · 칸 16 두 갈래 SUBF 행 = 공란 + 까닭 + 주인 감독 + 확인 날짜(`docs/constitution/WORKFLOW.md` 칸 16 «이슈 정리 `issue-triage`» 행 · 감수 ② T-009188 고침) |
| C281 | 점호마다 공유 자원을 잰다 — 잘못된 사용은 그 자리에서 멈춘다 | 있다 — `docs/constitution/WORKFLOW.md` 칸 15 «공유 자원» 표(목록 · 재는 명령 · 멈추는 명령 · 감수 ② T-009188 고침) |
| C282 | 협업 흐름 — 총괄 하나 · 결정 표 한 장 · 계약은 소비자 Survey 뒤 · 계약 변경 덧 넷 | 해당 없음 — 칸 17: 블로그는 코어 레포가 아니고 여러 레포 시험 · 화면 선행 공급 관계가 없다 |
| C283 | 공급자 dev 배포 대기 — 넘김 칸 «배포 대기» 와 «배포 전 잴 수 있는 것 · 없는 것» | 해당 없음 — 칸 17: 블로그는 코어 레포가 아니고 여러 레포 시험 · 화면 선행 공급 관계가 없다 |
| C284 | 카드는 올린 턴에 자리까지 · 질문은 받은 턴에 수락 · 점호에 «시작 안 된 카드 나이» | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C285 | 레포 안 공유 파일은 차례표로 · base 가 통합선보다 앞서면 통합 레인이 받는다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) · `docs/constitution/WORKFLOW.md@f2a24ff:99` «칸 6 — 레인 선» 이 통합선 한 줄을 가리킴 |
| C286 | 화면 선행 3단 맞물림 — 소비자(화면 있는 kind)는 목 → 계약 → 개발계 세 단으로 공급자와 맞물리고, 총괄이 단마다 신호를 낸다 | 해당 없음 — 칸 17: 블로그는 코어 레포가 아니고 여러 레포 시험 · 화면 선행 공급 관계가 없다 |
| C287 | M10. 근간 데이터의 자리를 하나 둔다 — 근간 사다리 · 근간 판정은 한 곳에서만 확인한다 | 해당 없음 + 까닭 — `docs/constitution/RULES.md@f2a24ff:240` «근간 데이터» |
| C289 | 통합선은 기계 전체 1 · 레인 게이트는 감독마다 1(감독 허가) · tool · 데스크도 감독성 줄 · 보수 값에서 서서히 | 있다 — `docs/constitution/WORKFLOW.md` 칸 6 «통합선 동시 회차(C289)» 행(통합선 기계 전체 1 · 레인 게이트 감독마다 1 · 재는 명령 · 감수 ② T-009188 고침) |
| C290 | 세션 기억에만 있던 일하는 법 넷을 조문으로 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C291 | refresh 단계 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C292 | 로그인이 걸리는 화면 — 에이전트가 띄워 두고 사람은 로그인만 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C293 | 백틱 실행 막음 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C294 | 상설 설치 승인 세 범위 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C296 | 기계 자원은 차례표와 예산을 거쳐 쓴다(입장 제어) | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C297 | 고칠 때는 증상 한 자리가 아니라 근본 원인을 고친다 | 있다 — `docs/constitution/RULES.md@f2a24ff:73` «고칠 때는 근본 원인» |
| C298 | rootflow «버그 조사»(`wf.bug-investigation`) — 오류 · 이상 동작 한 건을 원인 확정 보고까지 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:241` «칸 21 — 버그 조사» |
| C299 | 실환경 로그 읽기 허가 = 사람이 연 터널 + 감독의 맡김 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C300 | 가드는 로컬과 CI 가 같은 판정을 낸다 — 통과 증거는 추적된 파일로만 | 일부 — 간극 행 `docs/constitution/RULES.md@f2a24ff:122` «가드 통과 증거를 추적본으로만 세는지 문면 · 양성 표본이 없다» |
| C302 | 자격 증명 자리는 자원의 주인으로 가른다 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C303 | 분석 자료 조회 · 대시보드 흐름 — 콘텐츠 · 제품 · 사용자 행동 분석은 조회 길 둘 중 하나로 읽고 대시보드 장으로 보인다 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:229` «칸 20 — 분석 자료 조회 · 대시보드» · `docs/constitution/RULES.md@f2a24ff:213` «⒝ 구글 로그인 GA 길» |
| C304 | 감독은 답이 이미 있는 물음과 기획에 없는 동작을 사용자에게 올리지 않는다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C305 | 사용자 지시 되짚기 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C307 | 로그 가림은 prd 만 — dev · dbt · stg 로그는 값을 가리지 않는다(MUST) | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C308 | 등급은 역할이 정한다 — 다른 세션이 띄운 레인 · 데스크도 본체(상위) · 띄우는 쪽이 띄울 때 등급을 명시하고 뜬 뒤 잰다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C309 | 설치 · 업데이트 관문 — 미리 보기 → 차이표 → 적용 → 사후 확인 · 되돌리기는 같은 블록 · 새 판을 옛 판으로 덮지 않는다 · 팀 하네스까지 같은 판 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C310 | dev · dbt 실환경 읽기는 사용자 허가 없이 레인이 한다 — stg · prd 와 쓰기는 그대로 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C311 | prd 일은 사용자가 요청할 때만 다룬다 — 점호에 prd 배포 · 반영 시점을 올리지 않는다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) |
| C315 | 실환경 DB 허가 표 — dev · data = 읽기 · 쓰기 · dbt · stg = 읽기만(허가 없이) · prd = 읽기만(사용자 허락) · DDL 은 사용자 확인 그대로 | 해당 없음 — 칸 15: 정적 사이트라 dev · dbt · stg · prd 실환경 · DB · 서버 로그 · 로그인 화면이 없다 |
| C319 | 코드를 바꾸는 변경은 그 코드가 속한 기능의 BF 산출물을 확인하고, 고쳐야 하면 같은 변경에서 고친다(MUST) | 있다 — `docs/constitution/RULES.md@f2a24ff:154` «R-BLOG-BF-SYNC» · `docs/constitution/WORKFLOW.md@f2a24ff:93` «BF 산출물 확인 칸» |
| C320 | 달성률의 단위는 레인 끝 술어(목표 꼴)의 단위다 — 과정 수는 달성률이 아니다 | 해당 없음 — canon 직접 효력(감독 · 레인 · 도구 · 티켓 몫 · 레포 값 칸 없음) · 감독 점호 절은 canon 양식 그대로(`docs/constitution/WORKFLOW.md@f2a24ff:265` «§4-4 점호 보고») |
| C321 | 헌법이 바뀌면 열린 BF 를 그 턴에 새 조문과 대조한다 | 있다 — `docs/constitution/AMENDMENT.md@f2a24ff:40` «열린 BF 마다 … 새 조문과 대조» · `docs/constitution/WORKFLOW.md@f2a24ff:272` «열린 BF 마다 … 대조한다(canon C321)» |
| C323 | 옛 낱말 «기능 폴더» 는 «BF 대상 폴더» 로만 읽는다 — 레포 맨 위 · 루트 폴더가 아니다 | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:76` «바꾸는 층 폴더(BF 대상 폴더)» |

- C242 는 판 밖이다(C244 에 흡수 · canon `CHANGELOG.md` 0.45.0 «판 밖 17»). 표 행에 넣지 않는다.
- 합계(감수 ② T-009188 고침 뒤): 있다 24(가리킴 1 포함) · 일부 3(C231 · C266 · C300 — 셋 다 `RULES.md` §5 간극 행 · 주인 · 확인 때) · 해당 없음 60(canon 직접 효력 · 칸 15 실환경 없음 · 칸 17 협업 없음 · 다른 레포 행 · 전역 지침 파일) · **없다 0** = 87 행. canon 직접 효력 행은 «레포 값 칸 없음» 까닭만 적었다(기준 ref 실측 적중 셈은 다음 감수 — 법제처 참고).
- «있다» 의 인용은 `경로:줄` + 앵커(«…» 인용 문구 · 조문 id · 절 이름) 꼴이다(`AMENDMENT.md` §2 의 5 · canon `wf.cite`). 줄번호는 이 ADR 이 착지한 판의 것이다.

### ⑵ 설치 분모 표 전수 (canon 칸 + web-kind 영역 + 칸 18 바탕 행 · 0.45.0)

행 = 0.44.0 설치 분모 표(`docs/constitution/INSTALL_DENOMINATOR.md` §1 · 69 행 — H1 · W1 ~ W18 · S1 ~ S13 · V1 ~ V17 · C1 ~ C4 · K1 ~ K7 · B1 ~ B9)에 0.45.0 이 더한 칸 일곱(W19 · W20 · W21 · S14 M10 · S15 §1-3 · S16 C319 · S17 C272)을 더한 **76 행**. 칸 자리는 이 ADR 이 착지한 판의 줄이다. 칸 18 «설치 완료 잣대» 중 선배 대조 · 반대 명령 잔재는 이 표가 아니라 보급과 감수 ② 가 잰다.

| 행 | 칸 | 등급 | 이 저장소(경로:줄 «앵커») |
|---|---|---|---|
| H1 | 판 표지 canon 0.45.0 · web-kind 0.1.0 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:3` «판: canon 0.45.0 · web-kind 0.1.0» · `docs/constitution/WORKFLOW.md@f2a24ff:3` «판: canon 0.45.0» · `docs/constitution/AMENDMENT.md@f2a24ff:3` «canon 판 0.45.0 의 인스턴스» · `AGENTS.md@f2a24ff:20` «canon 판 0.45.0» |
| W1 | 칸 1 `wf.layer` 흐름 층 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:7` «칸 1» |
| W2 | 칸 2 `wf.bf-stages` 단계 · 정지점 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:17` «칸 2» |
| W3 | 칸 3 `wf.layout` 문서 자리 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:68` «칸 3» |
| W4 | 칸 4 `wf.roles` 역할 · 등급 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:83` «칸 4» |
| W5 | 칸 5 `wf.done` 완료 기준 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:87` «칸 5» |
| W6 | 칸 6 `wf.lane-line` 레인 선 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:99` «칸 6» |
| W7 | 칸 7 `wf.audit-loop` 감사 고리 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:112` «칸 7» |
| W8 | 칸 8 `wf.supervisor`  | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:117` «칸 8» |
| W9 | 칸 9 `wf.kickoff` 착수 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:121` «칸 9» |
| W10 | 칸 10 `wf.human-decision`  | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:125` «칸 10» |
| W11 | 칸 11 `wf.metrics` 지표 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:131` «칸 11» |
| W12 | 칸 12 `wf.seam-rules` 이음매 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:146` «칸 12» |
| W13 | 칸 13 `wf.systems` 공용 시스템 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:150` «칸 13» |
| W14 | 칸 14 `wf.receive` 개정 수신 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:173` «칸 14» |
| W15 | 칸 15 `wf.verify` 실환경 검증 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:177` «칸 15» |
| W16 | 칸 16 `wf.subflow` Subflow 계약 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:191` «칸 16» |
| W17 | 칸 17 `wf.collab` 협업 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:207` «칸 17» |
| W18 | 칸 18 `wf.install` 설치 · 판 올림 flow | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:211` «칸 18» — kind «설치 완료 잣대» 행 공란 + 까닭(web-kind 0.1.0 에 표 없음) |
| W19 | 칸 19 `wf.plan-input` 기획 갈래 🆕 | MUST | 해당 없음 + 까닭 — `docs/constitution/WORKFLOW.md@f2a24ff:224` «칸 19» «해당 없음 — 입력에 기획 없음» · 레포 값 공란 + 까닭 + 주인 · 확인 때 |
| W20 | 칸 20 `wf.analysis` 분석 조회 🆕 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:229` «칸 20» — ⒝ 길 있다 · 저장 길 · 대시보드 공란 + 까닭 + 주인 · 확인 때 |
| W21 | 칸 21 `wf.bug-investigation` 버그 조사 🆕 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:241` «칸 21» — rootflow 장 공란 + 까닭 + 주인 · 확인 때 |
| S1 | M1 `rules.layer` 계층 · 의존 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:53` «층 · 역할 처분» |
| S2 | M1-S `rules.layer-body` | MUST(server 만) | 해당 없음 — web kind · server 몸통 없음(설치 판정 그대로) |
| S3 | M1 지향 기본값 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:104` «지향 · 간극» |
| S4 | M2 `rules.boundary` 바깥 접점 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:197` «바깥 접점 (M2)» |
| S5 | M3 `rules.enforce-line` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:127` «조문 꼴: id · 뜻 · 집행 · 어긋나면» |
| S6 | M4 `rules.guard-entry` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:218` «가드 진입점 (M4)» |
| S7 | M5 `rules.sector-map` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:222` «섹터 맵 (M5)» |
| S8 | M6 `rules.blank` 빈칸 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:232` «빈칸 (M6)» |
| S9 | M7 `rules.logging` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:209` «로그(M7) — 안 정함» |
| S10 | M8 `rules.errors` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:210` «오류(M8)» |
| S11 | M9 `rules.structure-graph` | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:13` «개관 그래프» |
| S12 | `rules.telemetry`(M 밖) | M 밖 | 있다 — `docs/constitution/RULES.md@f2a24ff:212` «텔레메트리를 읽는 길» |
| S13 | §0-1 ⑤ 구조 칸 실물 분모 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:236` «구조 칸의 분모» |
| S14 | M10 `rules.foundation` 근간 데이터 🆕 | MUST | 해당 없음 + 까닭 — `docs/constitution/RULES.md@f2a24ff:240` «근간 데이터» — 본문 «해당 없음 — 까닭 · 셈 명령 · 다시 볼 때» |
| S15 | §1-3 근본 원인 · 문제를 보면 다섯(C297) 🆕 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:73` «고칠 때는 근본 원인» |
| S16 | §2 G1 덧 C319 — 코드 변경은 BF 산출물도(레포 MUST 한 조문 + 집행 줄) 🆕 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:154` «R-BLOG-BF-SYNC» — 집행 리뷰 + 가드 집행 대기(§5 · 주인 감독 · 날짜) |
| S17 | M4 덧 C272 — 게이트 돌봄 절 + rootflow 한 장 🆕 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:245` «게이트 돌봄» · `docs/constitution/workflow/rootflow/gate-care-flow.md@f2a24ff:2` «gate-care — 게이트 돌봄 흐름(blog)» — 시간 기준 공란 + 까닭 + 주인 감독 · 날짜 |
| V1 | SUPERVISOR §1 정의 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:258` «§1 정의» |
| V2 | SUPERVISOR §1-4 참조 그림 | SHOULD | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:259` «§1-4 참조 그림» |
| V3 | SUPERVISOR §2 구성요소 · 소유 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:260` «§2 구성요소 · 소유» |
| V4 | SUPERVISOR §3 책임 · 범위 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:261` «§3 책임 · 범위» |
| V5 | SUPERVISOR §4-1 BF 생애 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:262` «§4-1 BF 생애» |
| V6 | SUPERVISOR §4-2 매일 일곱 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:263` «§4-2 매일 일곱» |
| V7 | SUPERVISOR §4-3 병렬 · 직렬 마감 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:264` «§4-3 병렬 · 직렬 마감» |
| V8 | SUPERVISOR §4-4 점호 보고 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:265` «§4-4 점호 보고» |
| V9 | SUPERVISOR §5 활용 의무 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:266` «§5 활용 의무» |
| V10 | SUPERVISOR §5-1 사람 청은 티켓 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:267` «§5-1 사람 청은 티켓» |
| V11 | SUPERVISOR §5-2 줄의 상태 넷 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:268` «§5-2 줄의 상태 넷» |
| V12 | SUPERVISOR §6 넘김 형식 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:269` «§6 넘김 형식» |
| V13 | SUPERVISOR §7 반환 성능 칸 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:270` «§7 반환 성능 칸» |
| V14 | SUPERVISOR §7-1 진단 지표 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:271` «§7-1 진단 지표» |
| V15 | SUPERVISOR §8 개정 · 공포 경계 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:272` «§8 개정 · 공포 경계» |
| V16 | SUPERVISOR §9 감독 없는 동안 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:273` «§9 감독 없는 동안» |
| V17 | SUPERVISOR §10 레포가 정하는 것 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:274` «§10 레포가 정하는 것» |
| C1 | SYSTEMS 공용 시스템 | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:150` «칸 13 — 공용 시스템» |
| C2 | TICKETS | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:156` «티켓 시스템(지금 svts)» |
| C3 | WORKTREE(분모 밖 · 한 줄) | MUST | 있다 — `docs/constitution/WORKFLOW.md@f2a24ff:99` «칸 6 — 레인 선» |
| C4 | canon AMENDMENT | MUST | 있다 — `docs/constitution/AMENDMENT.md@f2a24ff:29` «제 · 개정 절차» |
| K1 | web 규칙 1 — 첫 몸통 절 = «현재 1» | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:11` «현재 1 — 어디에 두나» |
| K2 | 규칙 2 현재 1 — 역할 처분 0 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:53` «층 · 역할 처분» |
| K3 | 규칙 3 현재 2 어떻게 만드나 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:79` «현재 2» |
| K4 | 규칙 4 현재 3 어떻게 확인하나 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:88` «현재 3» |
| K5 | 규칙 5 현재 4 옆과 잇기 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:98` «현재 4» |
| K6 | 규칙 6 지향 · 간극 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:104` «지향 · 간극» |
| K7 | 규칙 7 gate 분모는 코드 | MUST | 있다 — `docs/constitution/RULES.md@f2a24ff:236` «구조 칸의 분모» |
| B1 | 등록부 행 | 바탕 | 있다 — harness `targets.yaml@3d9a440a9:172` «name: blog» · kind web · layout unified |
| B2 | 명부 자리 | 바탕 | 있다 — svts 자리 «blog code-main / constitution»(lane.standing · 이 레인 · 2026-12-18 SessionStart 실측) |
| B3 | 통합선 가지 `main-cicd` | 바탕 | 있다 — `main-cicd`@a7d5fce «Merge docs/constitution into main-cicd (localci)»(이 판 올림 첫 착지) |
| B4 | 원장 줄 | 바탕 | 있다 — 원장 `refs/heads/supervisor/code-main`(감독 섰음 · T-002847 · 설치 표 그대로) |
| B5 | 러너 프로필 | 바탕 | 있다 — localci kind=web 회차가 돎(요청 20261218T062847Z-funny-ellis-a48e63-331201f62 · status=built · ci_rc 0) |
| B6 | 레포 가드 선언 `localci_guards` | 바탕 | 있다 — `docs/constitution/RULES.md@f2a24ff:218` «가드 진입점 (M4)» |
| B7 | 기계 전제 | 바탕 | 있다 — `docs/constitution/SURVEY.md` §4 «기계 전제»(설치 판 · 이번 회차 재측정 안 잼) |
| B8 | 전역 정지 · 문서 큐 | 바탕 | 있다 — 이 회차가 문서 큐로 돎(localci 출력 «문서 큐 … 가드만 돈다(C188)» · 요청 20261218T062847Z-…-331201f62) |
| B9 | 지침 판 포인터 | 바탕 | 있다 — `AGENTS.md@f2a24ff:20` «canon 판 0.45.0 · web-kind 0.1.0 의 인스턴스» |

- 합계(⑵): 있다 73 · 해당 없음 + 까닭 3(S2 · S14 · W19) · **빈 칸 0 · 없다 0**. 공란(값 없는 레포 칸)은 행 안에 «공란 + 까닭 + 주인 · 확인 때» 로 있다 — W18 kind 잣대 행 · W19 레포 값 · W20 저장 길 · 대시보드 · W21 rootflow 장 · S17 시간 기준. 일부(⑴ 의 C231 · C266 · C300)는 RULES §5 간극 행이다.

## Consequences — 영향

- **러너 전달 필수 줄**(보급 한 장 §2 · 감독이 러너에게 그대로 — 이 ADR 이 이 저장소의 자리다):
  「0.45.0 은 33 일 동안 «지금 효력» 으로 운영하던 87 행을 문면으로 올린 판이다 — 행동은 대부분 이미 하던 대로이고, 레포는 판 올림으로 문면 · 칸(칸 18 ~ 21 · RULES M10 · §1-3)을 맞춘다. 새로 걸리는 것 셋: 코드를 바꾸면 BF 산출물을 같은 변경에서 고친다(C319) · 헌법이 바뀌면 그 턴에 열린 BF 를 대조한다(C321) · 문제를 보면 다섯을 확인하고 못 쟀으면 «안 잼»(C297). 실환경 권한은 DB 표(C315)와 로그 줄(C299 · C310)이 갈린다 — 도구가 더 엄하면 도구대로.」
  이 저장소에서는 실환경 DB · 서버 로그가 없어 마지막 문장은 해당 없음이다(칸 15).
- **집행 대기 셋**(RULES §5 간극): R-BLOG-BF-SYNC 기계 검사 · 게이트 대장 ↔ 선언 대조 가드 · 상설 도구 레인 자리. 주인은 감독(상설 도구 레인이 서면 넘김) · 확인 날짜 늦어도 2027-01-18.
- **공란 넷**(주인 · 확인 때와 함께): 칸 18 kind «설치 완료 잣대» 행 · 칸 19 레포 값 · 칸 20 저장 길 · 대시보드 · 칸 21 rootflow 장 · RULES §9-6 시간 기준.
- 게이트 대장은 이번에 세우지 않는다 — 게이트를 만들거나 고치는 레인이 그 행부터 세운다(보급 한 장 §4).
- **되돌리는 비용**: 문서 개정뿐이다. 코드 · 가드 변경은 0 이다.
- **반영 대상**: `RULES.md` · `WORKFLOW.md` · `AMENDMENT.md` · `CHANGELOG.md` · `AGENTS.md`(`CLAUDE.md` 는 심링크) · 새 `docs/constitution/workflow/rootflow/gate-care-flow.md`.
- **감수 ② 반송 1/3 고침**(보급과 T-008967 · 기록 harness `desks/guide/audits/2026-12-18-blog-0.45.0.md`@8ffdb988d · 레인 T-009188): canon 이 레포 칸을 지목한 C249 · C281 · C289 를 «해당 없음» 에서 칸 6 · 15 의 칸 줄 + 레포 값으로 바꿨다. C280 은 칸 16 에 두 갈래 행을 공란 + 까닭 + 주인 + 날짜로, 칸 3 에 BF 대상 폴더 값 줄을 넣었다. 지난 줄 인용은 `경로@f2a24ff:줄` 로 고정했다(뒤 커밋으로 줄이 밀림 · AMENDMENT §2 의 5).
