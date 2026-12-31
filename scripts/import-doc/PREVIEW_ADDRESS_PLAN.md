type: fix

# 미리보기 주소 안내를 실제로 뜬 주소와 맞추기 — 계획서

> 티켓 T-011729 · 가지 `refactor/single-entry`(감독이 세 건을 한 레인에 묶음) · 갈래 판정 T-013669 · T-013671 · 다룰 이슈: 없음
> 끝 술어: 고장 난 동작이 원래 목적대로 돌아옵니다.

## 조사

- 닿는 기능의 정의서: 없음 → `docs/domain/import-doc.md` 를 쓴다.
- **재현**(2026-12-31 · `localci with`): 4321 을 다른 서버가 쥔 채 `npm run dev` 를 띄우면 `http://localhost:4322` 에 뜬다. `npm run import` 의 끝 안내는 그대로 4321 이고, 그 주소는 404 다. 원문은 `PORT_RECORD.txt`.
- **원인**: 주소는 서버가 뜰 때 정해지는데 안내가 고정 숫자를 들고 있다(`scripts/import-doc.mjs:536`). 앱 미리보기는 거꾸로 숫자를 정하는 쪽인데 레인 대역 3310 ~ 3319 가 생기기 전 값이 남았다(`.claude/launch.json:7-8`).
- **전에 있었나**: 0.46.0 감수 권고 1 이 같은 원인으로 blog-write 스킬의 두 자리를 고쳤다(ADR-0014 «⑴ 미리보기 포트 4321»). 코드 파일 둘이 남아 이 티켓이 됐다.

### 어떻게 띄우면 어느 주소에 뜨나

| 띄우는 길 | 뜨는 주소 | 근거 | 지금 안내와 |
| --- | --- | --- | --- |
| 손으로 `npm run dev` · 4321 이 빔 | `localhost:4321` | `package.json:9`(포트를 안 줘 Astro 기본값) | 맞음 |
| 손으로 `npm run dev` · 4321 이 참 | `localhost:4322` | 위 재현 | 어긋남 |
| 로컬 CI 통합선(V2) | `127.0.0.1:3300` | `scripts/localci.sh:8` · `:21` | 어긋남. 갓 가져온 글은 거기 없어 안내할 곳도 아님 |
| 레인이 `localci with` 로(V1) | 3310 ~ 3319 가운데 준 번호 | WORKFLOW 칸 15 V1 | 어긋남 |
| 앱 미리보기 | 4321 | `.claude/launch.json:7-8` | 비어 있으면 주소는 맞고 정한 대역 밖. 차 있으면 앱이 다음 빈 포트로 옮긴다(앱 문서 · 안 잼) |

손으로 띄울 때 맞는 4321 안내는 지우지 않는다. 밀렸을 때의 한마디만 더한다.

### 같은 원인 자리

셈: `git grep -n 4321 -- . ':!src/content' ':!package-lock.json' ':!docs/adr' ':!docs/constitution' ':!scripts/import-doc/*.md' ':!scripts/import-doc/*.txt'` · 기준 `refactor/single-entry`@2e04412

