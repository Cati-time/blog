# ADR-0023: canon 0.48.0 판 올림 · 도구 쓰는 길 표 · 행동 장면 표

- **상태**: 채택 — 법제처 T-014262 적합(심사 6ac55a0d8b429cac30480ecd0719d068706c22eb · 회신의 글을 그대로 넣음) · 착지 main-cicd@f0c1217
- **날짜**: 2027-01-01
- **범위**: RULES · WORKFLOW · AMENDMENT · 게이트 돌봄 흐름 · `INSTALL_PLAN.md` · `CANON_VERSION` · `AGENTS.md` · 안내 문서 셋 · 스킬 셋
- **관련**: 레인 티켓 T-014246 · 보급 T-014244(보급 한 장 harness `desks/guide/pages/canon-0.48.0-supply.md`) · canon 공포 harness `main-cicd`@a1f4f7589 · 앞 판 ADR-0014 · 감수 권고 ADR-0016 · CHANGELOG 2027-01-01

## Context — 발단

- canon 0.48.0 은 이미 효력이 있던 것을 문면으로 올렸다. 새 번호는 여섯(C356 ~ C361)이고, 앞 판에서 본문에 덜 옮긴 번호 52 를 채웠다. 이 저장소의 글만 읽는 새 세션이 같은 행동을 하려면 여기에도 서야 한다.
- 이 저장소에는 반대로 시키는 줄이 있었다. `AGENTS.md:11` · `.claude/skills/blog-compose/SKILL.md` «발행» · `docs/claude-management.md` 는 레인이 사용자에게 «main 머지 · push 하면 배포됩니다» 라고 알리게 했다(C359). WORKFLOW 칸 2-3 은 답이 없어도 나아간다고 읽혔고(C360), 칸 20 은 토큰을 레포에 넘기지 않는다고 적었다(C357).
- 도구의 쓰는 길이 여러 문서에 흩어져 있었다. 안내대로 친 `npm run new "제목" …` 은 `--` 가 없어 분류와 플랫폼이 스크립트에 닿지 않았다(2026-12-18 세션 기록 · 이번에 다시 확인).
- 이 판부터 문서와 동작을 따로 잰다(C358). 재려면 행동 장면 표가 있어야 한다.

## 논의된 대안 (Options)

| 안 | 내용 | 장점 | 단점 | 판정 |
|---|---|---|---|---|
| A | 번호 63 · 반대 줄 · 도구 표 · 장면 표를 문서만 한 회차로 싣고, 절 구성과 이행 표 첫 판은 다음 건으로 둔다 | 반대로 시키는 줄이 한 착지로 사라진다 | `AGENTS.md` 의 나누기(T-013821)가 더 기다린다 | **채택** |
| B | T-013821 과 이행 표까지 한 회차에 싣는다 | 헌법 착지가 한 번으로 끝난다 | 심사 거리가 커져 반대 줄이 그만큼 오래 남는다 | 기각 |
| C | canon 을 가리키는 한 줄만 둔다 | 짧다 | 이 저장소의 글만 읽는 세션이 옛 행동을 한다 | 기각 |

## 토론 히스토리

- **보급과**(T-014244): 보급 한 장대로 받고, 이 줄에는 도구 표(C362)도 함께 청했다.
- **감독**(T-014246): 꼭 넣을 것과 다음 건을 갈랐다. `src/content` 는 건드리지 말고, 문서만 한 회차로 착지하라고 했다 → 대안 A.
- **에이전트**(이 레인이 고른 것과 까닭):
  - 통합선 레인은 canon C368 대로 상설에서 뺐다. 문면은 다음 판이지만 효력이 지금이고, 레포 글은 판 올림 때 고치라고 했다.
  - `npm run new` 의 `--` 는 글 안내 넷에서 고쳤다. `scripts/new-post.mjs` 의 도움말과 글 `hello-world` 는 코드와 글이라 남겼다.
  - 행동 장면의 일은 글 한 편으로 골랐다. 티켓 85 장 가운데 글 레인 몫이 44 로 가장 많다.
- **자체 감수**(새 감수자 · b77d00a · 1 회차 PASS · 막는 것 0): 번호 행 넷의 판정과 표 몇 줄을 짚었다 → C259 의 예외와 C303 의 세는 명령을 본문에 더하고, C245 · C323 을 «있다» 로 고치고, 장면 표와 도구 표의 행을 갈랐다. 미리보기 끄기와 요청 거두기 행은 한 도구를 상황에 따라 쓰는 것이라 가르지 않았다.
- **합의의 근거 둘**:
  - CLAUDE.md · AGENTS.md 고침의 합의: 사용자 원문 «CLAUDE.md 는 Rules.md의 특정 섹터를 보면되자나»(2026-12-29 14:56 KST) · «이제 각 레포의 클로드.md 에이전트.md 를 깃에 머지되도록 해줘»(2026-12-30 09:15 KST) — 둘 다 harness 민원과 창 · canon C362 ⑻ ⑽ · AMENDMENT §2 규칙 5(C30) · 법제처 T-013150 · T-013255
  - CLAUDE.md 고침의 합의: 이 판 올림이 받는 조문과 반대이던 줄 11 · C359 — canon AMENDMENT §2 규칙 5(C30) · SUPERVISOR §8 규칙 1-0(C93) · 법제처 T-013862

## Decision — 결정

보급 한 장 5 절의 열셋:

