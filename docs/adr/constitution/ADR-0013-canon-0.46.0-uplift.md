# ADR-0013: canon 0.46.0 판 올림 · 가지 kind 를 canon N1 의 일곱으로

- **상태**: 채택 — 법제처 T-011066 적합(심사 a28f098d) · 착지 `main-cicd`@fcf2b7b
- **날짜**: 2026-12-25
- **범위**: RULES · WORKFLOW · AMENDMENT · 새 `CANON_VERSION` · 새 `SINGLE_ENTRY.md` · `AGENTS.md` · 안내 문서 셋 · 스킬 둘
- **관련**: 레인 티켓 T-011010 · 보급 T-010706(보급 한 장 harness `desks/guide/pages/canon-0.46.0-supply.md`@adf290fd9) · 가지 kind 정오 T-010755 · ADR 번호 T-011045(민원과 확인) · canon 공포 harness `main-cicd`@551f9c192(행동 변경 줄 68e609101 · 읽은 판 4caf713e5) · 앞 판 ADR-0009 · CHANGELOG 2026-12-25

## Context — 발단

- canon 0.46.0 은 번호 55(새 규칙 37 · 정오 18)와 앞 행의 뒤 덧 29 를 문면으로 올렸다. 이 저장소가 착지해야 이 저장소 헌법만 읽는 새 세션이 같은 행동을 한다(보급 장 1 절).
- 가지 kind 가 canon 과 달랐다. `WORKFLOW.md` 칸 6 은 `post/` · `style/` · `config/` 를 정했는데, canon `WORKTREE.md` N1 은 일곱(`feat` · `fix` · `docs` · `chore` · `refactor` · `test` · `spike`)만 둔다(T-010755).
- 기준선은 앞 판 0.45.0 이다(감수 ② PASS T-008967). 그래서 대조 분모는 판 차이다.

## 논의된 대안 (Options)

| 안 | 내용 | 장점 | 단점 | 판정 |
|---|---|---|---|---|
| A | 보급 장 5 절 열둘 · 번호 55 · 덧 29 · 가지 kind 를 한 착지에 싣고, `CONFORMANCE.md` 첫 판만 날짜를 달아 미룬다 | 판 차이 분모를 한 번에 닫는다 | 착지 한 번이 커진다 | **채택** |
| B | `CONFORMANCE.md` 첫 판까지 이번에 쓴다 | 이행 표가 바로 선다 | 분모가 canon 조문 전부라 판 올림 착지가 그만큼 늦는다. 보급 장이 «판 올림을 막지 않는다» 로 정했다 | 기각 — 늦어도 2027-01-31 |
| C | 가지 kind 를 고치지 않고 `post` 를 레포 값으로 남긴다 | 안내 문서를 안 고친다 | canon N1 은 레포 값을 받는 칸이 아니다 | 기각 — T-010755 |

## 토론 히스토리

- **감독**(T-011010): 보급 장의 열둘을 한 착지로 싣고, 가지 kind 는 새 글 `feat` · 낸 글 고침 `fix` · 설정 `chore` 를 권했다. 지금 있는 가지 이름은 바꾸지 않는다.
- **민원과**(T-011045): 번호 0013 을 확인했다.
- **에이전트**(이 레인이 고른 레포 값과 까닭):
  - 단일 진입점 표는 `docs/constitution/SINGLE_ENTRY.md` 에 둔다. RULES 는 원칙과 주소만 갖는다(canon C339).
  - 도메인 정의서는 `docs/domain/<기능>.md` 에 둔다. 스타일과 화면이 `src/` 여러 층에 걸쳐 있어 기능 하나의 폴더가 없기 때문이다.
  - 행위별 예외의 서브 수는 등급 없이 둘 이상이다. 코드 BF 가 아직 0 건이라 등급을 가를 실물이 없다.
  - 글 BF 에는 4c · 4cb 를 걸지 않는다. canon C328 의 대상은 BF 갈래 셋이고, 글 BF 는 그 밖이다(WORKFLOW 칸 2-2 «글 BF(2-1)는 이 표 밖이다»).
  - 모양만 바꾸는 디자인 가지는 새로 만들면 `feat`, 고치면 `fix` 로 했다. N1 에 `style` 이 없다.
  - 점호 주기는 지금 값 2 시간 하나를 그대로 둔다(canon C265).
  - 번호 C213 · C192 는 «해당 없음» 으로 적지 않았다. 도구 몫은 집행 대기지만 사람 몫은 지금 걸린다(보급 장 6 절 · 법제처 T-010761).
