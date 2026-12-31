# 검색 · AI 추천 노출 — 도메인 정의서

> 목표(사용자 2026-12-31): «네이버, 구글에서 그리고 ai에 노출이 많이 될수 있도록 하는게 목표다.»

> canon C328 · 남는 정본. 처음 쓴 BF = T-013797. 글을 쓰는 규칙은 `docs/constitution/RULES.md` R-BLOG-SEO, 검색엔진 등록 절차는 `docs/claude-management.md` §4-1 이 갖는다.

1. **주인인 것**: 우리 글이 검색과 AI 답변에 나오는지 재는 질문 · 재는 법 · 잰 값, 첫 화면에서 모든 글로 가는 링크, 배포 뒤 바뀐 글 주소를 알리는 일(IndexNow).
2. **용어**
   - AI 검색 = Claude 의 WebSearch 도구. 도구 설명에 «US-only» 라고 적혀 있어 한국의 구글 · 네이버 결과와 다를 수 있다.
   - 나옴 = 결과 링크에 `cati-time.github.io/blog/posts/<slug>/` 가 있음. 맨 위 주소만 나오면 나온 것이 아니다.
3. **업무 규칙**

| 규칙 | 코드 자리 | 시나리오(`src/components/BDD.md`) |
| --- | --- | --- |
| 첫 화면에 공개한 글 모두로 가는 링크가 있다 | `src/pages/index.astro` · `src/components/PostTitles.astro` | S1 |
| 사이트맵의 첫 화면과 글 목록에 가장 늦은 글 날짜가 있다 | `astro.config.mjs` | S6 |
| 첫 화면의 글 링크가 공개한 글과 어긋나면 배포 전에 걸린다 | `scripts/check-seo.mjs` | S7 |
| 배포가 끝나면 새로 냈거나 고쳤거나 지운 글의 주소를 알린다. 초안의 주소는 알리지 않는다. 알림이 실패해도 배포는 성공이다 | `scripts/indexnow/submit.mjs` · `.github/workflows/deploy.yml` 의 `notify` | S1 ~ S9(`scripts/indexnow/BDD.md`) |
| 질문은 결과를 보기 전에 정하고, 다시 잴 때 바꾸지 않는다. 새 글은 줄을 더한다 | 아래 표 | 해당 없음 — 사람이 하는 절차 |

4. **공개 면**: 아래 시험표 · 워크플로를 손으로 돌릴 때의 `resend` 칸(`docs/claude-management.md` §4-1). 바깥으로 부르는 면은 `scripts/indexnow/API.md`.
5. **받는 것**: 글 목록과 주소 · 글의 원문과 `llms.txt`(`docs/domain/posts.md`).
6. **주인 아닌 것과 그 주인**: 글의 제목 · 설명 · 첫 답 문단 = 글 레인과 `check:seo`(이미 낸 글은 사용자가 정한다) · 구글 색인 요청과 사이트맵 다시 제출 = 레인(WORKFLOW 칸 2-1 «맡긴 범위») · 네이버의 요청 = 사용자(`docs/claude-management.md` §4-1) · 맨 위 주소 = 다른 저장소 `cati-time.github.io`.

## 시험표

글마다 검색 셋이다. 첫째는 글 제목 그대로(글의 frontmatter `title`), 둘째와 셋째는 아래 질문 그대로다. «기준값» 은 셋의 차례대로 적는다.

