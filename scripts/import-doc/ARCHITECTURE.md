# 미리보기 주소 안내 — ARCHITECTURE

> BF: fix(T-011729) · 계획서 `PREVIEW_ADDRESS_PLAN.md` · 층 = 도구 · 설정

## 지금

```mermaid
flowchart LR
  num["고정 4321"] --> imp["import-doc.mjs 끝 안내"]
  num --> app[".claude/launch.json 앱 미리보기"]
  srv["띄운 서버 — 4321 · 밀리면 4322 · 레인 3310 ~ 3319"] -. 안내와 이어지지 않음 .-> imp
```

## 바꾼 뒤

```mermaid
flowchart LR
  srv["astro dev status 가 알려 준 주소"] --> imp["import-doc.mjs 끝 안내 — 그 뒤에 /blog/posts/… 를 붙임"]
  band["레인 대역 3310 ~ 3319(WORKFLOW 칸 15 V1)"] --> app[".claude/launch.json — 3315"]
```

## 결정

| # | 결정 | 출처 |
| --- | --- | --- |
| 1 | 안내는 숫자를 적지 않고 `npx astro dev status` 가 알려 주는 주소를 가리킨다. 이 명령은 `/blog` 없는 주소를 주고, 사람이 띄웠든 로컬 CI 로 띄웠든 같은 폴더의 서버를 찾는다. 시작 화면의 주소는 `/blog` 를 품고 있어 쓰지 않는다 | 감독 T-013666 답 ②(먼저 견줄 꼴) |
| 2 | 앱 미리보기는 3315 로 띄운다. 레인이 앞(3310)부터 쓰므로 덜 겹치고, 차 있어 앱이 다음 빈 포트로 옮겨도 대역 안이기 쉽다. 끝자리 3319 는 옮기면 대역 밖이라 버렸다 | 대역 = 헌법 WORKFLOW 칸 15 V1 · 가운데 자리 = 에이전트 선택 |
| 3 | `autoPort` 는 적지 않는다. 앱은 포트가 차 있으면 다음 빈 포트로 서버를 옮기고 `runtimeArgs` 의 `--port` 도 고쳐 쓴다(기본 동작 · code.claude.com/docs/en/desktop «Port conflicts»). 직접 재지는 않았다. `false` 로 두면 찬 때 미리보기가 아예 안 떠 두 창을 함께 못 써서 버렸다 | 에이전트 선택 |
| 4 | `npm run dev` 의 기본 포트는 바꾸지 않는다. 팀원 안내(4321)가 지금 맞다 | 에이전트 선택 |
