# ADR-0014: canon 0.47.0 판 올림 · 0.46.0 감수가 남긴 권고

- **상태**: 채택 — 법제처 T-011736 적합(심사 3ef3057) · 착지 main-cicd@6f82a0c
- **날짜**: 2026-12-26
- **범위**: RULES 판 줄 · WORKFLOW · AMENDMENT · 게이트 돌봄 흐름 · `CANON_VERSION` · `AGENTS.md` 표지 · 안내 문서 하나 · 스킬 둘
- **관련**: 레인 티켓 T-011720 · 보급 T-011719(보급 한 장 harness `desks/guide/pages/canon-0.47.0-supply.md`@d6b7727c2) · 권고 T-011157(감수 기록 harness `desks/guide/audits/2026-12-25-blog-0.46.0.md`@75332f506 4 절) · canon 공포 harness `main-cicd`@e465e2601 · 앞 판 ADR-0013 · CHANGELOG 2026-12-26

## Context — 발단

- canon 0.47.0 은 이미 효력이 있던 정오 아홉(C347 ~ C355)과 앞 행의 뒤 덧 여섯을 문면으로 올렸다. 새 규칙은 0 이다. 이 저장소가 착지해야 이 저장소 헌법만 읽는 새 세션이 같은 행동을 한다(보급 장 1 절).
- 이 저장소의 `WORKFLOW.md` 칸 15 에는 예외 없는 «prd 쓰기는 하지 않는다» 가 있었다. 칸 6 «빌드 자리 · 큐» 는 통합선을 손으로 받으라고 했는데, 설치된 `localci gate` 는 차례를 받은 뒤 스스로 받는다(도구 문서 `OWN_TREE_GATE.md` «차례» 2 · 보급과 T-011156 덧).
- 0.46.0 감수 ② 는 PASS 와 함께 막지 않는 권고 넷을 남겼다(T-011157). 법제처 T-011066 은 칸 6 «헌법을 어긴 자리» 의 빠진 뒷부분을 다음 개정에 얹으라고 했다(ADR-0013 Consequences).
- `RULES.md` §5 에는 «게이트 돌봄 흐름에 단계 4c · 4cb 두 행이 없다» 는 간극이 있었고, 채울 때가 «다음 헌법 개정이 먼저면 그때» 라 이번이 그 때다.
- 9cbbc6c(0.46.0 감수가 본 통합선) 뒤에 든 헌법 커밋은 0 이다.

## 논의된 대안 (Options)

| 안 | 내용 | 장점 | 단점 | 판정 |
|---|---|---|---|---|
| A | 보급 장 5 절의 열과 권고를 문서만 한 회차로 싣고, 코드 파일 둘(`.claude/launch.json` · `scripts/import-doc.mjs`)은 코드 레인에 넘긴다 | 빌드 없이 한 착지로 끝난다 | 4321 이 코드 두 곳에 잠시 남는다 | **채택** |
| B | 코드 두 파일까지 이 회차에 싣는다 | 권고 ⑴ 이 한 번에 닫힌다 | 문서만 회차가 아니게 되어 보급 장과 T-011720 의 «문서만 한 회차» 와 어긋난다 | 기각 |
| C | C355 · C354 를 canon 을 가리키는 한 줄로만 적는다 | 짧다 | 레포 헌법만 읽는 세션이 «앞 값 먼저» 와 «도구가 막는 대로» 를 놓친다. 옛 줄이 반대로 시키는 줄로 남는다(보급 장 6 절) | 기각 |

## 토론 히스토리

- **감독**(T-011720): 보급 장을 그대로 하고, T-011157 의 넷과 ADR-0013 의 칸 6 뒤 절반을 같은 회차에 싣고, 하지 않을 것은 까닭을 적으라고 했다.
- **에이전트**(이 레인이 고른 레포 값과 까닭):
  - 옛 «prd 쓰기는 하지 않는다» 를 지우지 않고 같은 줄에서 예외를 가리킨다. 사용자의 지시가 없으면 막음은 그대로다(보급 장 6 절).
  - C354 는 «집행 대기» 로 적는다. 도구 판 T-011353 이 아직 끝나지 않았다.
  - C349 의 선언 자리는 `RULES.md` §8 이다. 속성 · 데이터셋 번호는 레포에 적지 않고 도구 설정 장에 둔다(ADR-0008).
  - C345 의 «워크트리마다 빌드 한 벌» 은 켜지 않았다. 이 저장소 레인의 게이트가 자기 워크트리에서 초록으로 돈 것을 적은 티켓을 찾지 못했고, 이 워크트리의 게이트 기록 폴더(`.claude/localci/_gate`)도 비어 있다.
  - 재우는 차례는 «보류 먼저» 로 적는다. canon `SUPERVISOR.md` §5-2 규칙 2 본문은 아직 옛 차례이고, 효력은 C229 행이 갖는다(보급 장 6 절 · 법제처 T-011638).