| 자리 | 지금 | 처분 |
| --- | --- | --- |
| `scripts/import-doc.mjs:536` | 고정 4321 | 고침 — `npx astro dev status` 의 주소를 쓰라는 안내 |
| `.claude/launch.json:7` · `:8` | 4321 로 띄움 | 고침 — 3315 |
| `.claude/skills/blog-write/SKILL.md:116` · `:138` | 앱 미리보기가 4321 이라고 적음 · «띄운 서버가 알려 준 주소» 는 시작 화면의 주소로 읽으면 `/blog/blog/` 가 됨 | 고침 — 3315 · `astro dev status` 의 주소 |
| `README.md:26` · `scripts/setup.sh:36` · `WRITING_GUIDE.md:97` · `:613` | `npm run dev` 의 기본 주소라 맞다. 포트가 밀리면 다르다는 말이 없다 | 고침 — 터미널에 다른 주소가 찍히면 그 주소를 쓰라는 한마디 |
| `WRITING_GUIDE.md:629` | 밀리는 때를 이미 설명함 | 그대로 |
| `WRITING_GUIDE.md:36` · `:696` | 명령 옆에 기본 주소만 적은 요약. 자세한 설명은 `:97` 이 맡음 | 그대로 |
| 저장소 밖 스킬(`~/.claude/skills`) | 블로그 포트 4321 은 0 줄 | 해당 없음 |
| `WRITING_GUIDE.md:504` | Claude 보고의 보기 | 그대로 — 4321 에 뜬 때의 예다. 보고 틀은 blog-write 스킬 138 줄이다 |
| `.vscode/launch.json` | 포트를 적지 않아 기본값으로 뜬다 | 그대로 |
| 헌법 문서 · 옛 ADR | 지난 기록 | 그대로 |

## 슬라이스

| # | 할 일 | 끝 술어 |
| --- | --- | --- |
| 1 | `import-doc.mjs` 안내 글 | 표본 문서를 가져온 출력에 고정 포트가 없고 `/blog/posts/<slug>/` 가 있다 |
| 2 | `launch.json` 두 줄 · blog-write 스킬 116 줄 | `localci with` 로 같은 명령을 돌리면 3315 에 뜨고 `/blog/` 가 200 이다. 앱에서 띄우는 S5 는 안 잼 — dev 서버를 직접 띄우지 않는다 |
| 3 | README · `setup.sh` · WRITING_GUIDE 의 한마디 | 위 표의 «고침» 이 모두 바뀜 |

## 진행

- 원천: `main-cicd`@392c173 · 가지 끝 2e04412
- [x] 0 ~ 5 조사 · 설계 · 계획
- [x] 1b ~ 5b 감사 — 한 번에 묶어 독립 서브 하나가 봄(막음 2 · 고침 12 · 사소 6). 처분은 `PRE_EXEC_REPORT.md` §7
- [x] 6 실행 전 관문 — T-013686 «진행». 조건 넷:
  - ⓐ T-011061 · T-012875 착지 뒤 따로 커밋
  - ⓑ 착지 전에 작성자 아닌 서브가 감사의 막음 2 건과 D1 · D4 문구를 다시 봄 — 했음. 남은 넷을 고침
  - ⓒ 슬라이스 1 에서 글 주소로 전후를 재고, `npx astro dev status` 가 `localci with` 로 띄운 서버의 주소를 주는지와 그 주소의 글이 200 인지 잼
  - ⓓ `astro dev stop` 은 자기가 띄운 서버에만
- [x] 7 슬라이스 1 ~ 3 — 아래 잰 값
- [x] 8 검증 — 게이트와 통합선 착지 sha 는 티켓 T-011729 에 적는다

## 잰 값(2026-12-31 · 원문 `PORT_RECORD.txt`)

| 장면 | 결과 |
| --- | --- |
| B1 · 4321 이 찬 때 고치기 전 안내의 글 주소 | 404 |
| S2 · 같은 때 `npx astro dev status` 의 주소(4322) + 안내한 글 경로 | 200 · 표본 글이 보임 |
| S3 · `launch.json` 의 명령 | 3315 에 뜸 · `/blog/` 200 |
| 조건 ⓒ · `status` 가 `localci with` 로 띄운 서버를 찾나 | 찾음 |
| S1 · 4321 이 빈 때 | 따로 안 잼 — 주소를 얻는 길이 S2 와 같다 |
| S5 · 3315 가 찬 때 앱이 여는 화면 | 안 잼 — 앱에서 직접 띄워야 한다 |
| 가져오기 끝값 · 본문 대조 | 0 · 그대로 |

원인: 가져오기 안내는 글 주소로 전후를 재어 **확정**. 앱 미리보기는 «대역 밖» 이 확정이고 «찬 때» 는 미확정으로 남는다.
