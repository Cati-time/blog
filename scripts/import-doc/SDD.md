# 미리보기 주소 안내 — SDD

> fix(T-011729). 고칠 칸의 전후 대조다. `API.md` 는 해당 없음 — 바깥이 부르는 면이 없다.

| 칸 | 지금 | 고친 뒤 |
| --- | --- | --- |
| D1 가져오기 끝 안내 | `미리보기 http://localhost:4321/blog/posts/<slug>/` | 둘째 줄 — «미리보기: `npx astro dev status` 가 알려 주는 주소 뒤에 /blog/posts/<slug>/ 를 붙여 엽니다. 서버가 없으면 사람은 npm run dev, Claude 는 blog-write 스킬 6 의 길로 띄웁니다». `/blog` 는 `site.config.mjs` 의 `SITE.base` 를 읽는다 |
| D2 앱 미리보기 | `--port 4321` · `port` 4321 | 둘 다 3315. 레인이 먼저 쓰는 3310 과 떨어진 가운데 번호 |
| D3 사람용 안내 셋 | 기본 주소만 적음 | 기본 주소 + «터미널에 다른 주소가 찍히면 그 주소» |
| D4 blog-write 스킬 116 · 138 | «앱 미리보기는 지금 4321» · «띄운 서버가 알려 준 주소» | «앱 미리보기(사람이 앱에서 띄운다 · Claude 는 띄우지 않는다)는 3315» · 두 줄 다 «`npx astro dev status` 가 알려 준 주소» 로. 서버는 로컬 CI 입구로만 띄운다. 띄울 때 찍힌 pid 를 적어 두고 `npx astro dev status` 의 pid 가 그것과 같을 때만 `npx astro dev stop` 으로 끈다. «already running» 이 찍혔거나 pid 가 다르면 남의 서버라 끄지 않는다 |

| 순서도 칸(`BDD.md`) | 설계 칸 | 코드 자리 |
| --- | --- | --- |
| F1 문서를 가져옴 | — (안 바꿈) | `scripts/import-doc.mjs` |
| F2 끝 안내를 찍음 | D1 | `scripts/import-doc.mjs` 끝에서 둘째 문장 |
| F3 서버가 뜸 | D2 | `.claude/launch.json` · `package.json` `dev` |
| F4 안내한 주소를 엶 | D1 · D3 · D4 | `scripts/import-doc.mjs` · README · `setup.sh` · WRITING_GUIDE · 스킬 |

## 예외 ↔ 설계 칸

| 설계 칸 | 처분을 받는 예외(`BDD.md`) |
| --- | --- |
| D1 | E1 ~ E9 · E11 · E13 |
| D2 | E14 · E15 · E16 · E19 · E20 |
| D3 | E22 · E23 |
| D4 | E1 · E8 · E18 · E21 |