- **자체 감수 ① 첫 회차**(독립 서브에이전트 · 36 행): 막는 것 0 · 일부 7(둘째 회차 막는 것 0 · 일부 1 — C349 의 선언 줄이 없다는 지적을 받아 `RULES.md` §8 에 세웠다). 옮기다 빠뜨린 조건(C229 · C351 · C353 의 주체와 조건 · C355 의 «화면만» 과 «먼저 권하지 않는다» · C152 의 상태 줄 예외와 심사 범위 · C349 의 선언 자리 · C239 의 두 행)을 짚어 모두 채웠다. 스킬의 포트 문장이 실물과 다르다는 지적도 받아 고쳤다.
- **감독**(T-011720 덧 2 · 3): ADR 번호 0014 를 확정했고(민원과 T-011728), 칸 3 `scripts` 의 하위 단위를 정했다.
- 토론은 이 판에서 새로 하지 않았다. 아홉은 canon 이 이미 정한 것이고, 판 올림은 사용자에게 묻지 않는다(canon `SUPERVISOR.md` §8).

## Decision — 결정

보급 장 5 절의 열:

| # | 처분 |
|---|---|
| ① 판 | `CANON_VERSION` 0.47.0 · 세 문서의 머리 · `AMENDMENT.md` §4 |
| ② 운영 쓰기 | 칸 15 «운영 화면 쓰기» · 앞 줄에서 예외를 가리킴 |
| ③ 운영 로그 | 칸 15 «운영 로그 읽기»(집행 대기) |
| ④ 줄의 상태 | §감독 «줄의 상태» 다섯 항목 · 칸 6 «워크트리 지우기» 의 보관 풀기 |
| ⑤ server 의 V1 먼저 | 해당 없음 — web 이고 V2 가 선다 |
| ⑥ 분석 자료 | 칸 20 새 줄(C349). C122 는 `RULES.md` §8 에 이미 있다 |
| ⑦ 옮긴 줄의 시험 | `AMENDMENT.md` §2 의 8 |
| ⑧ 사실 맞춤 · 셋째 FAIL | `AMENDMENT.md` §3 예외 · §5 |
| ⑨ 통합선 받기 | 칸 6 «빌드 자리 · 큐» |
| ⑩ 묵은 권고 | 아래 ⑷ |

### ⑴ 번호(9)