- **자체 감수 ①**(작성자 아닌 서브에이전트 · 커밋 6e30607 을 읽음): 고칠 것 열여섯을 냈다. 뜻이 canon 과 반대인 것 하나(C330 — 마감 때 줄을 퇴역시킨다고 적음), 빠진 조건 열둘(C150 · C164 · C171 · C192 · C204 · C205 · C259 · C260 · C265 · C270 · C341 · 단계 4 의 API), 남은 옛 가지 이름 하나, 티켓 번호 없는 칸 하나, 값으로 적은 통합선 이름 하나(C335)다. canon 원문과 대조해 열여섯을 모두 고쳤다. 감수자의 셈은 ⑴ 있다 35 · 일부 11 · 없다 1 · 해당 없음 8, ⑵ 있다 19 · 일부 7 · 해당 없음 3 이었고, 아래 표는 고친 뒤의 셈이다.
- **물음**: 글 BF 에 C329 · C328 이 걸리는지는 감독을 거쳐 물었다(T-011010 의 덧). 답 = 걸리지 않는다. C329 는 «BF 갈래 셋 모두», C328 의 6 도 같은 대상이라 칸 2-1 은 고치지 않는다(법제처 T-011066).
- **합의 지점**: 판 올림은 사용자 결정 거리가 아니다. 레포 값이 맞는지는 법제처 심사와 보급과 감수 ② 가 판정한다.

## Decision — 결정

보급 장 5 절의 열둘:

| # | 세운 것 | 자리 |
|---|---|---|
| ① | 판 0.46.0 | `CANON_VERSION` · 세 문서 머리 · `AMENDMENT.md` §4 |
| ② | 단계 4c · 4cb | `WORKFLOW.md` 칸 2-2 단계 표 · 칸 3 |
| ③ | 흐름 순서도 · 행위별 예외 | `WORKFLOW.md` 칸 2-2 |
| ④ | 단일 진입점 | `RULES.md` §9-7 · `SINGLE_ENTRY.md`(행 여덟) |
| ⑤ | 넘김 문서의 셋 | `WORKFLOW.md` 칸 3 |
| ⑥ | 점호 두 줄 | `WORKFLOW.md` §감독 «§4-4 점호 보고» |
| ⑦ | 워크트리 승인 줄 + 예외 셋 | `WORKFLOW.md` 칸 6 «워크트리 지우기» |
| ⑧ | 실환경 접근 | `WORKFLOW.md` 칸 15 |
| ⑨ | 기계 전제 | `README.md` «이 저장소에서 일하기 전에» · `WORKFLOW.md` 칸 18 |
| ⑩ | 꼴 판정 | `AMENDMENT.md` §2 의 7 |
| ⑪ | `CONFORMANCE.md` 첫 판 | 미룸 — `RULES.md` §5 간극(늦어도 2027-01-31) |
| ⑫ | 지침 파일 꼴 | `AGENTS.md` — 이번에 고친 두 줄. 나머지는 `RULES.md` §5 간극 |

- **가지 kind**: `WORKFLOW.md` 칸 2-1 단계 0 · 칸 6 «레인 가지», `AGENTS.md`, `WRITING_GUIDE.md` 여섯 줄, `docs/claude-management.md`, 스킬 `blog-write` 두 줄 · `blog-humanize` 한 줄. 커밋 메시지 접두어는 가지 kind 와 다른 것이라 그대로다.
- **함께 고친 낡은 사실**: 게이트 대장 «지금은 없다»(이미 있음) · 스킬 «넷»(실제 다섯) · 도구 이름 `firebase-ga` → `data-pass` · `ga-sync` 와 `ga-show` 는 설치됨 · 지난 확인 때를 달력 날짜로.
- **kind 판**: web-kind 는 받을 새 판이 없다.
- 게이트 돌봄 틀의 4c · 4cb 두 행은 이번에 받지 않았다. 보급 장이 다음 개정에서 받아도 된다고 했다. `RULES.md` §5 에 날짜를 단 간극 행을 두었다.

