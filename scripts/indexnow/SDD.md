# 배포 뒤 검색엔진에 알리기 — SDD

> develop · T-013797 · 바깥이 부르는 면은 없다. 바깥으로 부르는 면은 `API.md`

| # | 설계 | 자리 |
| --- | --- | --- |
| D1 | `submit.mjs plan --dist <폴더> [--only=<글,글 또는 all>]`. 글 = `dist/posts/<slug>.md` 와 `dist/posts/<slug>/index.html` 이 함께 있는 것. 0편이면 실패. 글 페이지의 canonical 이 보낼 주소와 다르면 실패(주소의 담당 `postUrl` 이 만든 값과 견주는 자리다). `--only` 가 있으면 그 글만 고른다. 지운 글은 이름 앞에 `-` 를 붙인다. 저장소에 글 폴더가 남아 있으면 초안이라 실패한다. 새 빌드와 맞지 않으면 실패. 아니면 키 파일을 본다: 404 이고 `llms.txt` 가 200 이면 모두, 200 이면 공개 원문과 sha256 이 다르거나 404 인 글. 두 경우 모두 공개된 `llms.txt` 의 글 주소 가운데 새 빌드에 없는 글을 «지운 글» 로 더한다(주소는 거기 적힌 것을 그대로 쓴다). `llms.txt` 에 글 주소가 하나도 없으면 실패. 그 밖의 답이나 끊김은 5초 간격으로 네 번 더 해 보고 실패. 요청은 10초 제한 · 다른 곳으로 보내면 따라가지 않음 · 주소에 물음표 값을 붙임 | `scripts/indexnow/submit.mjs` |
| D2 | 계획은 `[{"url","sha256"}]` 한 줄 JSON 이고(지운 글은 `sha256` 이 `null`) `$GITHUB_OUTPUT` 의 `plan` 으로 넘긴다. 실패하면 아무것도 넘기지 않는다 | 〃 |
| D3 | `submit.mjs send`. 계획은 환경 값 `PLAN` 으로 받는다. `[]` 면 끝값 0, 빈 값이나 못 읽는 값은 끝값 1. 아니면 키 파일의 내용, 글마다 원문의 sha256, 글 페이지의 200 을, 지운 글은 글 페이지의 404 나 410 을 볼 때까지 10초마다 본다. 전체 상한은 15분 하나다. 간격과 상한은 인자로 줄일 수 있다 | 〃 |
| D4 | POST 한 번 · 30초 제한 · 따라가지 않음. 200 은 «받음», 202 는 «받음 · 키 확인 중» 으로 보낸 주소와 함께 찍는다. 그 밖은 `::error::` 에 답 번호나 까닭과 다시 보내는 법(S8)을 찍고 끝값 1. 같은 내용을 `$GITHUB_STEP_SUMMARY` 에도 적는다. 답의 본문은 찍지 않는다. 스스로 다시 보내지 않는다 | 〃 |
| D5 | `--endpoint` 가 없으면 기다리지 않고 보낼 JSON 을 찍고 끝값 0. 빈 값이면 끝값 1. 사이트와 받는 주소는 둘 다 이 기계(127.0.0.1)이거나, 둘 다 진짜이고 `GITHUB_ACTIONS` 가 `true` 여야 한다. 아니면 끝값 1 | 〃 |
| D6 | 주소 = `SITE.url` + `/blog` + `/posts/<slug>/`(`site.config.mjs` 의 값 · 빗금을 다듬음). slug 는 주소 · 셸 · 로그에 그대로 써도 되는 글자(`^\w[\w.-]*$`)만 받는다. 한글처럼 그 밖의 글자가 든 글이 하나라도 있으면 계획이 실패한다. 계획할 때와 보낼 때 모두 본다. 시험은 `--site` 로 바꾼다 | 〃 |
| D7 | 키는 `public/` 의 `^[a-f0-9]{32}\.txt$` 파일 하나다. 하나가 아니거나 내용이 이름과 다르면 실패 | 〃 · `public/<키>.txt` |
| D8 | `build` 의 마지막에 계획 단계(`id: plan` · `continue-on-error` · `timeout-minutes: 5`)와 job `outputs.plan`. `notify` job: `needs: [build, deploy]` · `if: github.ref == 'refs/heads/main'` · `continue-on-error` · `timeout-minutes: 20` · `permissions: contents: read` · checkout · Node 24. 값은 모두 `env` 로 넘긴다 | `.github/workflows/deploy.yml` |
| D9 | `workflow_dispatch` 에 글자 값 `resend`(비움 = 바뀐 글만 · 글 이름을 쉼표로 · `all`)를 둔다 | 〃 |
| D10 | 짝 시험은 이 기계 안의 임시 서버로 S1 ~ S9 를 본다. 워크플로 파일에서 `needs` · `outputs` · `env` 로만 넘김 · `always()` 없음도 본다. 가드 짝 시험이 부른다 | `scripts/indexnow/submit.test.mjs` · `scripts/guards/test-guards.sh` |

| 순서도 칸 | 설계 칸 | 코드 자리 |
| --- | --- | --- |
| A1 · C | D1 · D9 | `submit.mjs` · `deploy.yml` |
| A · B · C2 · D · X | D1 · D2 · D6 · D7 · D8 | 〃 |
| E | 바꾸지 않음 | `deploy.yml` 의 `deploy` |
| F · F1 · G | D3 | `submit.mjs` |
| H · J · K · Z | D4 · D5 · D6 | 〃 |