| 번호 | 무엇 | 앞(9cbbc6c) | 이 저장소 |
|---|---|---|---|
| C347 | 옮긴 줄은 두 문면 시험 밖 | 일부 | 있다 — `docs/constitution/AMENDMENT.md:32` «같은 착지에 있어도 돌린다(C347)» |
| C348 | V2 를 못 여는 server 는 V1 먼저 | 해당 없음 | 해당 없음 — server 의 줄이다. 이 저장소는 web 이고 V2(통합선 미리보기 3300)가 선다 |
| C349 | 조회할 자료 · 조건 · 칸은 레포가 정함 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:318` «**무엇을 어떻게 조회할지는 이 저장소가 정한다**» |
| C350 | tts-model 포트 | 해당 없음 | 해당 없음 — 다른 레포의 포트 값이다 |
| C351 | 시작 전 레인도 덮어 재움 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:370` «**아직 시작하지 않은 작업 레인**» |
| C352 | marketing 포트 | 해당 없음 | 해당 없음 — 다른 레포의 포트 값이다 |
| C353 | 보류는 모두 풀고 할 일 있는 자리만 깨움 · 남이 쥔 폴더 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:371` «- **BF 가 도는 줄**» · `docs/constitution/WORKFLOW.md:372` «- **남이 쥔 폴더**» · `docs/constitution/WORKFLOW.md:160` «다른 세션이 쥐었으면 그 폴더에서는» |
| C354 | 사용자가 직접 시킨 운영 로그 읽기 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:268` «**운영 로그 읽기**(canon C299 · C354 · MUST)» |
| C355 | 사용자가 짚어 시킨 운영 화면 쓰기 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:267` «**운영 화면 쓰기**(canon C355 · MUST)» · `docs/constitution/WORKFLOW.md:266` «예외는 아래 C355 하나다» |

- 셈: 앞 = 있다 0 · 일부 1 · 없다 5 · 해당 없음 3 → 지금 = **있다 6 · 일부 0 · 없다 0 · 해당 없음 3**.

### ⑵ 앞 행의 뒤 덧(6)

| 번호 | 무엇 | 앞(9cbbc6c) | 이 저장소 |
|---|---|---|---|
| C122 | 인용된 사용자 질문에 답하는 조회는 뒤 턴에도 | 있다 | 있다 — `docs/constitution/RULES.md:218` «그 질문에 답하는 조회는 뒤 턴에 해도 된다» |
| C152 | 사실 정정은 착지하고 그 턴에 sha 알림 | 일부 | 있다 — `docs/constitution/AMENDMENT.md:47` «**예외 — 사실 정정**(C152)» |
| C212 ⑴ | 도구 세션의 개발 밖 직군 배포 | 해당 없음 | 해당 없음 — 도구 세션의 몫이다 |
| C220 | 자체 감수 셋째 FAIL 의 길 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:64` «셋째 회차도 FAIL 이면**(C220)» |
| C229 | 보류 먼저 · 기다리는 작업 레인을 덮어 재움 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:368` «- **재우는 차례**» · `docs/constitution/WORKFLOW.md:369` «지금 할 일이 없는 작업 레인**» |
| C239 | 새 rootflow 의 단계는 열여섯 행 | 일부 | 있다 — `docs/constitution/workflow/rootflow/gate-care-flow.md:101` «단계 열여섯 행을 센다» · `docs/constitution/workflow/rootflow/gate-care-flow.md:58` «\| 4c \| DDD \|» · `docs/constitution/workflow/rootflow/gate-care-flow.md:59` «\| 4cb \| DDD 감사 \|» |

- 셈: 앞 = 있다 1 · 일부 2 · 없다 2 · 해당 없음 1 → 지금 = **있다 5 · 일부 0 · 없다 0 · 해당 없음 1**.

### ⑶ 번호 없는 MUST 절(21 · harness `desks/guide/supply/must-sections-0.47.0.md`@ed25888b8)

| canon 절 | 앞(9cbbc6c) | 이 저장소 |
|---|---|---|
| SUPERVISOR §1 정의 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:345` «\| §1 정의 \|» · `docs/constitution/WORKFLOW.md:341` «몸통 문장은 canon 이 소유한다» |
| SUPERVISOR §2 구성요소와 소유 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:347` «\| §2 구성요소 · 소유 \|» |
| SUPERVISOR §3 책임과 범위 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:348` «\| §3 책임 · 범위 \|» · `docs/constitution/WORKFLOW.md:341` «몸통 문장은 canon 이 소유한다» |
| SUPERVISOR §4-1 BF 생애 흐름 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:350` «\| §4-1 BF 생애 \|» |
| SUPERVISOR §4-2 매일 도는 흐름 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:351` «\| §4-2 매일 일곱 \|» |
| SUPERVISOR §4-4 점호 보고 양식 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:354` «\| §4-4 점호 보고 \| canon 양식 그대로» |
| SUPERVISOR §5 활용 의무 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:355` «\| §5 활용 의무 \| canon 그대로» · `docs/constitution/WORKFLOW.md:356` «\| §5 깨움 · 교대 · 마감 \|» |
| SUPERVISOR §6 넘김의 형식 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:219` «넘김의 꼴은 레인도 canon `SUPERVISOR.md` §6 대로다» · `docs/constitution/WORKFLOW.md:359` «\| §6 넘김 형식 \| canon 그대로» |
| SUPERVISOR §7 반환 성능 칸 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:360` «\| §7 반환 성능 칸 \| canon 칸 그대로» |
| SUPERVISOR §7-0 표준 성능 지표 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:206` «**성능 수는 한 꼴로 쓴다**(canon C164» |
| SUPERVISOR §8 개정과 공포 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:362` «\| §8 개정 · 공포 경계 \|» · `docs/constitution/WORKFLOW.md:159` «상설 레인 셋(헌법 · 도구 · 통합)» |
| WORKFLOW §-1 틀과 인스턴스 | 있다 | 있다 — `docs/constitution/CANON_VERSION:1` «0.47.0» · `docs/constitution/WORKFLOW.md:3` «틀: harness `canon/`» |
| WORKFLOW §0 지위 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:5` «canon 의 MUST 는 고르지 않고 따른다» |
| WORKTREE §0 지위 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:159` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §2 역할별 자리 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:159` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §3 생성 절차 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:159` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §3-1 이름 법칙 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:156` «\| 레인 가지 \|» |
| WORKTREE §4 지킬 것 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:159` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| WORKTREE §5 생애 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:160` «\| 워크트리 지우기 \|» · `docs/constitution/WORKFLOW.md:159` «\| 워크트리 \| canon `WORKTREE.md` 대로» |
| AMENDMENT §2 공통 절차 | 있다 | 있다 — `docs/constitution/AMENDMENT.md:38` «0. **소유 확인**» · `docs/constitution/AMENDMENT.md:45` «7. **착지** —» |
| AMENDMENT §3-4 세션 주소 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:49` «**세션 주소**(canon `AMENDMENT.md` §3-4 · MUST)» |

