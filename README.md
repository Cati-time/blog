# Cati time Tech Blog

Cati time 팀의 기술 블로그입니다. AI 전환(AX)과 아키텍처 경험을 Android · iOS · Back-end · Web · Back-office 별로 기록합니다.

**🔗 https://cati-time.github.io/blog/**

| 문서 | 내용 |
| --- | --- |
| 📝 **[블로그 작성 가이드](WRITING_GUIDE.md)** | 설치, 로컬 미리보기, 글쓰기, 발행까지 — **팀원은 여기부터** |
| 🤖 [Claude Code 로 포스팅하기](WRITING_GUIDE.md#9-claude-code-로-포스팅하기) | 설치부터 PR 까지 — 말로 문서를 옮기고, 검사·미리보기·커밋 |
| 📥 [문서 가져오기](WRITING_GUIDE.md#8-문서-가져오기--노션구글-문서markdown-을-그대로) | 노션·구글 문서·Markdown 을 스타일만 빼고 그대로 — `npm run import` 또는 Claude Code `/blog-write` |
| ✍️ [Claude 와 함께 쓰기](WRITING_GUIDE.md#9-7-직접-쓰는-글도-claude-와-함께) | 주제만 주면 뼈대 → 질문 → 살 붙이기 → 사실 확인 — Claude Code `/blog-compose` |
| 🎨 [디자인 토큰 정의서](docs/design-tokens.md) | 색·글꼴·간격 규칙 |
| ⚙️ [Claude Code 로 관리하기](docs/claude-management.md) | 저장소 설정, Claude 운영 규칙 |

## 3분 시작

Node.js 22.12 이상이 필요합니다 (`brew install node`).

```bash
git clone https://github.com/Cati-time/blog.git
cd blog && ./scripts/setup.sh
npm run dev
```

브라우저에서 **http://localhost:4321/blog/** 를 엽니다. 터미널에 다른 주소가 찍히면 그 주소를 엽니다.

### 이 저장소에서 일하기 전에

글만 쓴다면 첫 행이면 된다. 나머지는 Claude Code 로 이 저장소의 레인을 돌리는 사람에게 필요하다.

| 필요한 것 | 재는 명령 | 없을 때 할 일 |
| --- | --- | --- |
| Node.js(`.nvmrc` 의 판) 와 의존성 | `node -v` · `ls node_modules/.bin/astro` | Node 를 깔고 `./scripts/setup.sh` |
| 로컬 CI 러너 `localci` | `command -v localci` | 팀 하네스 설치 안내를 따른다. 그 전에는 `npm run build` 로 확인하고 PR 로 올린다 |
| 티켓 시스템 `svts` · 헌법 조회 `law` | `command -v svts law` | 팀 하네스 설치 안내를 따른다 |
| 기계 차례표 `machine-budget`(빌드 · 시험을 줄 세움) | `machine-budget status` | 팀 하네스 설치 안내를 따른다 |
| 방문 자료 도구 `data-pass` 와 구글 로그인 | `data-pass status --json` | 도구의 `SETUP.md` 순서대로 — 로그인은 사람이 직접 한다. 방문 자료를 볼 때만 필요하다 |

설치본이 뒤처졌는지는 저장소를 처음 열 때, `docs/constitution/CANON_VERSION` 이 올랐을 때, 팀 하네스의 새 판 알림을 받았을 때 잰다.

## 글 쓰는 흐름

```
브랜치 만들기 → npm run new -- … → 작성·로컬 확인 → PR → 리뷰·머지 → 1~2분 뒤 자동 배포
```

```bash
npm run new -- "Compose 상태 관리 정리" compose-state --category architecture --platform android --tags compose --draft
```

| 메뉴 | 하위 메뉴 |
| --- | --- |
| **AX** — AI 로 개발·업무 방식을 바꾼 기록 | Android · iOS · Back-end · Web · Back-office · Harness Rules |
| **Architecture** — 구조와 설계, 기술 의사결정 | Android · iOS · Back-end · Web · Back-office |

자세한 내용은 **[블로그 작성 가이드](WRITING_GUIDE.md)** 를 보세요.

## 기술 구성

| 영역 | 사용 |
| --- | --- |
| 사이트 생성 | [Astro](https://astro.build) 7, 마크다운 |
| 호스팅 | GitHub Pages (`main` 에 머지되면 GitHub Actions 가 자동 배포) |
| PR 검사 | GitHub Actions — 디자인 토큰 검사 → 글 검사(비밀값·금지 HTML) → 타입 검사 → 빌드 |
| 댓글 | giscus (GitHub Discussions) — 설정 방법은 [관리 문서](docs/claude-management.md) |
| 피드 · 검색 | `/blog/rss.xml`, 사이트맵, 구조화 데이터, 공유 미리보기 이미지 — 검색엔진 등록은 [관리 문서](docs/claude-management.md) §4-1 |

## 관리자용

- 블로그 제목, 메뉴(분류·플랫폼), 댓글 설정: `site.config.mjs`
- 저장소 설정(Pages, Discussions, giscus): [docs/claude-management.md](docs/claude-management.md)
- 라이선스: Apache-2.0 ([LICENSE](LICENSE))