| # | 글 | 질문 1 | 질문 2 | 기준값 2026-12-31 |
| --- | --- | --- | --- | --- |
| 1 | `admin-server-architecture-1-one-way` | 스프링 서버에서 controller service repository domain 의존 방향을 어떻게 정하나 | 요청 DTO 를 controller 와 service 중 어디서 변환해야 하나 | 없음 · 없음 · 없음 |
| 2 | `admin-server-architecture-2-what-went-wrong` | 레이어드 아키텍처에서 역방향 의존을 찾아서 정리한 사례 | 컨트롤러에서 엔티티를 직접 쓰거나 DTO 를 재사용하면 생기는 문제 | 없음 · 없음 · 없음 |
| 3 | `admin-server-architecture-3-how-we-moved` | AI 에이전트가 아키텍처 규칙을 지키게 하는 자동 검사 방법 | ArchUnit 없이 계층 의존 방향을 스크립트로 검사하는 방법 | 없음 · 없음 · 없음 |
| 4 | `agent-bottlenecks` | Claude Code 세션을 여러 개 동시에 돌리면 무엇이 병목이 되나 | AI 코딩 에이전트 여러 개를 노트북 한 대에서 병렬로 돌리는 방법 | 없음 · 없음 · 없음 |
| 5 | `ai-and-seniority` | AI 에이전트가 있으면 주니어 개발자도 시니어 일을 할 수 있나 | AI 때문에 신입 개발자 채용이 줄었다는 연구 근거 | 아래 기록 |
| 6 | `android-architecture-1-one-truth` | 안드로이드 앱에서 SSOT 단일 진실 공급원을 어디에 두어야 하나 | 안드로이드 멀티 모듈 구조에서 상태를 누가 관리해야 하나 | 없음 · 없음 · 없음 |
| 7 | `android-architecture-2-build-and-fix` | 안드로이드 아키텍처를 바꾸면 기능 추가와 버그 수정이 얼마나 쉬워지나 | 안드로이드에서 화면 없이 도는 단위 테스트를 늘린 사례 | 없음 · 없음 · 없음 |
| 8 | `android-architecture-3-how-we-moved` | 출시를 멈추지 않고 안드로이드 앱 아키텍처를 점진적으로 마이그레이션한 사례 | 안드로이드 레거시 앱을 AI 에이전트로 리팩토링한 경험 | 없음 · 없음 · 없음 |
| 9 | `android-ui-joint-spec` | 안드로이드 feature 모듈 사이의 화면 연결 방식을 어떻게 표준화하나 | Compose 화면에서 여러 feature 가 겹칠 때 인터페이스를 어떻게 나누나 | 없음 · 없음 · 없음 |
| 10 | `backend-ax-automation-rate` | AI 가 업무를 얼마나 자동화했는지 측정하는 방법 | 백엔드 개발자 업무 자동화율은 몇 퍼센트인가 | 없음 · 없음 · 없음 |
| 11 | `backend-workflow-adoption` | 백엔드에서 테스트가 통과해도 안전하지 않은 이유와 AI 코딩 | 스프링 서버 저장소에 AI 에이전트 작업 규칙을 도입한 사례 | 없음 · 없음 · 없음 |
| 12 | `business-flow-adoption-guide` | 우리 저장소에 AI 에이전트 작업 절차를 처음 도입하는 순서 | AI 코딩 에이전트용 하네스를 새 저장소에 구성하는 방법 | 없음 · 없음 · 없음 |
| 13 | `business-flow-story` | 개발자 세 명이 AI 에이전트로 일하는 방식을 만든 스타트업 사례 | 작은 개발팀이 Claude Code 로 일하는 워크플로우 후기 | 없음 · 없음 · 없음 |
| 14 | `hello-world` | Astro 와 GitHub Pages 로 기술 블로그 만드는 방법 | Astro 블로그 마크다운 코드 하이라이팅 표 이미지 쓰는 법 | 없음 · 없음 · 없음 |
| 15 | `subflow-1-smallest-unit` | AI 에이전트가 매번 같은 방식으로 일하게 만드는 방법 | AI 에이전트 워크플로우를 작은 단위로 나누는 기준 | 없음 · 없음 · 없음 |
| 16 | `subflow-2-incident-to-contract` | AI 에이전트가 실수한 뒤 작업 규칙으로 만드는 절차 | AI 가 만든 화면이 테스트는 통과했는데 틀렸을 때 검증하는 방법 | 없음 · 없음 · 없음 |
| 17 | `subflow-3-grow-and-assemble` | AI 에이전트 작업 단계를 언제 나누고 합치나 | AI 에이전트 워크플로우가 틀렸을 때 어디부터 고치나 | 없음 · 없음 · 없음 |
| 18 | `subflow-guide-1-what` | AI 에이전트 Subflow 란 무엇인가 | AI 에이전트 작업 단계를 계약으로 연결하는 이유 | 없음 · 없음 · 없음 |
| 19 | `subflow-guide-2-contract` | AI 에이전트 작업 단계의 입력 산출 통과 기준을 어떻게 정의하나 | AI 에이전트 단계별 계약에 들어가야 할 항목 | 없음 · 없음 · 없음 |
| 20 | `subflow-guide-3-across-repos` | 여러 저장소에서 AI 에이전트 규칙을 공통으로 쓰는 방법 | 저장소마다 다른 AI 에이전트 워크플로우를 비교한 사례 | 없음 · 없음 · 없음 |
| 21 | `team-harness-propagation` | 팀에서 만든 AI 에이전트 규칙을 다른 팀에 공유하는 방법 | AI 하네스 템플릿을 만들어 여러 팀에 배포하는 방법 | 없음 · 없음 · 없음 |
| 22 | `web-admin-architecture-1-structure` | React 어드민 프론트엔드 폴더 구조와 계층을 어떻게 나누나 | React 에서 서버 상태와 전역 상태를 나눠 두는 기준 | 없음 · 없음 · 없음 |
| 23 | `web-admin-architecture-2-build-and-fix` | React 어드민에서 권한에 따라 버튼을 숨기는 방법 | 프론트엔드에서 화면 하나를 안전하게 삭제하는 방법 | 없음 · 없음 · 없음 |
| 24 | `web-admin-architecture-3-how-we-moved` | React 레거시 프론트엔드를 점진적으로 리팩토링한 사례 | 프론트엔드 아키텍처 전환에서 되돌린 시도와 실패 경험 | 없음 · 없음 · 없음 |
| 25 | `where-to-cut` | AI 코딩에서 사람이 해야 하는 판단은 무엇인가 | 컨텍스트 엔지니어링과 하네스 엔지니어링의 차이와 한계 | 없음 · 없음 · 없음 |
| 26 | `why-architecture-in-ai-era` | AI 가 코드를 쓰는 시대에 아키텍처가 왜 중요한가 | AI 가 만드는 슬롭 코드를 줄이는 방법 | 없음 · 없음 · 없음 |

