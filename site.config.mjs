/**
 * 블로그 전역 설정 — 이 파일만 고치면 됩니다.
 */
export const SITE = {
	// GitHub Pages 주소. 저장소 이름이 <아이디>.github.io 이면 그대로 두고 아이디만 바꾸세요.
	url: 'https://cati-time.github.io',
	// 저장소 이름이 <아이디>.github.io 가 아니면 '/저장소이름' 으로 바꾸세요. (예: '/blog')
	base: '/blog',

	title: 'Cati time Tech Blog',
	description: 'Cati time 개발팀이 AI 와 함께 일하는 방식(AX)과 안드로이드·iOS·웹·서버 아키텍처를 실제 코드와 숫자로 기록합니다.',
	author: 'Cati time',
	lang: 'ko',

	// 헤더/푸터 링크
	github: 'https://github.com/Cati-time',
	email: '',

	// 홈 화면에 보여줄 최근 글 개수 — 나머지는 아래 «지난 글» 에 제목으로 나온다
	recentPostsCount: 5,
};

/**
 * 검색엔진 등록 (SEO) — 값을 채우면 모든 페이지 <head> 에 소유 확인 태그가 들어간다.
 * Google Search Console · 네이버 서치어드바이저에서 «HTML 태그» 방식을 고르면 나오는
 * <meta name="..." content="여기 값"> 의 content 만 붙여 넣는다. 절차: docs/claude-management.md «검색엔진 등록».
 */
export const SEO = {
	// 맨 위 주소(https://cati-time.github.io/) 속성의 확인 값. 맨 위 페이지가 /blog/ 로 넘어가서 구글 검증기는 블로그 첫 페이지를 본다 — 루트 저장소 index.html 과 같은 값을 둔다
	googleSiteVerification: 'PBkOrFzqzPamC1LsWIoptXf-LHJnLMwvHWUJpx446SQ',
	naverSiteVerification: '',
	// 공유 미리보기 기본 이미지 (public/ 기준). 다시 만들기: node scripts/make-og.mjs
	defaultImage: 'og-default.png',
	defaultImageAlt: 'Cati time Tech Blog',
};

/**
 * 사이트 핵심 키워드 (SEO · GEO) — 정본(R-BLOG-SEO «사이트 핵심 키워드» · 사용자 결정 2026-11-25).
 * name = 검색에 잡힐 한글 대표 말 · en = 영어 이름(JSON-LD about · meta 에 함께) · match = 글에서 «드러났다» 로 칠 한글 꼴.
 * 사이트 머리 meta keywords · 홈 JSON-LD · llms.txt 머리 · 글 JSON-LD(그 글에 드러난 것만) · check:seo 가 이 목록을 읽는다.
 */
export const SITE_KEYWORDS = [
	{ name: '하네스', en: 'harness', match: ['하네스'] },
	{ name: 'AI 에이전트', en: 'AI agent', match: ['에이전트'] },
	{ name: '자동화', en: 'automation', match: ['자동화'] },
];

/**
 * 방문 통계 — Google Analytics 4. 측정 ID(G-…)는 페이지 소스에 공개되는 값이라 비밀값이 아니다.
 * 배포 빌드에만 들어가고 dev 서버에는 안 들어간다(로컬 확인 방문은 집계 안 됨). 비우면 GA 를 끈다.
 * 절차: docs/claude-management.md «방문 통계».
 */
export const ANALYTICS = {
	gaMeasurementId: 'G-JSCX8M9WEJ',
};

/**
 * 메뉴 구조 — 대분류(카테고리) × 플랫폼
 * 글의 frontmatter 에 category·platform 을 이 id 로 적는다. 여기 없는 값은 빌드에서 막힌다.
 * 주소: /<category>/  ·  /<category>/<platform>/
 */
export const CATEGORIES = [
	{
		id: 'ax',
		label: 'AX',
		title: 'AX · AI Transformation',
		description: 'AI 로 개발과 업무 방식을 바꾼 기록 — 도구, 자동화, 에이전트, 실험.',
	},
	{
		id: 'architecture',
		label: 'Architecture',
		title: 'Architecture',
		description: '구조와 설계에 대한 기록 — 플랫폼별 아키텍처, 패턴, 의사결정.',
	},
];

export const PLATFORMS = [
	{ id: 'android', label: 'Android' },
	{ id: 'ios', label: 'iOS' },
	{ id: 'backend', label: 'Back-end' },
	{ id: 'web', label: 'Web' },
	{ id: 'back-office', label: 'Back-office' },
	// categories 가 있으면 그 대분류에만 나온다(없으면 모든 대분류)
	{ id: 'harness', label: 'Harness Rules', categories: ['ax'] },
];

/** 대분류 하나에 보이는 하위 메뉴 */
export const platformsOf = (categoryId) => PLATFORMS.filter((p) => !p.categories || p.categories.includes(categoryId));

/**
 * giscus 댓글 설정 (GitHub Discussions 기반)
 * 1) 저장소 Settings → General → Features → Discussions 체크
 * 2) https://github.com/apps/giscus 에서 저장소에 앱 설치
 * 3) https://giscus.app 에서 저장소 입력 후 나오는 repoId / categoryId 를 아래에 복사
 * repo 가 비어 있으면 댓글 영역이 렌더링되지 않습니다.
 */
export const GISCUS = {
	repo: 'Cati-time/blog',
	repoId: '',
	category: 'Announcements',
	categoryId: '',
	mapping: 'pathname',
	reactionsEnabled: '1',
	emitMetadata: '0',
	inputPosition: 'top',
	theme: 'light',
	lang: 'ko',
};