| # | 처분 |
|---|---|
| ① 판 | `docs/constitution/CANON_VERSION:1` «0.48.0» · 세 문서의 머리 |
| ② 정지점 | `docs/constitution/WORKFLOW.md:126` «**감독의 답을 받고 움직인다**» |
| ③ 머지 · push 알림 | `docs/constitution/WORKFLOW.md:399` «**`main` 알림 — §5 규칙 7**» |
| ④ 상위에만 있는 조문 · 자른 글 | `docs/constitution/WORKFLOW.md:208` «**이 저장소 헌법에 없고 canon 에 있으면» · `docs/constitution/WORKFLOW.md:209` «**잘라 본 것은 읽은 것이 아니다**» |
| ⑤ 상설 자리 · 줄 전체 | `docs/constitution/WORKFLOW.md:428` «- **없는 자리는 쉬는 자리가 아니다.**» · `docs/constitution/WORKFLOW.md:426` «- **줄 전체 가동**» |
| ⑥ 무응답 · 닫는 까닭 | `docs/constitution/WORKFLOW.md:417` «- **무응답**(C186)» · `docs/constitution/WORKFLOW.md:385` «처음부터 통합선에 넣을 커밋이 없는 일» |
| ⑦ 고장 신고 | `docs/constitution/RULES.md:221` «고장을 알리면서 확인하거나 고쳐 달라고 한 말은» · `docs/constitution/WORKFLOW.md:406` «**운영 고장의 완료 보고 — §4-4 의 덧**» · `docs/constitution/WORKFLOW.md:416` «- **자리를 모르는 고장 신고**(C144)» |
| ⑧ 이슈 행 · 상태 줄 | `docs/constitution/WORKFLOW.md:114` «**행은 그 기능의 레인이 쓴다.**» · `docs/constitution/AMENDMENT.md:41` «ADR 상태 줄은 사실을 적는다» · ADR-0015 ~ 0022 의 상태 줄에 착지 sha 를 채움 |
| ⑨ 걸리는 레포만 | C357 만 걸린다. C356 · C361 은 해당 없음. C239 는 지금 흐름 둘에 걸리지 않는다 |
| ⑩ 행동 장면 표 | `docs/constitution/INSTALL_PLAN.md:134` «## 행동 장면» — 32 행 |
| ⑪ 루트 `AGENTS.md` | 일부 — 블록 없음(`docs/constitution/RULES.md:124` «레포 `AGENTS.md` 에 canon «헌법 먼저» 블록이 없다») |
| ⑫ 완료 규칙의 뒤쪽 반 | `docs/constitution/WORKFLOW.md:168` «**착지 · 문서 상태 · 티켓 0 은 완료의 필요조건이지 증거가 아니다**» |
| ⑬ 묵은 권고 | 넷 모두 ADR-0016 이 이미 받았다(아래 ⑷) |

### ⑴ 번호(63)