**2026-12-31 합계**: 75 번 가운데 0 번. 발행한 25편이고, 초안 한 편은 발행 뒤에 잰다. 검색마다 나온 주소를 모두 기계로 세었고, 결과가 빈 검색은 없었다.

### 새 글의 기록

위 표의 «기준값» 은 2026-12-31 까지 낸 25편에만 있다. 그 뒤에 낸 글은 시험표에 줄을 더하고 «기준값» 에 «아래 기록» 이라고 적은 뒤, 잰 값을 여기에 적는다. 재는 날은 글마다 WORKFLOW 칸 2-1 의 «공개된 날»(글 주소가 열린 날)부터 센다. 못 잰 곳은 «안 잼» 과 까닭을 적는다.

| 글 | 공개된 날 | 7일 뒤 — 구글 · 네이버 · AI(검색 셋) | 28일 뒤 — 구글 · 네이버 · AI(검색 셋) |
| --- | --- | --- | --- |
| `ai-and-seniority` | 아직 공개 안 됨 | | |

## 잰 기록

| 날짜 | AI 검색에 글이 나온 수 | 우리 도메인으로 좁힌 AI 검색 | 구글 `site:` | 구글이 아는 주소(Search Console) | 네이버 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-29 | 안 잼 | 안 잼 | `site:cati-time.github.io` 1개(맨 위 주소) · `site:…/blog` 0 | 안 잼 | 안 잼 | 사이트맵을 처음 제출한 날 |
| 2026-12-31 | 0 / 75 | 맨 위 주소 하나(세 번 모두) | `site:cati-time.github.io` 2개(맨 위 주소 · `/blog/`) · `site:…/blog/posts` 0 | 2개 · 색인 1 | 안 잼 | 첫 화면을 고치기 전 · 사이트맵 제출 2일 뒤. 구글 값은 감독이 잼(T-013797) |
| 2027-01-01 | 안 잼 | 안 잼 | 안 잼 | 요청 전에 열하나를 URL 검사: `/blog/` 는 등록됨 · 나머지 열은 «알려지지 않은 URL». 사이트맵은 «가져올 수 없음» | 안 잼 | 색인 생성을 요청한 날(감독 · T-013855): `/blog/` · `/blog/posts/` · 글 아홉 편(아래 «할 일의 차례» 1 의 목록). 같은 날 배포의 알림 단계가 성공으로 끝남 · 보낸 수는 안 잼 |