- 셈: 앞 = 있다 18 · 일부 1 · 없다 2 · 해당 없음 0 → 지금 = **있다 21 · 일부 0 · 없다 0 · 해당 없음 0**.

### ⑷ 묵은 권고(T-011157 의 넷 + ADR-0013 의 하나)

| 권고 | 처분 |
|---|---|
| ⑴ 미리보기 포트 4321 | 일부 고침 — `.claude/skills/blog-write/SKILL.md:116` «서버 주소는 띄운 서버가 알려 준 값이다» · `.claude/skills/blog-write/SKILL.md:138` «<띄운 서버가 알려 준 주소>». 고치지 않은 것: `.claude/launch.json` 과 `scripts/import-doc.mjs` 는 문서가 아니라서 이 회차에 섞으면 코드 회차가 된다. 감독이 따로 티켓을 낸다(T-011720 덧 2). 그때까지 스킬은 앱 미리보기가 4321 로 뜬다고 사실대로 적는다. `README.md` · `WRITING_GUIDE.md` · `scripts/setup.sh` 는 사람이 `npm run dev` 를 손으로 띄울 때의 실제 주소라 그대로 둔다 |
| ⑵ «이 표 하나» | 고침 — `docs/constitution/WORKFLOW.md:154` «헌법에서 이름을 값으로 적는 줄은 이 표 하나다» · `docs/constitution/WORKFLOW.md:163` «\| base 를 옮길 때(C334 · C335) \|». `docs/claude-management.md` 두 줄과 스킬 `blog-compose` 한 줄의 이름도 «통합선» 으로 바꿨다. 남은 이름은 `docs/constitution/` 의 기록 줄(sha 를 붙인 것)뿐이다 |
| ⑶ C79 · C346 · C266 의 빠진 구 | 고침 — `docs/constitution/WORKFLOW.md:265` «대여를 청해 기다린다» · `docs/constitution/WORKFLOW.md:164` «그런 요청이 없는 자리(통합선 레인 등)는» · `docs/constitution/WORKFLOW.md:239` «들이기로 한 결정의 자리» |
| ⑷ 칸 3 의 `scripts` | 고침 — `docs/constitution/WORKFLOW.md:118` «`scripts` 의 하위 단위 하나». 감독이 정했다(T-011720 덧 2) |
| ADR-0013 의 칸 6 뒤 절반 | 고침 — ⑶ 의 C346 줄과 같다 |

### ⑸ 시험한 줄과 옮긴 줄(C347)

- 시험한 줄 0 · 옮긴 줄 82. 이 수는 아래 꼴 판정의 규칙 문장 수다. canon 문장을 뜻 그대로 옮긴 것과 레포 값을 채운 것이다. 레포 값은 칸 3 의 `scripts` 하위 단위(감독이 정함) · 칸 20 의 선언 자리 · 게이트 돌봄 흐름의 정의서 자리(`docs/domain/gates.md`)다. 게이트 돌봄 흐름의 문장은 harness 틀 `gate-care-flow.md`@96a31b4cc 의 원문(canon C328 · C329 의 흐름 쪽 문면)이다. 이 저장소가 스스로 더하거나 뜻을 바꾼 규칙 문장은 0 이다.
- 칸 3 의 `scripts` 를 시험하지 않은 까닭: 대상 폴더의 자리는 canon 칸 3 이 레포 값으로 맡긴 칸이고, 단위는 canon 이 이미 정했다. 있던 값 하나를 그 단위에 맞는 자리로 채운 것이다.
- 스킬 `blog-write` 두 줄의 미리보기 주소는 사실 정정이라 시험 밖이다(`AMENDMENT.md` §2 의 8).

### ⑹ 꼴 판정(C344)

꼴 판정 — 규칙 문장 82 = 방식만 81 + 쌍 1.