| 번호 | 무엇 | 앞(bad0f9c) | 이 저장소 |
|---|---|---|---|
| C356 | 사용자가 짚은 값은 운영 로그에 원문으로 | 해당 없음 | 해당 없음 — 운영 로그를 남기는 서버가 없다(정적 사이트) |
| C357 | 접근 토큰은 레포 프로그램이 받음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:351` «**토큰은 연결 도구가 주고, 자료는 이 저장소의 프로그램이 내려받는다**» · 옛 줄 «토큰은 레포 코드에 넘기지 않는다» 를 갈음함 |
| C358 | 됐다는 말은 문서와 동작을 따로 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:339` «**«다 됐다» 는 잰 만큼만 말한다**» · `docs/constitution/INSTALL_PLAN.md:134` «## 행동 장면» |
| C359 | 머지 · push 는 한 줄로만 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:399` «**`main` 알림 — §5 규칙 7**» · `docs/constitution/WORKFLOW.md:403` «레인은 사용자에게 머지나 push 를 말하지 않는다» · 반대 줄 셋을 고침(아래 ⑺) |
| C360 | 감독의 답을 받고 움직임 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:126` «**감독의 답을 받고 움직인다**» |
| C361 | 운영 자원은 사람이 바꿈 | 해당 없음 | 해당 없음 — infra kind 가 아니고 클라우드 · 클러스터 자원이 없다 |
| C73 | ADR 상태 줄의 차례 | 일부 | 있다 — `docs/constitution/AMENDMENT.md:41` «ADR 상태 줄은 사실을 적는다» · `docs/constitution/AMENDMENT.md:44` «**착지 sha** 는 그때 적지 않고» |
| C74 | 변화 없으면 앞 보고에 덧음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:394` ««변화 없음 · 앞 보고 연장»» |
| C94 | 개정 초안은 상설 레인 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:327` «일하는 손은 상설 헌법 개정 레인» |
| C95 | 개정 초안은 상설 레인 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:327` «일하는 손은 상설 헌법 개정 레인» · C94 와 같은 자리 |
| C122 | 운영 고장이면 까닭 조회는 시킨 것 | 일부 | 있다 — `docs/constitution/RULES.md:221` «고장을 알리면서 확인하거나 고쳐 달라고 한 말은» |
| C144 | 넘김의 두 줄 · 자리 미정 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:415` «- **구조 자리와 지향 줄**(C144)» · `docs/constitution/WORKFLOW.md:416` «- **자리를 모르는 고장 신고**(C144)» |
| C150 | 사용자 보고의 꼴 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:387` «\| §4-4 사용자 보고 — 점호 양식과 평소 꼴 \|» |
| C155 | 이행 표의 분모 | 일부 | 일부 — `docs/constitution/RULES.md:123` «조문 이행 표 `docs/constitution/CONFORMANCE.md` 첫 판» · 표의 첫 판은 다음 건이다(감독이 정함) · 주인 상설 헌법 개정 레인 · 다시 보는 날 2027-01-31 |
| C186 | 답 없음은 티켓 시스템이 냄 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:417` «- **무응답**(C186)» |
| C188 | 문서만 요청의 길 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:186` «기계 락 없이 가드만 돈다(C188)» |
| C189 | 불변식의 시험 짝 | 일부 | 일부 — 이 번호는 «MUST 는 집행 수단과 한 짝» 이다. `docs/constitution/AMENDMENT.md:26` «**조문마다 집행 한 줄**» 이 있고, 주인이 없는 집행 대기 자리가 남아 있었다(정정 2027-01-01 · ADR-0024) |
| C200 | 구독이 깨움 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:397` «못 받은 것은 다시 걸 때 받는다 · C200» |
| C205 | 닫는 까닭 값 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:385` «처음부터 통합선에 넣을 커밋이 없는 일» |
| C213 | 점호는 실물로 · 올림 사다리 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:385` «올리는 차례는 첫 회차 감독» |
| C229 | 보류가 먼저 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:423` «- **재우는 차례**: 보류가 먼저다» |
| C230 | 줄 전체와 부분 가동 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:426` «- **줄 전체 가동**» |
| C238 | 감독 자리가 먼저 받음 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:384` «감독 세션이 새 지침을 다시 읽음» |
| C239 | BF 아닌 흐름의 순서도와 예외 | 있다 | 있다 — `docs/constitution/workflow/rootflow/exposure-flow.md:50` «canon C314 순서도와 C279 예외는 걸리지 않는다» · `docs/constitution/WORKFLOW.md:367` «새 rootflow 를 세울 때는» · 지금 흐름 둘은 단계 3 에서 시나리오 파일을 내지 않는다 |
| C245 | 모델 이름 대신 등급 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:154` «역할 → 등급은 canon 칸 4 표를 따른다» |
| C249 | 유령 락의 예외 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:188` «주인이 죽었어도 그 주인이 띄운 빌드가 아직 돌면 유령이 아니다» |
| C250 | 통합선 회차가 세는 것 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:187` «락 앞의 머지와 가드는 세지 않는다(C250)» |
| C255 | V1 대역 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:275` «레인 미리보기 dev 서버 · 포트 3310 ~ 3319(bind 로 고름)» |
| C259 | 시험 먼저 · 디버깅 정지선 · 감독 자리 | 일부 | 있다 — `docs/constitution/AMENDMENT.md:32` «고른 변화 밖의 나빠짐이면 고친다» · `docs/constitution/WORKFLOW.md:126` «감독 창만 빈 때는» |
| C265 | 원장의 깨우는 수단 · 주기 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:397` «원장 머리에 깨우는 수단을 적는다» |
| C269 | 계획서 §진행 의 꼴 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:119` «- **계획서의 §진행**» |
| C270 | 상위에만 있는 조문 · 잘라 본 글 · `AGENTS.md` 블록 | 일부 | 일부 — `docs/constitution/WORKFLOW.md:208` «**이 저장소 헌법에 없고 canon 에 있으면» · `docs/constitution/WORKFLOW.md:209` «**잘라 본 것은 읽은 것이 아니다**» · `docs/constitution/RULES.md:124` «레포 `AGENTS.md` 에 canon «헌법 먼저» 블록이 없다» · 블록만 남음: 생성기 집행 대기(T-011218) · 주인 상설 헌법 개정 레인 · 늦어도 2027-01-31 |
| C273 | base 바뀐 줄의 원장 차례 | 해당 없음 | 해당 없음 — base 를 옮긴 적이 없다(`docs/constitution/WORKFLOW.md` 칸 6 «base 를 옮길 때») |
| C278 | 이슈 행과 차례 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:114` «**행은 그 기능의 레인이 쓴다.**» · `docs/constitution/WORKFLOW.md:115` «**차례**: 사용자가 말로 정한 차례가 먼저다» · `docs/constitution/WORKFLOW.md:117` «**«자리 미정 — 조사 뒤» 로 받은 일**» |
| C279 | 행위별 예외 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:98` «- **행위별 예외**(canon C279» |
| C284 | 카드의 나이 · 질문은 받은 턴에 수락 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:387` «승인 카드 줄에 카드마다 나이를 적는다(C284)» · `docs/constitution/WORKFLOW.md:418` «질문 티켓은 받은 턴에 수락한다» |
| C285 | 공유 파일의 차례표 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:386` «감독이 차례표(쥔 레인 · 다음 레인 · 놓은 sha)» |
| C289 | 통합선 동시 회차 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:187` «\| 통합선 동시 회차(C289) \|» |
| C290 | 쥔 티켓의 나이 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:385` «**쥔 티켓의 나이**(C290)» |
| C294 | 도구 세션이 묻지 않고 까는 범위 | 해당 없음 | 해당 없음 — 도구 세션의 몫이다. 이 저장소에는 도구 레인이 아직 없다 |
| C296 | 기계 차례표와 자리 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:263` «- **무거운 작업은 기계 차례표를 거친다**» · `docs/constitution/WORKFLOW.md:389` «레인을 깨우기 전에 기계 자리를 받고» |
| C298 | 버그 조사 차례 ④ 의 낱말 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:363` «canon 칸 21 차례 ① ~ ⑨ 로 원인 확정 보고까지 간다» · 가리킴 — 차례는 canon 이 갖는다 |
| C299 | 운영 로그 읽기 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:293` «- **운영 로그 읽기**(canon C299 · C354» |
| C302 | 자격 파일의 꼴 | 일부 | 일부 — 방문 자료를 전역 도구로 읽어 걸린다. `README.md:38` «로그인은 사람이 직접 한다» 가 있고, 자격을 두는 자리의 줄이 없었다(정정 2027-01-01 · ADR-0024) |
| C303 | 세는 명령과 저장의 셋 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:351` «선언한 결과 꼴 밖이면 버리고 멈춘다(C303)» · `docs/constitution/WORKFLOW.md:358` «허용 표 · 식별 칸 처리 · 에이전트가 읽는 범위» |
| C305 | 지시를 되짚고 진행 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:212` «**사용자 지시는 이해한 것과 진행할 목표를 한두 줄로 되짚고» |
| C309 | 설치의 마른 돌림 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:340` «마른 돌림 → 차이표 → 적용 → 사후 확인» |
| C311 | 운영 고장의 완료 보고 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:406` «**운영 고장의 완료 보고 — §4-4 의 덧**» · `docs/constitution/WORKFLOW.md:410` «고친 레인이 감독에게 내는 완료 보고에는» |
| C315 | 실환경 DB 허가 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:291` «DB 쓰기와 DDL 은 막음이다(C315)» · 옛 줄은 DB 쓰기를 «매번 허가» 로 읽히게 했다 |
| C319 | 코드를 바꾸면 산출물도 확인 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:112` «- **코드를 바꾸면 BF 산출물도**» |
| C320 | 달성 n / m 의 단위 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:387` «커밋 · 착지 수를 쓰지 않는다(C320)» |
| C323 | BF 대상 폴더는 루트 폴더가 아님 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:137` «저장소 뿌리는 BF 대상 폴더가 아니다» |
| C332 | 구독 끊김 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:385` «**구독 끊김**(C258 · C332)» |
| C333 | 켠 산출물 지우기 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:181` «사용자가 그 종류를 한 번 켠 산출물(C333)» |
| C339 | 단일 진입점 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:102` «- **단일 진입점**(canon C339» · `docs/constitution/RULES.md:266` «### 9-7. 단일 진입점» |
| C343 | 통합선 수와 옛 줄 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:182` «\| 통합선 수(C343) \|» |
| C345 | 빌드 자리 · 큐 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:186` «\| 빌드 자리 · 큐(C345 · MUST) \|» · 과도 문장을 걷음 |
| C353 | 없는 자리와 쉬는 자리 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:428` «- **없는 자리는 쉬는 자리가 아니다.**» |
| C123 | RULES 와 WORKFLOW 의 가름선 | 있다 | 있다 — `docs/constitution/AMENDMENT.md:30` «일의 기록을 봐야 하면 WORKFLOW 다(C123)» · 이 판에서 바뀐 글 없음 |
| C159 | 심사 트레일러의 자리 | 있다 | 있다 — `docs/constitution/AMENDMENT.md:51` «Harness-Notify: review` 트레일러» · 이 판에서 바뀐 글 없음 |
| C236 | 설치 · 판 올림 flow | 있다 | 있다 — `docs/constitution/WORKFLOW.md:325` «## 칸 18 — 헌법 설치 · 판 올림 flow» · 이 판에서 바뀐 글 없음 |
| C310 | 실환경 로그와 DB 의 허가 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:291` «- **실환경 접근**(canon C243» · C315 가 dbt 쓰기 · DDL 을 막음으로 바꿨다(C315 행) |
| C349 | 조회할 것은 레포가 정함 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:350` «**무엇을 어떻게 조회할지는 이 저장소가 정한다**» · C357 이 토큰의 글을 바꿨다(C357 행) |

- 셈: 앞 = 있다 23 · 일부 22 · 없다 14 · 해당 없음 4 → 지금 = **있다 55 · 일부 4 · 없다 0 · 해당 없음 4**.

### ⑵ 0.47.0 감수(1d23acc) 뒤의 헌법 커밋(14)

| 결정 | 커밋 | 이 판과 부딪친 것 |
|---|---|---|
| ADR-0015 · 0016 | 2f161b6 · 82191cb · 03f7488 | 없음 |
| ADR-0017 | 8849342 · 76b892a | 없음 |
| ADR-0018 | 9c29962 · 1f03e41 | 없음 |
| ADR-0019 | 27be7dd · ca3c8fd | 없음 |
| ADR-0020 · 0021 | ce10b4b · b91a7cc · 7447e48 | 없음 |
| ADR-0022 | fa42405 · f25cd19 | 없음 — 단계 3 에서 시나리오 파일을 내지 않아 C239 가 걸리지 않는다 |

### ⑶ 번호 없는 MUST 절(21 · harness `desks/guide/supply/must-sections-0.47.0.md`)

| canon 절 | 앞(bad0f9c) | 이 저장소 |
|---|---|---|
| SUPERVISOR §1 정의 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:378` «\| §1 정의 \|» · `docs/constitution/WORKFLOW.md:374` «몸통 문장은 canon 이 소유한다» |
| SUPERVISOR §2 구성요소와 소유 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:380` «\| §2 구성요소 · 소유 \|» |
| SUPERVISOR §3 책임과 범위 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:381` «\| §3 책임 · 범위 \|» · `docs/constitution/WORKFLOW.md:374` «몸통 문장은 canon 이 소유한다» |
| SUPERVISOR §4-1 BF 생애 흐름 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:383` «\| §4-1 BF 생애 \|» |
| SUPERVISOR §4-2 매일 도는 흐름 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:384` «\| §4-2 매일 일곱 \|» |
| SUPERVISOR §4-4 사용자 보고 — 점호 양식과 평소 꼴 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:387` «\| §4-4 사용자 보고 — 점호 양식과 평소 꼴 \|» |
| SUPERVISOR §5 활용 의무 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:388` «\| §5 활용 의무 \|» · `docs/constitution/WORKFLOW.md:389` «\| §5 깨움 · 교대 · 마감 \|» |
| SUPERVISOR §6 넘김의 형식 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:244` «넘김의 꼴은 레인도 canon `SUPERVISOR.md` §6 대로다» · `docs/constitution/WORKFLOW.md:392` «\| §6 넘김 형식 \| canon 그대로» |
| SUPERVISOR §7 반환 성능 칸 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:393` «\| §7 반환 성능 칸 \| canon 칸 그대로» |
| SUPERVISOR §7-0 표준 성능 지표 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:231` «**성능 수는 한 꼴로 쓴다**(canon C164» |
| SUPERVISOR §8 개정과 공포 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:395` «\| §8 개정 · 공포 경계 \|» · `docs/constitution/WORKFLOW.md:180` «상설 레인 둘(헌법 · 도구» |
| WORKFLOW §-1 틀과 인스턴스 | 있다 | 있다 — `docs/constitution/CANON_VERSION:1` «0.48.0» · `docs/constitution/WORKFLOW.md:3` «틀: harness `canon/`» |
| WORKFLOW §0 지위 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:5` «canon 의 MUST 는 고르지 않고 따른다» |
| WORKTREE §0 지위 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:180` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §2 역할별 자리 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:180` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §3 생성 절차 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:180` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §3-1 이름 법칙 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:177` «\| 레인 가지 \|» |
| WORKTREE §4 지킬 것 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:180` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §5 생애 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:181` «\| 워크트리 지우기 \|» · `docs/constitution/WORKFLOW.md:180` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| AMENDMENT §2 공통 절차 | 있다 | 있다 — `docs/constitution/AMENDMENT.md:38` «0. **소유 확인**» · `docs/constitution/AMENDMENT.md:48` «7. **착지** —» |
| AMENDMENT §3-4 세션 주소 | 있다 | 있다 — `docs/constitution/AMENDMENT.md:52` «**세션 주소**(canon `AMENDMENT.md` §3-4 · MUST)» |

- 셈: 앞 = 있다 21 → 지금 = **있다 21 · 일부 0 · 없다 0 · 해당 없음 0**.

### ⑷ 묵은 권고

0.47.0 감수의 권고 넷(C239 · 집행 표기 · C152 · C208)은 ADR-0016 «결정» 표가 받아 `main-cicd`@3eb11f1 에 착지했다. 이번에 더 받을 것은 0 이다.

### ⑸ 시험한 줄과 옮긴 줄(C347)

- 시험한 줄 0 · 옮긴 줄 62(아래 꼴 판정의 규칙 문장 수다). 모두 canon 문장을 뜻 그대로 옮겼거나 이 저장소의 값을 채운 줄이다. 채운 값은 공개 페이지 주소 · `main` · 도구 표의 행 · 행동 장면의 행이다. 법제처 회신(T-014262)의 글 둘(구독을 거둔 자리의 예외 C332 · `main` 에 들어갔는지 묻는 말의 답 C359 풀이)은 canon 글을 옮긴 것이고 이 셈 밖이다.
- 스킬 `blog-humanize` 6 의 줄은 사용자가 보는 때(`main` 에 올라가기 전)를 바꾸지 않고 말만 바꿨다.

### ⑹ 꼴 판정(C344)

꼴 판정 — 규칙 문장 62 = 방식만 60 + 쌍 2.

| # | 문장(자리) | 판정 | 확인 방법 · 태도 |
|---|---|---|---|
| 1 | `docs/constitution/AMENDMENT.md:42` «적합이면** 심사한 head 위에 상태 줄만 바꾼 커밋 하나» | 방식만 | 심사 head 와 제출 head 사이의 차이 |
| 2 | `docs/constitution/AMENDMENT.md:42` «회신의 글과 상태 줄 밖의 문면이 섞이면 보통 심사다» | 방식만 | 그 커밋의 차이와 심사 티켓 |
| 3 | `docs/constitution/AMENDMENT.md:43` «꼴**: «채택 — 법제처 <티켓> 적합(심사 <head sha>)»» | 방식만 | 상태 줄의 글 |
| 4 | `docs/constitution/AMENDMENT.md:44` «이 레인의 다음 개정에서 줄 끝에» | 방식만 | 다음 개정 커밋의 상태 줄 차이 |
| 5 | `docs/constitution/WORKFLOW.md:114` «**행은 그 기능의 레인이 쓴다.**» | 방식만 | 행을 쓴 커밋의 가지 |
| 6 | `docs/constitution/WORKFLOW.md:115` «**차례**: 사용자가 말로 정한 차례가 먼저다» | 방식만 | 사용자 말과 첫 커밋의 차례 |
| 7 | `docs/constitution/WORKFLOW.md:116` «감독이 자기 창에서 사용자에게 한 줄로 알리고, 묻거나 기다리지 않는다. (C278)» | 방식만 | 그 창의 한 줄과 물음 수 0 |
| 8 | `docs/constitution/WORKFLOW.md:117` «티켓을 받은 턴에 증상이 보인 기능의 이슈 리스트에 행을 쓰고» | 방식만 | 행의 시각과 수락 시각 |
| 9 | `docs/constitution/WORKFLOW.md:117` «앞 행은 지우지 않고 상태를» | 방식만 | 이슈 리스트의 차이 |
| 10 | `docs/constitution/WORKFLOW.md:119` «둘 중 하나로 쓴다. 집행: 전역 훅 `bf-stop-guard`» | 방식만 | 계획서 §진행 의 꼴 |
| 11 | `docs/constitution/WORKFLOW.md:126` «답이 오기 전에는 물은 그 일(예: Execute)에 들어가지 않고» | 방식만 | 답 시각과 Execute 첫 커밋 |
| 12 | `docs/constitution/WORKFLOW.md:126` «감독이 아니라고 답한 일을 사용자에게 한 번 더 묻지 않는다» | 쌍 | 태도 «감독의 답을 받고 움직인다» · 확인 = 답 뒤에 같은 일을 물은 카드나 사람 티켓 |
| 13 | `docs/constitution/WORKFLOW.md:126` «감독 자리를 닫았으면 Execute 에 들어가지 않고» | 방식만 | 그 창의 한 줄과 Execute 커밋 |
| 14 | `docs/constitution/WORKFLOW.md:168` «**착지 · 문서 상태 · 티켓 0 은 완료의 필요조건이지 증거가 아니다**» | 방식만 | 완료 보고에 실린 잰 값 |
| 15 | `docs/constitution/WORKFLOW.md:180` «상설 레인 둘(헌법 · 도구» | 방식만 | 명부의 자리 |
| 16 | `docs/constitution/WORKFLOW.md:181` «조건을 모두 재서 서면 묻지 않는다» | 방식만 | 원장의 잰 값 |
| 17 | `docs/constitution/WORKFLOW.md:181` «행의 명령 하나로만 지우고, 거절되면 남긴다» | 방식만 | 지운 명령의 기록 |
| 18 | `docs/constitution/WORKFLOW.md:187` «락 앞의 머지와 가드는 세지 않는다(C250)» | 방식만 | 러너의 락 시각 |
| 19 | `docs/constitution/WORKFLOW.md:188` «표지를 걷지 않고 그 빌드가 끝나기를 기다린다» | 방식만 | 표지를 걷은 시각과 빌드 끝 시각 |
| 20 | `docs/constitution/WORKFLOW.md:207` «**헌법에 관해 모르면 짐작하지 않고 민원과에 묻는다**» | 방식만 | 물음 티켓 |
| 21 | `docs/constitution/WORKFLOW.md:208` «**이 저장소 헌법에 없고 canon 에 있으면» | 방식만 | 개정 넘김 티켓과 그 뒤의 행동 |
| 22 | `docs/constitution/WORKFLOW.md:209` «자르지 않고 끝까지 연다» | 방식만 | 조문을 연 호출의 출력 |
| 23 | `docs/constitution/WORKFLOW.md:209` «쥔 일의 조문이 대화에 보여도 다시 읽는다» | 방식만 | 압축 뒤 첫 결정보다 앞선 읽기 호출 |
| 24 | `docs/constitution/WORKFLOW.md:212` «**사용자 지시는 이해한 것과 진행할 목표를 한두 줄로 되짚고» | 방식만 | 지시 뒤 첫 도구 호출보다 앞선 글 |
| 25 | `docs/constitution/WORKFLOW.md:247` «배포를 건의하지도, 남았다고 알리지도 않는다(C311)» | 방식만 | 그 창의 글 |
| 26 | `docs/constitution/WORKFLOW.md:263` «막히면 우회하지 않고 줄을 선다» | 방식만 | 막힌 호출 뒤의 호출 기록 |
| 27 | `docs/constitution/WORKFLOW.md:291` «DB 쓰기와 DDL 은 막음이다(C315)» | 방식만 | 호출 기록의 쓰기 질의 수 0 |
| 28 | `docs/constitution/WORKFLOW.md:339` «이 값 없이 «설치가 다 됐다» 고 말하지 않는다» | 방식만 | 결과를 말한 글과 감수 기록의 두 값 |
| 29 | `docs/constitution/WORKFLOW.md:340` «마른 돌림 → 차이표 → 적용 → 사후 확인» | 방식만 | 설치 기록의 차례 |
| 30 | `docs/constitution/WORKFLOW.md:351` «선언에 이름으로 올린 프로그램만 접근 토큰을 청해 받고» | 방식만 | 선언의 이름과 청한 프로그램 |
| 31 | `docs/constitution/WORKFLOW.md:351` «로그인 파일을 열지 않고 갱신을 직접 부르지 않으며» | 방식만 | 프로그램의 시험 |
| 32 | `docs/constitution/WORKFLOW.md:351` «표 밖의 부름과 리다이렉트는 부르기 전에 막으며» | 방식만 | 프로그램의 시험 |
| 33 | `docs/constitution/WORKFLOW.md:385` «올리는 차례는 첫 회차 감독» | 방식만 | 티켓과 보고의 시각 |
| 34 | `docs/constitution/WORKFLOW.md:416` «두 줄 대신 «자리 미정 — 조사 뒤»» | 방식만 | 넘김의 칸 |
| 35 | `docs/constitution/WORKFLOW.md:415` «없으면 받는 쪽은 «맥락» 으로 반송한다» | 방식만 | 반송 티켓 |
| 36 | `docs/constitution/WORKFLOW.md:416` «감독은 고치기를 허락하기 전에 두 줄을 보고» | 방식만 | 조사 티켓의 두 줄과 허락의 시각 |
| 37 | `docs/constitution/WORKFLOW.md:417` ««답이 없다» 는 말을 사용자에게 따로 하지 않는다» | 방식만 | 그 창의 글 |
| 38 | `docs/constitution/WORKFLOW.md:418` «질문 티켓은 받은 턴에 수락한다» | 방식만 | 도착과 수락의 시각 |
| 39 | `docs/constitution/WORKFLOW.md:387` «승인 카드 줄에 카드마다 나이를 적는다(C284)» | 방식만 | 보고의 그 칸 |
| 40 | `docs/constitution/WORKFLOW.md:387` «커밋 · 착지 수를 쓰지 않는다(C320)» | 방식만 | 보고의 단위 |
| 41 | `docs/constitution/WORKFLOW.md:394` «새 보고를 내지 않고 앞 보고 티켓에» | 방식만 | 덧의 시각과 꼴 |
| 42 | `docs/constitution/WORKFLOW.md:385` «통합선 밖 커밋이 하나라도 있으면 이 길을 쓰지 않고 착지시킨다» | 방식만 | 닫는 까닭과 가지의 커밋 수 |
| 43 | `docs/constitution/WORKFLOW.md:391` «감독과 헌법 · 도구 레인은 `main` 이 살아 있는 동안 보관하지 않는다» | 방식만 | 앱의 보관 기록 |
| 44 | `docs/constitution/WORKFLOW.md:401` «감독은 `main` 에 올릴 모인 것을 한 줄로만 알린다» | 방식만 | 알림 글 |
| 45 | `docs/constitution/WORKFLOW.md:402` «사용자에게 내는 어떤 글에도 머지 · push 명령과» | 방식만 | 알림 글과 전역 훅의 기록 |
| 46 | `docs/constitution/WORKFLOW.md:403` «레인은 사용자에게 머지나 push 를 말하지 않는다» | 방식만 | 레인 창의 글 |
| 47 | `docs/constitution/WORKFLOW.md:408` «사용자에게 하는 완료 보고와 «끝났어?» 의 답에 사실 둘을 적는다» | 방식만 | 답에 실린 두 사실 |
| 48 | `docs/constitution/WORKFLOW.md:409` «배포를 남은 할 일로 적는 줄은 붙이지 않는다» | 방식만 | 답의 글 |
| 49 | `docs/constitution/WORKFLOW.md:410` «고친 레인이 감독에게 내는 완료 보고에는» | 방식만 | 완료 보고의 가지와 sha |
| 50 | `docs/constitution/WORKFLOW.md:426` «BF 가 아닌 흐름(검색 노출 · 긴 조사 등)의 일도» | 방식만 | 가동 청과 레인의 일 |
| 51 | `docs/constitution/WORKFLOW.md:427` «통합선 레인은 착지 제출이나 확인을 맡기는 감독만 두고» | 방식만 | 원장의 그 줄과 명부 |
| 52 | `docs/constitution/WORKFLOW.md:428` «가동 줄의 감독은 없는 자리를 알게 된 턴에 할 일이 없어도 연다» | 방식만 | 알게 된 시각과 연 시각 |
| 53 | `docs/constitution/WORKFLOW.md:428` ««문제 — 무엇 · 막힌 곳» 티켓 하나를 두고» | 방식만 | 그 티켓 |
| 54 | `docs/constitution/RULES.md:221` «고장을 알리면서 확인하거나 고쳐 달라고 한 말은» | 방식만 | 사용자 원문 · 난 환경 · 조회 기록의 차례 |
| 55 | `docs/constitution/RULES.md:274` «**손으로 칠 수 있어 보여도, 치기 전에 이 표에서 할 일을 먼저 찾는다.**» | 쌍 | 태도 «명령은 기억이 아니라 할 일에서 고른다» · 확인 = 세션 기록의 친 명령과 표의 행 |
| 56 | `docs/constitution/RULES.md:341` «행을 더하는 청을 상설 헌법 개정 레인에 티켓으로 낸다» | 방식만 | 그 티켓 |
| 57 | `docs/constitution/RULES.md:341` «같은 커밋에서 이 표의 행을 고친다» | 방식만 | 그 커밋의 차이 |
| 58 | `docs/constitution/RULES.md:342` «행이 있는데도 갔으면 막는 것을 청한다» | 방식만 | 세션 기록과 청 티켓 |
| 59 | `docs/constitution/RULES.md:342` «되돌릴 수 없는 길과 실환경에 닿는 길은 본 적이 없어도 청한다» | 방식만 | 표의 «막는 것 없음» 행과 청 티켓 |
| 60 | `AGENTS.md:11` «도구를 쓰기 전에 [RULES «도구 쓰는 길»]» | 방식만 | 세션 기록의 읽기 호출이 명령보다 앞 |
| 61 | `docs/constitution/AMENDMENT.md:32` «고른 변화 밖의 나빠짐이면 고친다» | 방식만 | 시험 표의 그 행과 고친 차이 |
| 62 | `docs/constitution/WORKFLOW.md:351` «선언한 결과 꼴 밖이면 버리고 멈춘다(C303)» | 방식만 | 프로그램의 시험 |

### ⑺ 지침 파일과 스킬의 옛 글과 새 글

| 자리 | 옛 글 | 새 글 | 까닭 |
|---|---|---|---|
| `AGENTS.md` 11 | `main` 머지와 push(= 공개 배포)는 하지 않는다. 착지하면 «통합선에 착지했습니다 · main 머지 · push 하면 배포됩니다» 라고 알린다 | `main` 머지와 push(= 공개 배포)는 하지 않고, 사용자에게 하자고 말하지도 않는다. 착지하면 감독에게 착지한 가지와 sha 를 보고한다 | C359 와 반대 |
| `AGENTS.md` 새 줄 | — | 도구를 쓰기 전에 RULES «도구 쓰는 길» 을 먼저 읽는다 | C362 ⑽ |
| `AGENTS.md` 14 | 저장소 설정(`gh api`)은 바꾸기 전에 사용자에게 확인한다 | 저장소 설정은 바꾸기 전에 사용자에게 확인한다 | C362 ⑻ |
| `AGENTS.md` 18 | 새 글은 `npm run new` 로 초안을 만들고, 사용자가 «발행» 이라고 할 때만 공개로 바꾼다(`--publish` 는 쓰지 않는다) — 명령은 WRITING_GUIDE | 새 글은 초안으로 만들고, 사용자가 «발행» 이라고 할 때만 공개로 바꾼다 — 명령은 RULES §10 | C362 ⑻ |
| 스킬 `blog-compose` «발행» | 통합선 착지 → «통합선에 착지했습니다 · main 머지 · push 하면 배포됩니다» | 통합선 착지 → 감독에게 착지한 가지와 sha 를 보고한다 | C359 와 반대 |
| 스킬 `blog-write` | 올리는 법을 알려 준다: GitHub Desktop … 또는 `git push …` 후 PR | 사용자에게 올리라고 말하지도 않는다. 올리는 방법은 사용자가 물을 때 답한다 | C359 와 반대 |

### ⑻ 도구 표의 후보를 뽑은 명령

`RULES.md` §10-1 의 ㉮ 와 ㉯ 를 뽑은 글이다. `python3 -I <이 글을 둔 파일> bad0f9c` 로 돌린다. ㉱ 는 canon C362 ⑺ 이 적은 명령으로 뽑았다.

```python
import re,subprocess,json,sys
ref=sys.argv[1]
def sh(*a): return subprocess.run(a,capture_output=True,text=True).stdout
files=sh('git','ls-tree','-r','--name-only',ref).split('\n')
a=[f for f in files if re.match(r'(scripts/.*\.(mjs|sh)|\.github/workflows/.*|\.claude/launch\.json|\.claude/skills/[^/]+/SKILL\.md)$',f)]
pk=json.loads(sh('git','show',ref+':package.json'))['scripts']
A=['npm run '+k for k in pk]+a
docs=[f for f in files if (f.startswith('docs/constitution/') and f.endswith('.md')) or f=='AGENTS.md']
first=r'(npm|npx|node|bash|git|gh|localci|svts|law|machine-budget|data-pass|astro|rsvg-convert|python3|grep|find|ls|sed|awk|wc|xargs|curl|bq|command|conformance-check|linestore|pkill|killall|rm)'
B={}
for d in docs:
  t=sh('git','show',ref+':'+d)
  for m in re.finditer(r'`([^`\n]+)`',t):
    c=m.group(1).strip()
    if re.match(first+r'(\s|$)',c):
      w=c.split(); n=1
      if w[0] in('npm','npx') : n=3 if len(w)>1 and w[1]=='run' else 2
      elif w[0] in('git','gh','localci','svts','law','machine-budget','data-pass','astro','node','bash'): n=2
      B.setdefault(' '.join(w[:n]),set()).add(d.split('/')[-1])
    m2=re.match(r'(blog-[a-z]+|supervisor-[a-z]+|business-flow|branch-out|sync-workspace-branch|release-for-test|local-cicd|idle|wake|svt|law|figma-[a-z-]+|data-pass|humanize-korean)$',c)
    if m2: B.setdefault('/'+c,set()).add(d.split('/')[-1])
print('A',len(A)); print('\n'.join(A)); print('B',len(B)); 
for k in sorted(B): print(k,'|',','.join(sorted(B[k])))
```

## Consequences — 영향

- **러너 전달 필수 줄**(보급 한 장 3 절 그대로):
  「0.48.0 은 이미 하던 것을 문면으로 올린 판이다. 달라지는 것 다섯: 정지점에서는 감독의 답을 받은 뒤 움직인다 — 기다리는 동안 다른 일은 잇는다(C360) · 머지와 push 는 무엇이 · 어느 sha 까지 · 어느 브랜치로만 한 줄로 알리고 명령은 붙이지 않는다(C359) · 레포 헌법에 없고 상위 헌법에 있으면 읽은 대로 하면서 개정으로 올린다(C270) · 붙은 창이 없는 상설 자리는 쉬는 것이 아니라 없는 자리라 알게 된 턴에 연다(C353) · 티켓에 답이 없다는 말은 연 쪽이 사용자에게 따로 하지 않는다(C186).」
- **집행**: 새 문면은 조문마다 적은 집행이 지킨다. 집행 대기는 셋이다 — 도구 표의 후보 가드(`RULES.md` §5) · `AGENTS.md` 블록의 생성기(T-011218) · 접근 토큰을 내주는 도구 판(tool).
- **남은 일**: 이행 표 첫 판과 `AGENTS.md` 나누기(T-013821)는 이 레인의 다음 건이다. `scripts/new-post.mjs` 의 도움말과 글 `hello-world` 에 남은 `--` 없는 명령은 코드와 글이라 감독에게 넘긴다.
- **되돌리는 비용**: 문서만이다. 코드와 가드 변경은 0 이다.
- **반영 대상**: `RULES.md` · `WORKFLOW.md` · `AMENDMENT.md` · `CHANGELOG.md` · `AGENTS.md`(`CLAUDE.md` 는 그 심링크).