**25편을 다시 재는 날**: 이 줄은 2026-12-31 에 잰 25편을 다시 재는 일에만 쓴다. 새 글은 위 «새 글의 기록» 을 따른다. 첫 화면 링크는 2026-12-31 에 `main` 에 반영돼 공개됐다(글 링크 25개를 공개 주소에서 셈). 그래서 **2027-01-07** 과 **2027-01-28** 에 잰다. 색인 생성은 2027-01-01 에 첫 화면 · 글 목록 · 글 아홉 편만 요청했다(위 «잰 기록»). 나머지 글은 이것이 읽히는지 보고 정한다. 구글은 다시 읽는 데 며칠에서 몇 주가 걸린다고 한다.

**재는 법 — 글 하나**

그 글의 검색 셋(제목 · 질문 1 · 질문 2)과 아래 3번의 대조 검색 하나를 돌린다. 구글은 Search Console 의 URL 검사로 그 글 주소가 색인됐는지 본다. 네이버는 아래 5번대로 사용자가 잰다.

**재는 법 — 25편 전체**

1. 25편의 검색 75 번을 WebSearch «standard» 로 도메인을 좁히지 않고 한 번씩 돌린다. 글자를 더하거나 빼지 않는다.
2. `allowed_domains: ["cati-time.github.io"]` 로 좁혀 세 번 돌린다: «Cati time Tech Blog Subflow 해설 계약 항목 8개» · «안드로이드 앱 아키텍처 SSOT 한 곳에 두나» · «AI 에이전트를 병렬로 늘리면 무엇이 먼저 막히나 토큰 한도 노트북»(마지막은 «extended»). 나온 주소와 요약의 글 날짜를 적는다.
3. 대조로 «하네스 엔지니어링 블로그 2026년 12월» 을 `github.io · velog.io · tistory.com` 으로 좁혀 돌린다. 다른 블로그가 나와야 0 을 믿을 수 있다.
4. 구글에서 `site:cati-time.github.io` 와 `site:cati-time.github.io/blog/posts` 를 검색한다. 정확한 값은 Search Console 의 «페이지» 다.
5. 네이버는 사용자가 잰다. 네이버에서 `site:cati-time.github.io` 와 시험표의 글 제목 몇 개를 검색하고, 서치어드바이저가 보여 주는 색인된 수를 적는다. Claude 의 브라우저로는 네이버에 들어갈 수 없다.
6. 검색마다 나온 주소를 모두 남겨 기계로 센다.

좋아져도 무엇 덕분인지는 가를 수 없다. 사이트맵 제출(2026-12-29) · 제목 7편 변경 · 색인 요청 · 첫 화면 변경의 효과가 한 표에 섞인다.

## 원인 가르기 — 2026-12-31

판정: **구글이 글 주소를 모른다.** 글의 내용이 안 뽑혀서가 아니다. URL 검사로 확인한 글 쪽 주소는 `/blog/posts/` 와 `/blog/posts/where-to-cut/` 둘이고, 나머지 24편은 검사하지 않았다. 다만 구글이 아는 주소가 모두 2개라 나머지도 같다고 본다. 네이버와 빙은 재지 못했다.