| # | 문장(자리) | 판정 | 확인 방법 · 태도 |
|---|---|---|---|
| 1 | `docs/constitution/WORKFLOW.md:5` «canon 의 MUST 는 고르지 않고 따른다» | 쌍 | 태도 «고르지 않고 따른다» · 방식 «아직 다른 곳은 표지를 달고 간극 행에 적는다» · 확인 = 표지와 간극 행. 따랐는지는 사람 눈(까닭: 조문의 뜻을 읽어야 안다) |
| 2 | `docs/constitution/WORKFLOW.md:154` «헌법에서 이름을 값으로 적는 줄은 이 표 하나다» | 방식만 | `git grep` 으로 센 값 줄 수 1 |
| 3 | `docs/constitution/WORKFLOW.md:154` «다른 줄과 `AGENTS.md` 는 «통합선» 이라 쓴다» | 방식만 | `git grep` 으로 센 값 줄 수 0 |
| 4 | `docs/constitution/WORKFLOW.md:154` «뺀다(C335)» | 방식만 | 값 줄 셈에서 뺀 줄마다 sha 가 붙어 있음 |
| 5 | `docs/constitution/WORKFLOW.md:163` «안내문에서 옛 이름을 찾아 «값으로 쓴 줄 0» 으로 맞추고» | 방식만 | 심사 청에 실린 셈 |
| 6 | `docs/constitution/WORKFLOW.md:163` «그 셈을 판 적용 심사 청에 싣고» | 방식만 | 심사 청의 셈 칸 |
| 7 | `docs/constitution/WORKFLOW.md:160` «보관을 풀 때는 폴더를 먼저 본다» | 방식만 | `git worktree list` 를 읽은 기록이 다시 만든 때보다 앞섬 |
| 8 | `docs/constitution/WORKFLOW.md:160` «다른 세션이 쥐었으면 그 폴더에서는 아무것도 하지 않고» | 방식만 | 그 폴더의 HEAD 와 변경 상태가 그대로 |
| 9 | `docs/constitution/WORKFLOW.md:160` «폴더가 없거나 가지가 다르면 적어 둔 가지로» | 방식만 | 명부 짝과 `git worktree list` 의 경로 · 가지 |
| 10 | `docs/constitution/WORKFLOW.md:164` «차례표의 다음 «무거움» 작업 하나가 맨 뒤에 선다» | 방식만 | 판정 티켓에 적은 작업 id 와 끝난 시각 |
| 11 | `docs/constitution/WORKFLOW.md:118` «`scripts` 의 하위 단위 하나(가드 = `scripts/guards`» | 방식만 | 산출 파일의 경로 |
| 12 | `docs/constitution/WORKFLOW.md:118` «그 도구를 바꾸는 첫 코드 BF 가 폴더를 만들고» | 방식만 | 그 BF 의 산출 경로 |
| 13 | `docs/constitution/WORKFLOW.md:118` «지금 `scripts/` 바로 아래 있는 파일은 옮기지 않는다» | 방식만 | 이 착지의 바뀐 파일 목록 |
| 14 | `docs/constitution/WORKFLOW.md:165` «코드 레인은 차례를 청하기 전에 고침을 커밋한다» | 방식만 | 게이트 기록의 `clean_start` |
| 15 | `docs/constitution/WORKFLOW.md:165` «스스로 받으므로 손으로 받지 않는다» | 방식만 | 게이트 기록의 `receive` · `point` |
| 16 | `docs/constitution/WORKFLOW.md:165` «충돌하면 차례 밖에서 풀어 커밋한 뒤 다시 청한다» | 방식만 | 게이트의 rc 64 와 그 뒤 커밋 |
| 17 | `docs/constitution/WORKFLOW.md:165` «도는 동안 그 워크트리를 고치지 않는다» | 방식만 | 게이트 기록의 `fp_start` · `fp_end` |
| 18 | `docs/constitution/WORKFLOW.md:165` «시작과 끝의 HEAD 나 변경 상태가 다르면 그 결과를 쓰지 않는다» | 방식만 | 게이트의 rc 68 과 인용한 결과의 대조 |
| 19 | `docs/constitution/WORKFLOW.md:165` «받은 통합선 sha 와 돌린 HEAD sha 를 함께 적는다» | 방식만 | 보고에 적힌 sha 둘 |
| 20 | `docs/constitution/WORKFLOW.md:165` «본 이가 도구 판 · 커밋 sha · 끝값을 티켓에 적은 때부터» | 방식만 | 그 티켓의 세 값 |
| 21 | `docs/constitution/WORKFLOW.md:165` «레포마다 큐 하나는 도구가 큐를 옮긴 판을 깐 때부터다» | 방식만 | 설치된 도구 판과 큐 폴더 수 |
| 22 | `docs/constitution/WORKFLOW.md:219` «넘김의 꼴은 레인도 canon `SUPERVISOR.md` §6 대로다» | 방식만 | 티켓의 칸 |
| 23 | `docs/constitution/WORKFLOW.md:239` «들이기로 한 결정의 자리» | 방식만 | 제출 기록의 칸 |
| 24 | `docs/constitution/WORKFLOW.md:265` «도중에 바뀌면 안 되는 시나리오면 대여를 청해 기다린다» | 방식만 | 시나리오 머리의 sha 와 대여 기록 |
| 25 | `docs/constitution/WORKFLOW.md:266` «예외는 아래 C355 하나다» | 방식만 | prd 쓰기 기록마다 그 창의 사용자 지시 |
| 26 | `docs/constitution/WORKFLOW.md:267` «그 세션이 지시대로 한다» | 방식만 | 그 창 기록의 사용자 말과 쓰기 호출 |
| 27 | `docs/constitution/WORKFLOW.md:267` «쓰는 길은 사용자가 로그인한 그 서비스의 화면만이다» | 방식만 | 쓰기 호출의 도구 이름 |
| 28 | `docs/constitution/WORKFLOW.md:267` «짚은 것 밖의 쓰기는 새 지시를 받고» | 방식만 | 지시의 대상과 쓴 대상의 대조 |
| 29 | `docs/constitution/WORKFLOW.md:267` «대상이나 할 것이 빠졌으면 그 창에서 한 번에 묻는다» | 방식만 | 그 창의 물음 수 |
| 30 | `docs/constitution/WORKFLOW.md:267` «첫 쓰기 전에 앞 값을 파일로 남기고» | 방식만 | 티켓 덧의 시각이 첫 쓰기보다 앞섬 |
| 31 | `docs/constitution/WORKFLOW.md:267` «바뀐 줄과 나머지 줄의 대조를 같은 티켓에 한 줄로 적는다» | 방식만 | 티켓의 대조 줄 |
| 32 | `docs/constitution/WORKFLOW.md:267` «감독의 맡김 · 티켓 · 다른 창의 말은 허가가 아니다» | 방식만 | 그 창 기록에 사용자 말이 있음 |
| 33 | `docs/constitution/WORKFLOW.md:267` «운영에 쓰자고 먼저 권하지 않는다» | 방식만 | 지시보다 앞선 세션의 말 |
| 34 | `docs/constitution/WORKFLOW.md:267` «권한 창이나 훅이 막으면 우회하지 않고 그 창에서 사용자가 답한다» | 방식만 | 막힌 호출 뒤의 호출 기록 |
| 35 | `docs/constitution/WORKFLOW.md:267` «DB 직접 쓰기와 DDL 은 막음 그대로이고» | 방식만 | 쓰기 호출의 도구 이름 |
| 36 | `docs/constitution/WORKFLOW.md:268` «감독이 맡긴 티켓이 둘 다 있을 때 읽기만 한다» | 방식만 | 호출 기록의 터널 판정과 티켓 번호 |
| 37 | `docs/constitution/WORKFLOW.md:268` «이 감독 티켓을 갈음한다» | 방식만 | `svts show` 의 주인과 상태 |
| 38 | `docs/constitution/WORKFLOW.md:268` «읽는 자리는 명부에 붙은 자리이고 감독이 아니다» | 방식만 | 로그를 부른 세션의 명부 자리 |
| 39 | `docs/constitution/WORKFLOW.md:268` «되풀이되는 일은 그 창의 서 있는 티켓 한 장으로 하고» | 방식만 | 그 창의 산 티켓 수 |
| 40 | `docs/constitution/WORKFLOW.md:268` «읽을 때마다 환경 · 원천 · 질의 요지 한 줄을 그 티켓에 남긴다» | 방식만 | 로그 호출 수와 덧 수 |
| 41 | `docs/constitution/WORKFLOW.md:268` «사용자 표지(`--human`)는 사용자가 치고» | 방식만 | 세션 도구 호출의 `--human` 0 |
| 42 | `docs/constitution/WORKFLOW.md:268` «도구가 막는 대로 두고 우회하지 않는다» | 방식만 | 막힌 호출 뒤의 호출 기록 |
| 43 | `docs/constitution/WORKFLOW.md:318` «읽을 자료 · 조건 · 받을 칸을 정해 선언에 적고» | 방식만 | 선언과 실제 부름의 대조 · 사용자 물음 0 |
| 44 | `docs/constitution/WORKFLOW.md:318` «선언 자리는 `RULES.md` §8» | 방식만 | 그 줄의 유무 |
| 45 | `docs/constitution/WORKFLOW.md:318` «받는 프로그램은 거기 이름으로 올린 것만이다» | 방식만 | 받는 프로그램 이름과 선언의 대조 |
| 46 | `docs/constitution/WORKFLOW.md:318` «토큰은 레포 코드에 넘기지 않는다» | 방식만 | 넘어간 출력 · 환경 · 파일의 토큰 0 |
| 47 | `docs/constitution/WORKFLOW.md:368` «감독이 보류를 청하고, 보류가 선 것을 본 뒤» | 방식만 | 명부의 보류 시각과 구독 끔 시각 |
| 48 | `docs/constitution/WORKFLOW.md:369` «그 레인이 쥔 티켓을 모두 기다림(`svts block`)으로 묶게 하고» | 방식만 | block 과 보류 청의 시각 · 청에 적힌 번호나 날짜 |
| 49 | `docs/constitution/WORKFLOW.md:369` «기다리던 것이 오면 그 턴에 깨우기 차례를 연다» | 방식만 | 답이 온 시각과 가동 청의 시각 |
| 50 | `docs/constitution/WORKFLOW.md:370` «그 시작을 기다리는 사람 티켓 번호를 원장에 적고» | 방식만 | 원장의 번호와 시각 |
| 51 | `docs/constitution/WORKFLOW.md:370` «세션이 붙은 것을 안 턴에 줄 전체 가동을 청한다» | 방식만 | 붙음과 가동 청의 시각 |
| 52 | `docs/constitution/WORKFLOW.md:370` «사람을 기다리지 않고 시작할 수 있는 BF 가 있으면 idle 이 아니다» | 방식만 | 보류 청 때의 열린 BF 목록 |
| 53 | `docs/constitution/WORKFLOW.md:371` «감독은 상설 셋의 보류를 모두 푼다» | 방식만 | 명부의 보류 칸 |
| 54 | `docs/constitution/WORKFLOW.md:371` «깨우는 것은 지금 할 일(막히지 않은 티켓)이 있는 상설 자리뿐이고» | 방식만 | 깨운 줄과 그 자리의 열린 티켓 |
| 55 | `docs/constitution/WORKFLOW.md:371` «쉬는 자리로 공을 넘긴 쪽(여는 것 · 회신 · 반송 모두)이 그 턴에» | 방식만 | 넘긴 시각과 깨운 줄의 시각 |
| 56 | `docs/constitution/WORKFLOW.md:371` «열린 티켓이 있나 보고 다시 깨운다» | 방식만 | 점호 줄 |
| 57 | `docs/constitution/WORKFLOW.md:371` «보류가 비었는지와 보관이 아닌지를 확인한다» | 방식만 | 명부의 두 칸 |
| 58 | `docs/constitution/WORKFLOW.md:372` «쥐고 있으면 그 폴더에서는 아무것도 하지 않는다» | 방식만 | 그 폴더의 HEAD 와 변경 상태가 그대로 |
| 59 | `docs/constitution/WORKFLOW.md:372` «보관은 풀어 두되 옛 세션을 깨우지 않는다» | 방식만 | 명부의 보관 칸과 깨운 줄 |
| 60 | `docs/constitution/WORKFLOW.md:372` «새 세션을 열어 같은 자리에 붙이고 옛 세션은 보관한다» | 방식만 | 명부의 자리 이력 |
| 61 | `docs/constitution/WORKFLOW.md:372` «고정 가지를 자기 폴더에 붙이고 명부 짝을 고친다» | 방식만 | `git worktree list` 와 명부 짝 |
| 62 | `docs/constitution/AMENDMENT.md:32` «따라 지운 줄도 뺀다» | 방식만 | ADR 의 옮긴 줄 수 |
| 63 | `docs/constitution/AMENDMENT.md:32` «같은 착지에 있어도 돌린다(C347)» | 방식만 | ADR 의 시험한 줄 수와 두 문면의 결과 |
| 64 | `docs/constitution/AMENDMENT.md:47` «심사 회신을 기다리지 않고 통합선에 낼 수 있고» | 방식만 | 알린 티켓의 sha 와 시각 |
| 65 | `docs/constitution/AMENDMENT.md:47` «집행 가운데 하나라도 바뀌면 개정이라 착지 전에 심사받는다» | 방식만 | 심사 판정과 착지의 시각 |
| 66 | `docs/constitution/AMENDMENT.md:47` «한 커밋에 섞였으면 가르거나 통째로 심사받는다» | 방식만 | 그 커밋의 심사 기록 |
| 67 | `docs/constitution/AMENDMENT.md:47` «ADR 상태 줄 맞춤은 §3 의 3 그대로 심사도 확인도 없다» | 방식만 | 그 커밋의 차이가 상태 줄뿐 |
| 68 | `docs/constitution/AMENDMENT.md:45` «**착지** — 레인 가지 → 법제처 적합(새 조문이거나 규칙» | 방식만 | 심사 판정과 착지의 시각 |
| 69 | `docs/constitution/AMENDMENT.md:48` «- **심사**: 새 조문이거나 규칙» | 방식만 | 심사 티켓과 트레일러 |
| 70 | `docs/constitution/AMENDMENT.md:49` «세션을 가리키는 기록은 전체 세션 id 를 키로 적는다» | 방식만 | 기록의 세션 id |
| 71 | `docs/constitution/AMENDMENT.md:49` «이름은 그 id 를 찾을 때만 쓴다» | 방식만 | 기록의 키 칸 |
| 72 | `docs/constitution/AMENDMENT.md:64` «① 을 다시 돌리지 않고 사용자 답도 기다리지 않는다» | 방식만 | 셋째 FAIL 뒤 ① 을 돌린 기록 0 |
| 73 | `docs/constitution/AMENDMENT.md:64` «보급과가 민원과에 알림 한 장을 낸다» | 방식만 | 알림 티켓 |
| 74 | `docs/constitution/AMENDMENT.md:64` «막는 것만 고쳐 그 차이를 법제처 심사에 낸다» | 방식만 | 심사한 차이의 sha 범위 |
| 75 | `docs/constitution/AMENDMENT.md:64` «반송되면 같은 회차 안에서 고쳐 다시 심사받는다» | 방식만 | 반송과 다시 낸 심사의 티켓 |
| 76 | `docs/constitution/AMENDMENT.md:64` «적합이 나면 착지하고 보급과 감수(②)를 청한다» | 방식만 | 적합 · 착지 sha · ② 청의 차례 |
| 77 | `docs/constitution/workflow/rootflow/gate-care-flow.md:66` «3 · 4 · 4c 는 산출을 낸다» | 방식만 | 처분 표와 정의서의 행 |
| 78 | `docs/constitution/workflow/rootflow/gate-care-flow.md:66` «고칠 것이 0 이면 5 ~ 7 은» | 방식만 | 처분 표의 수와 단계 칸 |
| 79 | `docs/constitution/workflow/rootflow/gate-care-flow.md:58` «가드 도메인 정의서를 쓰거나 고친다» | 방식만 | 정의서의 커밋 |
| 80 | `docs/constitution/workflow/rootflow/gate-care-flow.md:59` «레드팀: 정의서의 자리가 실재하나» | 방식만 | 감사 기록 |
| 81 | `docs/constitution/workflow/rootflow/gate-care-flow.md:66` «1b · 3b · 4b · 4cb 의 레드팀도 돈다» | 방식만 | 감사 기록 |
| 82 | `docs/constitution/workflow/rootflow/gate-care-flow.md:101` «단계 열여섯 행을 센다» | 방식만 | 심사 기록의 행 수 |

## Consequences — 영향

- **러너 전달 필수 줄**(보급 장 3 절 그대로):
  「0.47.0 은 이미 하던 것을 문면으로 올린 판이다. 달라지는 것 다섯: 운영 쓰기는 사용자가 그 창에서 대상과 할 것을 짚어 직접 시켰으면 레인이 그 서비스 화면으로 한다 — 앞 값과 되돌리는 절차를 먼저 적고, DB 직접 쓰기와 DDL 은 막음 그대로다(C355) · 운영 로그는 사용자가 직접 연 티켓으로도 읽는다 — 도구가 깔린 뒤부터다(C354) · BF 가 도는 줄은 상설 셋의 보류를 모두 풀고, 할 일이 있는 자리만 깨운다(C353) · V2 를 못 여는 서버 레포는 V3 를 건의하기 전에 V1 을 한다(C348) · 판 올림으로 옮기기만 한 줄에는 두 문면 시험을 돌리지 않는다(C347).」
- **집행**: 새 문면은 리뷰(감독 대조 · 심사)가 지킨다. 집행 대기는 C354 의 도구 판(T-011353) · C349 의 레포 선언을 읽는 도구 판 · C345 의 레포 큐(T-010633)다.
- **남은 일**: 코드 파일 둘의 4321(`.claude/launch.json` · `scripts/import-doc.mjs`)은 감독이 따로 여는 티켓의 몫이다. `RULES.md` §5 에서 게이트 돌봄 흐름의 간극 한 행이 닫혔고, 새로 생긴 간극은 0 이다.
- **`AGENTS.md` 의 표지**: `RULES.md` §5 는 `AGENTS.md` 의 남은 줄이 C208 꼴과 다르다고 적는다. 그래서 맨 위에 canon `WORKFLOW.md` §0 규칙 9 의 «헌법과 다름» 표지를 이번에 달았다(감독 답 T-011720 덧 5). 남은 줄을 줄이는 일은 다음 헌법 회차에 한다.
- **되돌리는 비용**: 문서만이다. 코드와 가드 변경은 0 이다.