### ⑴ 판 차이 대조 표(번호 55)

| 번호 | 무엇 | 앞(4304822) | 이 저장소 |
|---|---|---|---|
| C25 | prd 로그에 자격 증명 원문 금지 | 해당 없음 | 해당 없음 — server 레포의 로그 규칙이다. 이 저장소에는 서버도 로그도 없다. 공개 글의 비밀값은 R-BLOG-PUBLIC-SAFE 가 막는다 |
| C28 | 감독 두 겹을 단계로 · canon 은 이름과 § 로 인용 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:346` «\| §4-1 BF 생애 \|» · `docs/constitution/WORKFLOW.md:347` «\| §4-2 매일 일곱 \|» |
| C123 | RULES ↔ WORKFLOW 가름선 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:30` «일의 기록을 봐야 하면 WORKFLOW 다(C123)» |
| C133 | strategy kind 행 | 해당 없음 | 해당 없음 — harness `targets.yaml` 의 kind 목록이다. 이 저장소는 kind web 이다 |
| C150 | 보고 문장의 주어 · 거둔 넘김 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:350` «스스로 거두지 않는다(C150)» |
| C151 | 활성 레인 수를 세는 법 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**활성 레인 수**(C151)» |
| C152 | «착지 전» = 통합선 착지 전 | 일부 | 있다 — `docs/constitution/AMENDMENT.md:48` ««착지 전» 은 통합선 착지 전이다(C152)» |
| C153 | jenkins V3 환경 | 해당 없음 | 해당 없음 — jenkins kind 의 검증 단이다 |
| C154 | 감독이 일을 받는 차례(SHOULD) | 없다 | 있다 — `docs/constitution/WORKFLOW.md:345` «\| §4 일 받기(C154 · SHOULD) \|» |
| C155 | 조문 이행 표 `CONFORMANCE.md` 첫 판 | 없다 | 일부 — 첫 판을 이번에 쓰지 않았다. 판 올림을 막지 않는 항목이고 늦어도 2027-01-31 이다 · `docs/constitution/RULES.md:124` «조문 이행 표 `docs/constitution/CONFORMANCE.md` 첫 판» |
| C156 | canon 본문의 번호 꼬리표 정리 | 해당 없음 | 해당 없음 — canon 본문의 표지 일이다. 이 저장소가 할 일은 없다 |
| C157 | 틀 고유 번호 F | 해당 없음 | 해당 없음 — 번호를 매기는 harness 와 팀 하네스 틀에만 걸린다(보급 장 4 절 «줄을 두지 않는 새 규칙 셋») |
| C158 | 헌법에 관해 모르면 민원과 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:185` «헌법에 관해 모르면 짐작하지 않고 민원과에 묻는다» |
| C159 | 트레일러는 끝 한 문단 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:48` «빈 줄 없이 잇는다» |
| C160 | RULES 문장의 주어는 역할 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:30` «RULES 문장의 주어는 역할이다» |
| C163 | 감독 자리가 헌법 착지를 먼저 받음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:347` «감독 자리가 먼저 받는다» |
| C164 | 성능 수의 한 꼴 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:205` «성능 수는 한 꼴로 쓴다» |
| C165 | 보여주기 페이지 `.md` + `.html` | 없다 | 있다 — `docs/constitution/WORKFLOW.md:129` «보여주기 페이지는 `.md` 와 `.html` 한 쌍으로 커밋한다» |
| C166 | 교대가 옮기는 자리 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:352` «자리 다섯(명부 감독 행» |
| C168 | 플로우 주인의 셋 · 적재 · 도구 지표 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:16` «플로우 주인은 셋을 갖춘다» · `docs/constitution/WORKFLOW.md:206` «적재 여섯(착지» |
| C171 | 약속 장부 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:26` «**약속 장부**(C171 · MUST)» |
| C190 | `CANON_VERSION` 한 줄 | 없다 | 있다 — `docs/constitution/CANON_VERSION:1` «0.46.0» · `docs/constitution/AMENDMENT.md:52` «**정본은 `docs/constitution/CANON_VERSION`**» |
| C191 | 세션 제목 = 명부 이름 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:158` «세션 제목은 명부 이름과 글자까지 같게» |
| C192 | 닫힌 base 에 새 일을 내지 않음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:161` «\| 닫힌 base(C192 · MUST) \|» |
| C193 | 보급 완료를 읽는 자리 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:358` «보급 완료 = 그 값 + 감독 워크트리 일치다(C193)» |
| C200 | 티켓 시스템 재설계 문면 | 해당 없음 | 해당 없음 — 이미 도는 티켓 시스템에 canon 글을 맞춘 것이다(보급 장 4 절 «줄을 두지 않는 새 규칙 셋») |
| C201 | 팀 하네스의 티켓 시스템 | 해당 없음 | 해당 없음 — 팀 하네스를 받는 다른 기계의 설치 때 걸린다(보급 장 4 절 같은 줄) |
| C204 | 자리와 세션은 한 몸 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**자리와 세션은 한 몸**(C204)» |
| C205 | 레인을 닫는 까닭 값 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**닫는 까닭 값**(C205)» |
| C208 | 지침 파일은 행동 + 주소 | 일부 | 일부 — 이번에 고친 줄만 그 꼴이다. 나머지는 간극 행이다 · `AGENTS.md:20` «(판 = `docs/constitution/CANON_VERSION`)» · `docs/constitution/RULES.md:126` ««행동 + 주소» 꼴로 다 줄이지 않았다» |
| C213 | 점호마다 실물로 잼 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**실물로 잰다**(C213)» |
| C279 | 행위별 예외 · 서브 둘 × 열 건 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:85` «**행위별 예외**(canon C279 · MUST)» |
| C306 | 넘김 문서의 셋 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:128` «넘김 문서는 API 마다 셋을 함께 적는다» |
| C314 | 기능마다 흐름 순서도 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:84` «**흐름 순서도**(canon C314 · MUST)» |
| C324 | 새 절 머리의 고유 열쇠 | 해당 없음 | 해당 없음 — canon 문서의 절 이름 규칙이다. 이 저장소의 새 절 머리는 옛 머리와 겹치지 않는다 |
| C325 | 확인 날짜는 달력 날짜 | 일부 | 있다 — `docs/constitution/RULES.md:113` «가드 또는 리뷰 줄 · 확인 날짜» · `docs/constitution/WORKFLOW.md:321` «저장에는 사용자 합의와 셋» |
| C327 | 적용은 모든 줄 · 깨움은 나눠서 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:358` «깨움은 나눠서 한다(C327)» |
| C328 | 도메인 정의서 4c · 4cb | 없다 | 있다 — `docs/constitution/WORKFLOW.md:86` «**단계 4c 도메인 정의서**(canon C328 · MUST)» · `docs/constitution/WORKFLOW.md:76` «\| 4cb \| DDD 감사 \|» |
| C329 | BDD · SDD · DDD 에 «해당 없음» 없음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:83` «BDD · SDD · DDD 에는 «해당 없음» 출구가 없다**» |
| C330 | 마감 때 남은 요청 처분 · 줄은 핫픽스 대기 뒤 퇴역 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:352` «줄은 마감 때 걷지 않고» |
| C331 | 깨우기 전에 기계 자리 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:352` «레인을 깨우기 전에 기계 자리를 받고» |
| C332 | 구독 예외 시범 · 되깨움 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**구독 끊김**(C258 · C332)» |
| C333 | 다 쓴 산출물 — 종류마다 한 번 켬 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:159` «③ 사용자가 그 종류를 한 번 켠 산출물(C333)» |
| C334 | 마감 뒤 7 일 핫픽스 대기 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:162` «핫픽스 대기로 7 일 그대로 둔다» |
| C335 | base 를 옮길 때 옛 이름 0 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:162` «\| base 를 옮길 때(C334 · C335) \|» · `docs/constitution/WORKFLOW.md:153` «이름을 값으로 적는 자리는 이 표 하나다» |
| C336 | 이슈 표에 개인정보 · 전사 원문 · 비밀 금지 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:100` «원문 전사 · 비밀을 싣지 않고» |
| C338 | 서버 시한은 도구 기본값 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:263` «**서버 시한**(canon C338)» |
| C339 | 단일 진입점 | 없다 | 있다 — `docs/constitution/RULES.md:263` «### 9-7. 단일 진입점 (M11» · `docs/constitution/SINGLE_ENTRY.md:1` «# 단일 진입점 표» · `docs/constitution/WORKFLOW.md:89` «**단일 진입점**(canon C339 · MUST)» |
| C340 | 끝난 레인은 그 점호에 닫고 보관 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**끝난 레인은 그 점호에 닫고 보관한다**(C340)» · `docs/constitution/WORKFLOW.md:350` «쉬는 레인 n · 끝나서 닫음 a» |
| C341 | 보관한 창의 폴더 · 다섯 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:159` «① 보관한 창의 폴더(C341» |
| C342 | 설치본 점검 · 기계 전제 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:305` «**설치본 점검**(canon C342 · MUST)» · `README.md:28` «### 이 저장소에서 일하기 전에» |
| C343 | 통합선 수 · 밀려난 줄의 폴더와 로그 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:160` «\| 통합선 수(C343) \|» · `docs/constitution/WORKFLOW.md:350` «활성 n · 직전 <base>» |
| C344 | 꼴 판정 | 없다 | 있다 — `docs/constitution/AMENDMENT.md:31` «**꼴 판정**(canon `AMENDMENT.md` §2 · C344 · MUST)» |
| C345 | 작업 워크트리에서 빌드 · 레포마다 큐 하나 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:164` «\| 빌드 자리 · 큐(C345) \|» |
| C346 | 어김이 확정되면 다음 요청은 맨 뒤 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:163` «\| 헌법을 어긴 자리(C346 · MUST) \|» |

- 셈(⑴): 앞 = 있다 1 · 일부 3 · 없다 43 · 해당 없음 8 → 지금 = **있다 45 · 일부 2 · 없다 0 · 해당 없음 8**.

### ⑵ 앞 행의 뒤 덧(29)

| 번호 | 무엇 | 앞(4304822) | 이 저장소 |
|---|---|---|---|
| C79 | 보기만 할 때는 빌리지 않음 · 앞뒤 sha | 없다 | 있다 — `docs/constitution/WORKFLOW.md:264` «**보기만 할 때는 빌리지 않는다**(canon C79)» |
| C122 | 운영 자료는 사용자가 시킨 질문에만 | 일부 | 있다 — `docs/constitution/RULES.md:218` «원문에 없는 새 질문은 그 원문을 새로 받는다. (C122)» · `docs/constitution/WORKFLOW.md:314` «사용자가 시킨 질문에만 · C122» |
| C177 | server 의 V1 · V2 는 어느 판을 봤나로 | 해당 없음 | 해당 없음 — 덧의 주어가 server 레포의 시나리오다. 이 저장소의 V1 은 레인 미리보기, V2 는 통합선 미리보기로 이미 판이 갈린다 |
| C178 | 결정마다 «근거» 줄에 티켓 번호 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:186` «**사용자 결정마다 티켓 번호**(canon C178 · MUST)» |
| C181 | 보관 전 세 확인 · 딸린 창 · 묻지 않음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «보관 전에 셋을 잰다(C181)» |
| C188 | 문서 큐 → 레포 큐 하나 안의 길 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:227` «\| 문서만 — 바뀐 파일이 모두» · `docs/constitution/WORKFLOW.md:164` «\| 빌드 자리 · 큐(C345) \|» |
| C195 | «기계에 큐 둘» 은 C345 가 갈음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:164` «큐는 레포마다 하나인 꼴이다» |
| C199 | «제출 커밋 사본» 은 C345 가 갈음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:164` «지금 길(러너 빌드 사본» |
| C223 | 끝글 훅을 걷음 · 도구 결함은 그 턴에 티켓 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:351` «도구 결함을 본 세션은 그 턴에 티켓 한 장을 낸다» |
| C228 | 점호가 돌아왔으면 따로 보고 안 함 · idle 은 구독만 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:354` «idle 감독은 구독만 두고» · `docs/constitution/WORKFLOW.md:360` «재시작마다 다시 건다» |
| C230 | 상설은 보관하지 않고 재움 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:354` «재우고 보관하지 않는다(C228 · C230 · C247)» |
| C231 | 회차 표지 | 일부 | 일부 — 레포 선언이 아직 회차 종류를 짐작한다. 앞 판부터 있던 간극이다 · `docs/constitution/RULES.md:121` «레포 선언이 회차 종류를 `HEAD^1..HEAD` 로 짐작한다» |
| C240 | 같은 판 base 가 둘인 레포의 이름 꼴 | 해당 없음 | 해당 없음 — 이 저장소는 base 가 `main` 하나다 |
| C243 | dbt · stg 의 읽기 밖 접근은 매번 허가 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:265` «**실환경 접근**(canon C243 ⑵ · MUST)» |
| C247 | 겪은 결함의 본문 자리 정정 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:351` «도구 결함을 본 세션은 그 턴에 티켓 한 장을 낸다» · `docs/constitution/WORKFLOW.md:354` «C228 · C230 · C247» |
| C255 | V1 포트는 그 행의 대역 | 있다 | 있다 — `docs/constitution/WORKFLOW.md:249` «\| V1 \| 레인 미리보기 dev 서버 · 포트 3310 ~ 3319» |
| C258 | 구독 끊김으로 세는 자리 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**구독 끊김**(C258 · C332)» |
| C259 | 정지선 ⑵ · 질문 가르기 ⑷ · 개정 시험 ⑸ · 기록 넷 ⑹㉮ | 없다 | 있다 — `docs/constitution/WORKFLOW.md:87` «**디버깅 정지선**(canon C259 ⑵ · MUST)» · `docs/constitution/WORKFLOW.md:107` «**질문 가르기**(canon C259 ⑷ · MUST)» · `docs/constitution/AMENDMENT.md:32` «**개정에도 시험 먼저**» |
| C260 | 구조 결정은 하나씩 ⑵ | 없다 | 있다 — `docs/constitution/WORKFLOW.md:88` «**구조 인터뷰**(canon C260 · MUST)» |
| C263 | 워크플로우 제안 칸을 본다 · 짚은 것 칸은 따로 두지 않음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:350` «레인 done 의 워크플로우 제안 칸을 본다» |
| C265 | 원장 머리에 깨우는 수단 ⑶ · 레인 대기 중 감독 몫 | 일부 | 있다 — `docs/constitution/WORKFLOW.md:360` «원장 머리에 깨우는 수단을 적는다» · `docs/constitution/WORKFLOW.md:348` «**레인 대기 중 감독 몫**(C265)» · `docs/constitution/WORKFLOW.md:360` «점호 주기 = 감독 매 턴 시작 + 2 시간» |
| C266 | 제출 기록의 칸 ⑵5 · 설치본 다시 설치 ⑷ | 일부 | 일부 — 정확한 판을 설정으로 강제하는 것이 남았다. 앞 판부터 있던 간극이다 · `docs/constitution/WORKFLOW.md:238` «**새 의존을 들일 때**(canon C266» · `docs/constitution/RULES.md:122` «새 의존을 들일 때 정확한 판을 레포 설정으로 강제하지 않는다» |
| C270 | 편법으로 넘어가지 않음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:187` «편법 · 피해가기로 넘어가지 않는다» |
| C285 | 공유 파일 차례표 · base 당김 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:349` «그동안 통합선만 보고 판정하지 않는다(C285)» |
| C290 | 쥔 티켓의 나이 ⑴ | 없다 | 있다 — `docs/constitution/WORKFLOW.md:348` «**쥔 티켓의 나이**(C290)» |
| C294 | 설치 상설 승인의 넷째 범위 | 해당 없음 | 해당 없음 — 주어가 전역 도구를 설치하는 tool 과 그 판을 판정하는 법제처다. 이 저장소의 세션은 전역 도구를 설치하지 않는다 |
| C296 | 기계 차례표 · 한꺼번에 깨우지 않음 | 없다 | 있다 — `docs/constitution/WORKFLOW.md:237` «무거운 작업은 기계 차례표를 거친다» · `docs/constitution/WORKFLOW.md:352` «여럿을 한꺼번에 깨우지 않는다(C296 · C331)» |
| C297 | 문제의 크기로 다섯을 빼지 않음 | 일부 | 있다 — `docs/constitution/RULES.md:76` «문제가 작다고 다섯을 빼지 않고» |
| C303 | 저장 길의 불변식 | 일부 | 일부 — 저장 길의 셋(허용 표 · 식별 칸 처리 · 읽는 범위)을 재지 않았다. 공란 행이 날짜와 함께 있다 · `docs/constitution/WORKFLOW.md:321` «저장에는 사용자 합의와 셋» |

- 셈(⑵): 앞 = 있다 1 · 일부 8 · 없다 17 · 해당 없음 3 → 지금 = **있다 23 · 일부 3 · 없다 0 · 해당 없음 3**.

## Consequences — 영향

- **러너 전달 필수 줄**(보급 장 3 절 그대로):
  「0.46.0 은 이미 하던 것 대부분을 문면으로 올린 판이다. 새로 걸리는 것 여덟: 헌법을 어긴 것이 확정되면 그 자리의 다음 요청 하나는 줄의 맨 뒤다(C346) · BDD 는 기능마다 흐름 순서도와 행위별 예외 표(서브 둘 × 열 건)를 싣는다(C314 · C279) · 넘김 문서는 API 마다 request · response · 스웨거를 함께 적는다(C306) · 한 원인에 세 번 고쳐 안 되면 멈추고 감독에게 묻는다(C259) · 헌법에 관해 모르면 민원과에 묻는다(C158) · 끝난 레인은 그 점호에 닫고 보관하고, 보관한 창의 폴더는 다섯을 재서 다 서면 지우고 못 쟀으면 남긴다(C340 · C341) · BF 는 도메인 정의서(4c)를 낸다(C328) · 헌법을 고칠 때 문장마다 꼴 판정을 적는다(C344).」
- **두 문면 시험**(C259 ⑸): 시험한 줄 0. 이 판을 받는 착지에는 돌리지 않는다(보급 장 5 절). 더한 규칙 줄은 canon 문장을 옮기거나 레포 값을 채운 것이다.
- **꼴 판정**(C344): 이 판을 받은 뒤의 개정부터 걸린다. 이 착지에는 적지 않았다. C122 세 문장만 법제처가 이미 판정했다 — 규칙 문장 3 = 방식만 0 + 쌍 3(T-010856).
- **집행 대기**: C346 의 줄 세우기 · C192 의 거절 · C345 의 새 빌드 자리 · C342 의 세션 시작 한 줄 · C171 의 장부 도구는 아직 없다. 그동안은 사람 눈이다.
- **남은 간극**(`RULES.md` §5): 이행 표 · 단일 진입점의 어긋난 자리(표의 세 행 · T-011061) · 지침 파일 꼴 · 게이트 돌봄 틀의 두 행. 모두 늦어도 2027-01-31 이다.
- **다음 개정에 얹을 것**(법제처 T-011066): `WORKFLOW.md` 칸 6 «헌법을 어긴 자리» 에 canon 칸 6 규칙 1 의 뒷부분 «그런 요청이 없는 자리(통합선 레인 등)는 차례표의 다음 «무거움» 작업» 이 없다. 그 전에는 canon 문면이 그대로 걸린다.
- **되돌리는 비용**: 문서만이다. 코드와 가드 변경은 0 이다.