| 본 것 | 뜻 |
| --- | --- |
| 사이트맵을 2026-12-29 에야 처음 제출했다(`docs/claude-management.md` §4-1) | 그전에는 구글이 글 주소를 알 길이 링크뿐이었다. 제출 2일 뒤라 아직 효과가 나올 때가 아닐 수 있다 |
| Search Console: `/blog/posts/` 와 `/blog/posts/where-to-cut/` 이 «Google에는 아직 알려지지 않은 URL» | 색인에서 떨어진 것이 아니라 주소를 모른다 |
| Search Console: `/blog/` 는 등록됨 · 2026-12-29 15:05 에 읽음 | 구글이 다시 오는 우리 페이지는 첫 화면이다 |
| Search Console: 사이트맵 «가져올 수 없음» · 읽은 날짜 비어 있음 · 발견된 페이지 0 | 사이트맵으로는 아직 아무 주소도 전해지지 않았다. 파일은 200 이고 형식도 정상이다 |
| 제목을 그대로 검색해도 25편 모두 없음 | 내용이나 질문이 안 맞아서라면 제목 검색에는 나와야 한다 |
| 우리 도메인으로 좁혀도 맨 위 주소 하나뿐 | AI 검색이 가진 우리 페이지가 하나다 |
| 그 요약이 10월의 글 목록 | 10월에 읽은 첫 화면이 남아 있다. 그 뒤 다시 읽힌 흔적이 없다 |
| 대조 검색에는 다른 `github.io` 블로그의 2026-12-20 글 목록이 나옴 | 도구가 최근 글이나 `github.io` 를 못 찾는 것은 아니다 |
| 사이트맵 72개 모두 200 · noindex 0 · canonical 일치 · AI 크롤러 이름 5종에 200 | 사이트가 막고 있지 않다(감독이 잼) |

## 단계 — 잰 값으로 다음 일을 고른다

글마다 위 줄부터 보아 처음 맞는 줄 하나만 한다. 못 재서 줄을 고르지 못하면 «안 잼 + 까닭» 을 적고 글을 고치지 않는다. 누가 정하나는 WORKFLOW 칸 2-1 «맡긴 범위» 를 따른다.

| 잰 값 | 무엇을 보고 가르나 | 다음에 할 일 | 정하는 이 |
| --- | --- | --- | --- |
| 1. 주소를 모름 | URL 검사가 «알려지지 않은 URL» | 배포 알림에 실렸는지 보고, 색인 생성을 요청하고, 이을 글을 골라 잇는 문장을 사용자에게 확인받는다 | 레인 · 잇는 문장은 사용자 |
| 2. 알지만 색인 안 됨 | URL 검사가 주소를 알지만 등록되지 않았다고 함 | 우리 글 가운데 같은 질문에 답하는 글이 있는지 보고, 이을 글을 골라 잇는 문장을 사용자에게 확인받는다. 겹치는 글을 합치거나 고치는 안도 보인다 | 레인 · 글을 고치는 것은 사용자 |
| 3. 색인됐는데 질문에 안 나옴 | URL 검사가 등록됨 · Search Console «실적» 에 그 글의 노출이 없음 · AI 검색에서 시험표의 질문 둘에 모두 없음 | 제목 · 설명 · 첫 답 문단 가운데 하나를 고치는 안을 보인다 | 사용자 |
| 4. 나오는데 안 누름 | URL 검사가 등록됨 · «실적» 에 그 글의 노출은 있고 클릭은 0. 노출 수를 적는다. 클릭이 얼마나 적어야 «안 누름» 인지는 기준 없음 — 첫 값이 나온 뒤 정한다 | 제목이나 설명 하나를 고치는 안을 보인다 | 사용자 |
| 5. 나오고 읽힘 | «실적» 에 그 글의 클릭이 있음. 노출 수와 클릭 수를 적는다 | 그 주제의 다음 글 후보를 보인다 | 사용자 |

- 구글에는 나오는데 네이버나 AI 검색에만 없으면, 그쪽이 주소를 아는지부터 본다. 네이버는 사용자에게 청한다.
- 제목 · 설명 · 첫 답 문단은 한 글에서 한 번에 하나만 바꾼다. 바꾼 것과 고친 글이 공개된 날을 «잰 기록» 의 비고에 적고, 28 일째 값까지 잰 뒤에 다음 것을 바꾼다.
- 처음 재는 날 둘은 글이 공개된 날부터 센다(WORKFLOW 칸 2-1). 발행 직후의 색인 요청은 이 날짜를 바꾸지 않는다. 재고 나서 보정했으면 보정이 반영된 날의 7 일 뒤와 28 일 뒤에 다시 잰다. 글을 고쳤으면 고친 글이 공개된 날, 색인을 요청했으면 요청한 날이다.

## 고칠 것을 고른 근거

| 후보 | 근거 | 처분 |
| --- | --- | --- |
| 첫 화면에서 모든 글로 가는 링크 | 구글은 이미 아는 페이지의 링크로 새 주소를 찾고, 중요한 페이지마다 사이트 안의 링크를 걸라고 한다([링크](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [동작 방식](https://developers.google.com/search/docs/fundamentals/how-search-works)). 지금 알려진 우리 페이지가 첫 화면인데 글 링크가 5편뿐이다 | 한다. 구글이 첫 화면을 다시 읽어야 효과가 난다 |
| IndexNow | 바뀐 주소를 알리는 규약이다. [참여 목록](https://www.indexnow.org/searchengines.json)에 빙 · 네이버가 있고 구글은 없다. 받았다는 답이 색인을 보장하지 않는다([FAQ](https://www.indexnow.org/faq)) | 한다 — 사용자 2026-12-31 «자동으로 알려». 배포 뒤 바뀐 글 주소를 보낸다 |
| 글의 첫 답 문단과 설명 | 글이 색인되기 전에는 고쳐도 볼 수 없다. 25편 모두 «한 줄로» 절이 이미 있다 | 버림 — 색인된 뒤에도 질문 검색에 안 나오는 글만 다시 본다 |
| 제목 | 2026-12-29 에 7편을 바꿔 기다리는 중이다 | 이번에 안 함 |
| `llms.txt` 더 만들기 | 구글은 AI 답변에 색인만 요구하고 `llms.txt` 를 쓰지 않는다([AI 기능](https://developers.google.com/search/docs/appearance/ai-features)) | 버림 |

## 할 일의 차례

효과가 클 것 같은 차례다. 1 과 2 는 레인이 하고(WORKFLOW 칸 2-1 «맡긴 범위»), 나머지는 사용자가 한다.

1. **Search Console URL 검사 → 색인 생성 요청**. `https://cati-time.github.io/blog/` 와 `https://cati-time.github.io/blog/posts/` 를 먼저 한다. 하루에 할 수 있는 수가 정해져 있고, 같은 주소를 거듭 요청해도 빨라지지 않는다([안내](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)). 그다음 글은 이 차례를 권한다: `where-to-cut` · `why-architecture-in-ai-era` · `agent-bottlenecks` · `backend-ax-automation-rate` · `business-flow-story` · `subflow-guide-1-what` · `android-architecture-1-one-truth` · `web-admin-architecture-1-structure` · `admin-server-architecture-1-one-way`(앞에 `https://cati-time.github.io/blog/posts/` 를 붙인다).
2. **Search Console Sitemaps** 에서 `blog/sitemap-index.xml` 이 «성공» 인지 본다. 같은 곳에서 생성형 AI 기능에 사이트가 포함돼 있는지도 본다.
3. **네이버 서치어드바이저**(https://searchadvisor.naver.com). 구글과 나란히 한다. 차례는 `docs/claude-management.md` §4-1 의 2번이다: 사이트맵 `https://cati-time.github.io/blog/sitemap-index.xml` 제출 · RSS `https://cati-time.github.io/blog/rss.xml` 제출 · 위 1번의 글 주소로 웹 페이지 수집 요청.
4. **빙 웹마스터 도구**(https://www.bing.com/webmasters): Search Console 에서 가져오기.
5. **바깥 링크**: 회사 홈페이지 · GitHub 조직 https://github.com/Cati-time 의 프로필 · LinkedIn 글에 `https://cati-time.github.io/blog/` 를 건다. AI 검색에 우리 GitHub 저장소 두 곳은 이미 나온다.

## 맨 위 주소 저장소에 제안할 것

`cati-time.github.io` 의 `index.html` 은 `/blog/` 로 바로 넘기고, 본문에는 `/blog/` 링크 하나뿐이다. 그런데 검색엔진이 가진 우리 페이지가 바로 이 주소다. 넘기는 동작과 canonical 은 그대로 두고, `<body>` 의 링크에 아래를 더하자고 제안한다. 넘기는 페이지의 본문을 검색엔진이 읽는지는 재지 않았다.

```html
<p><a href="/blog/posts/">전체 글</a> · <a href="/blog/ax/">AX</a> · <a href="/blog/architecture/">아키텍처</a></p>
```
