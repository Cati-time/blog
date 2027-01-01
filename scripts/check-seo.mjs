#!/usr/bin/env node
/**
 * 검색 · AI 전달 점검 — npm run check:seo (먼저 npm run build)
 * 발행된 글마다: 제목 · 설명 길이, 태그, 글 사이 링크, 빌드 결과(HTML 메타 · JSON-LD · 사이트맵 · 원문 .md · llms.txt)를 본다.
 * 오류는 exit 1, 권고는 경고만. 기준은 .claude/skills/blog-seo/SKILL.md.
 * 초안 점검: npm run check:seo -- <slug> — 빌드 없이 원문만 본다(제목 · 설명 · 태그 · 요약 절 · 글 링크 · 그림 alt · 사이트 핵심 키워드).
 *   노출 시험표(docs/domain/search.md)에 그 글의 줄이 있고 질문 둘이 찼는지도 본다(scripts/check-seo/SDD.md).
 * 원문 링크만: npm run check:seo -- --raw-links <dist> — 원문(.md · llms-full.txt)의 링크가 있는 파일로 가는지만 본다(짝 시험이 부른다).
 * 사이트 핵심 키워드의 정본은 site.config.mjs SITE_KEYWORDS(R-BLOG-SEO).
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { SITE, SITE_KEYWORDS } from '../site.config.mjs';
import { blankCode, blankPostCode } from '../src/lib/markdown-code.mjs';

const ROOT = process.cwd();
const BLOG = join(ROOT, 'src/content/blog');
const rawAt = process.argv.indexOf('--raw-links');
const DIST = rawAt > 0 ? process.argv[rawAt + 1] ?? '' : join(ROOT, 'dist');
const errors = [];
const warns = [];
const err = (s, m) => errors.push(`${s}: ${m}`);
const warn = (s, m) => warns.push(`${s}: ${m}`);

const fm = (src) => {
	const m = src.match(/^---\n([\s\S]*?)\n---/);
	const get = (k) => (m?.[1].match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1] ?? '').trim().replace(/^['"]|['"]$/g, '');
	return { title: get('title'), description: get('description'), draft: get('draft') === 'true', tags: get('tags'), date: get('updatedDate') || get('pubDate') };
};

// 사이트 핵심 키워드(R-BLOG-SEO) — 글에 드러난 키워드 · 한 덩이 글에서 몇 번 나오나
// 건너뜀 표지(R-BLOG-SEO · 법제처 T-003385) — 글 주제와 무관해 키워드를 넣으면 무관 삽입이 되는 글: <!-- site-keyword-skip: <까닭> -->
// 본문 첫 줄이 까닭 «받은 문서» 또는 «받은 문서 — …» 인 표지면(R-BLOG-VERBATIM · T-013859) 본문이나 제목을 고쳐야 풀리는 경고도 건너뛰고, 무엇을 건너뛰었는지 출력에 적는다. 오류와 설명 · 태그 · alt 는 그대로 본다
const skipped = [];
const isReceived = (src) => /^<!-- site-keyword-skip: 받은 문서(?: — [^\n]+?)? -->/.test(src.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^(?:[ \t]*\n)+/, ''));
const skipMark = (src) => src.match(/<!--\s*site-keyword-skip:([^]*?)-->/)?.[1].trim();
const kwNames = SITE_KEYWORDS.map((k) => k.name).join(' · ');
const kwHits = (text) => SITE_KEYWORDS.filter((k) => k.match.some((m) => text.includes(m)));
const kwCount = (text) => SITE_KEYWORDS.reduce((n, k) => n + k.match.reduce((a, m) => a + text.split(m).length - 1, 0), 0);
const body = (src) => src.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^```[\s\S]*?^```/gm, '').replace(/<!--[\s\S]*?-->/g, '');
// «## 한 줄로» 절 본문 + 첫 단락(제목 · import · 그림 · 표 · 인용 줄이 아닌 첫 글 줄 묶음)
const lead = (src) => {
	const b = body(src);
	const sum = b.match(/^## 한 줄로\n([\s\S]*?)(?=^## |$(?![\s\S]))/m)?.[1] ?? '';
	const first = b.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^(#|import |!\[|\||>|<)/.test(p)) ?? '';
	return `${sum}\n${first}`;
};

const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
// 원문만 보는 점검 — 발행 글과 초안이 같이 쓴다
const checkSource = (slug, src, f) => {
	const skip = skipMark(src);
	const received = isReceived(src);
	const passed = [];
	/** 본문이나 제목을 고쳐야 풀리는 경고 — 받은 문서면 적어만 둔다 */
	const warnText = (short, m) => (received ? passed.push(short) : warn(slug, m));
	// 1. 제목 · 설명 — 검색 결과에서 잘리지 않게
	if (f.title.length > 60) warnText(`제목 ${f.title.length}자`, `제목 ${f.title.length}자 — 60자 넘으면 검색 결과에서 잘림`);
	if (f.description.length < 40) err(slug, `설명 ${f.description.length}자 — 40자 이상으로(검색 · AI 요약에 쓰임)`);
	else if (f.description.length > 160) warn(slug, `설명 ${f.description.length}자 — 160자 넘으면 검색 결과에서 잘림(앞 80자에 핵심)`);
	if (!/\[\s*'/.test(f.tags)) warn(slug, '태그 없음');
	// 2. 첫 문단 — AI 요약이 앞부분을 많이 쓴다
	if (!/^## 한 줄로/m.test(src)) warnText('요약 절 없음', '«## 한 줄로» 요약 절 없음(AI · 검색 요약이 앞부분을 씀)');
	// 2-1. 사이트 핵심 키워드 — 제목 · 설명 하나 이상 + 요약 절 · 첫 단락 하나 이상(R-BLOG-SEO). 채우기는 경고
	if (skip === '') warn(slug, '사이트 핵심 키워드 건너뜀 표지에 까닭 없음 — <!-- site-keyword-skip: <까닭> -->');
	if (!skip || received) {
		if (!kwHits(`${f.title}\n${f.description}`).length) warnText('제목 · 설명에 핵심 키워드 없음', `사이트 핵심 키워드(${kwNames}) 가 제목 · 설명에 없음 — 글 주제에 맞는 말 하나를 자연스럽게(무관하면 건너뜀 표지 + 까닭)`);
		if (!kwHits(lead(src)).length) warnText('앞부분에 핵심 키워드 없음', `사이트 핵심 키워드(${kwNames}) 가 «## 한 줄로» · 첫 단락에 없음`);
	}
	if (kwCount(f.description) > 3) warn(slug, `설명에 사이트 핵심 키워드 ${kwCount(f.description)}번 — 키워드 채우기(3번 넘음)`);
	for (const k of SITE_KEYWORDS) if (k.match.reduce((a, m) => a + f.title.split(m).length - 1, 0) > 1) warnText(`제목에 «${k.name}» 되풀이`, `제목에 «${k.name}» 되풀이 — 키워드 채우기`);
	if (skip) skipped.push(`${slug}: ${skip}${passed.length ? ` — ${passed.join(' · ')}` : ''}`);
	// 3. 글 사이 링크 — 없는 글 · 초안으로 가는 링크는 발행하면 깨진다. 코드 안의 링크는 문법 예시라 보지 않는다
	for (const m of blankPostCode(src).matchAll(/\]\(\.\.\/([a-z0-9-]+)\/\)/g)) {
		const target = join(BLOG, m[1], 'index.md');
		const together = only.includes(m[1]) && existsSync(target); // 함께 점검하는 초안끼리는 같이 발행된다
		if (!together && (!existsSync(target) || fm(readFileSync(target, 'utf8')).draft)) err(slug, `깨진 글 링크 ../${m[1]}/ (초안이거나 없음 — 함께 발행하면 슬러그를 같이 주기)`);
	}
};

// 우리 사이트로 가는 링크를 dist 안의 자리로 푼다 — 밖이면 undefined · /blog 밖이면 null · 못 풀면 던진다
const SITE_ROOT = `${SITE.url}${SITE.base.replace(/\/$/, '')}/`;
const inSitePath = (href, from) => {
	const { hostname, pathname: base } = new URL(SITE_ROOT);
	const url = new URL(href, SITE_ROOT + from);
	if (url.hostname !== hostname) return undefined;
	const path = decodeURIComponent(url.pathname);
	return `${path}/` === base ? '' : path.startsWith(base) ? path.slice(base.length) : null;
};
// 목록과 글자 그대로 견준다 — 맥의 파일 시스템은 대소문자를 가르지 않는다
const distFiles = () => new Set(readdirSync(DIST, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => relative(DIST, join(e.parentPath, e.name))));
const opens = (files, path) => path !== null && (files.has(path) || files.has(join(path, 'index.html')));

// AI 용 원문의 링크 — 그 파일의 공개 주소로 풀어, 우리 사이트로 가는 것이 dist 에 있는지 본다(규칙 src/lib/SDD.md D11)
const checkRawLinks = () => {
	const files = distFiles();
	const count = { md: 0, full: 0 };
	const scan = (file, text, kind) => {
		const prose = blankCode(text);
		for (const m of prose.matchAll(/\]\(\s*<?((?:[^\s()<>]|\([^\s()]*\))+)/g)) {
			let i = m.index;
			for (let depth = 0; i >= 0; i--) {
				if (prose[i] === ']') depth++;
				else if (prose[i] === '[' && --depth === 0) break;
			}
			if ((prose[i - 1] === '!' && prose[i - 2] !== '\\') || m[1].startsWith('#')) continue; // 그림 · 같은 글의 절
			let path;
			try {
				path = inSitePath(m[1], file);
			} catch {
				err(file, `원문 링크를 풀 수 없음 ${m[1]}`);
				continue;
			}
			if (path === undefined) continue;
			count[kind]++;
			if (!opens(files, path)) err(file, `원문 링크가 없는 주소로 감 ${m[1]}`);
		}
	};
	const postLink = new RegExp(`\\]\\(\\s*<?${SITE_ROOT.replace(/[.]/g, '\\.')}posts/[^/)\\s]+/`, 'g');
	for (const f of files) {
		if (!/^posts\/[^/]+\.md$/.test(f)) continue;
		const text = readFileSync(join(DIST, f), 'utf8');
		scan(f, text, 'md');
		// 코드로 잘못 가려 빠뜨린 링크 — 바꾸는 쪽과 같은 blankCode 로는 못 보므로 글 페이지의 링크 수와 견준다
		const page = f.replace(/\.md$/, '/index.html');
		const inPage = files.has(page) ? (readFileSync(join(DIST, page), 'utf8').match(/<a [^>]*href="\.\.\/(?!\.)[^/"]+\/?(?:[#?][^"]*)?"/g) ?? []).length : 0;
		const inRaw = (text.match(postLink) ?? []).length;
		if (inRaw < inPage) err(f, `글 페이지의 글 링크 ${inPage} 개 가운데 원문에서 전체 주소로 나간 것이 ${inRaw} 개`);
	}
	// 한 글의 안 닫힌 코드 블록이 뒤 글을 가리지 않게 글마다 나눈다
	const full = files.has('llms-full.txt') ? readFileSync(join(DIST, 'llms-full.txt'), 'utf8') : '';
	for (const part of full.split(/\n---\n\n(?=# .*\n\n> .*\n\n- 주소: )/)) scan('llms-full.txt', part, 'full');
	if (!count.md) err('site', '원문 .md 에서 센 링크가 0 — 셀 것이 없으면 통과가 아니다');
	if (!count.full) err('site', 'llms-full.txt 에서 센 링크가 0');
	return `원문 링크 ${count.md} · llms-full ${count.full}`;
};

if (rawAt > 0) {
	if (!existsSync(DIST)) {
		console.error('check-seo: --raw-links 뒤에 빌드 결과 폴더를 줍니다');
		process.exit(2);
	}
	const counted = checkRawLinks();
	for (const e of errors) console.log('  오류 ' + e);
	console.log(`check-seo: ${counted} · 오류 ${errors.length}`);
	process.exit(errors.length ? 1 : 0);
}

// 초안 점검 — 슬러그를 주면 그 글의 원문만 본다 (시리즈는 슬러그를 함께 준다)
// 노출 시험표의 글 줄(scripts/check-seo/SDD.md · T-014289) — 글마다 독자 질문 둘이 있어야 발행 뒤에 노출을 잴 수 있다
const EXPOSURE = 'docs/domain/search.md';
const EXPOSURE_HEAD = ['글', '질문 1', '질문 2'];
const isBlankQuestion = (q) => !/[\p{L}\p{N}]/u.test(q) || /^<[^<>]*>$/.test(q) || /^(없음|미정|TODO|TBD)$/i.test(q);
// «## 시험표» 절에서 머리 줄이 맞는 첫 표만 읽는다 — 같은 절의 다른 표에도 슬러그가 있다
function readExposure() {
	const path = join(ROOT, EXPOSURE);
	const lines = existsSync(path) ? readFileSync(path, 'utf8').split('\n') : [];
	const cells = (line) => line.trim().split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
	const from = lines.findIndex((l) => l.trimEnd() === '## 시험표');
	const next = lines.findIndex((l, i) => i > from && l.startsWith('## '));
	const end = next < 0 ? lines.length : next;
	const head = lines.findIndex((l, i) => from >= 0 && i > from && i < end && l.startsWith('|') && EXPOSURE_HEAD.every((h, k) => cells(l)[k + 1] === h));
	if (head < 0) return null;
	const rows = [];
	let last = head + 1; // 머리 아래 구분 줄
	while (lines[last + 1]?.startsWith('|')) rows.push({ line: ++last + 1, cells: cells(lines[last]) });
	// 표가 빈 줄로 끊겨 떨어져 나온 줄 — 다음 제목 앞까지
	const cut = [];
	for (let i = last + 1; i < end && !lines[i].startsWith('#'); i++) if (lines[i].startsWith('|')) cut.push({ line: i + 1, cells: cells(lines[i]) });
	return { width: cells(lines[head]).length, last: last + 1, next: Math.max(0, ...rows.map((r) => Number(r.cells[0]) || 0)) + 1, rows, cut };
}
function checkExposure(slug, table) {
	const own = (r) => r.cells[1]?.replace(/^`|`$/g, '') === slug;
	const rows = table.rows.filter(own);
	const cut = table.cut.find(own);
	if (!rows.length && cut) return warn(slug, `시험표에 줄이 없음 — ${EXPOSURE} ${cut.line}번째 줄이 표에서 떨어져 있어 ${table.last}번째 줄에 이어 붙임`);
	if (!rows.length) return warn(slug, `시험표에 줄이 없음 — ${EXPOSURE} ${table.last}번째 줄 아래에 넣고 질문을 채움: | ${table.next} | \`${slug}\` | <질문 1> | <질문 2> | 아래 기록 |${'  |'.repeat(table.width - 5)}`);
	if (rows.length > 1) return warn(slug, `시험표에 줄이 ${rows.length}개 — ${EXPOSURE} ${rows.map((r) => r.line).join(' · ')}번째 줄에서 하나만 남김`);
	const [{ line, cells }] = rows;
	if (cells.length !== table.width) return warn(slug, `시험표 줄의 칸이 ${cells.length}개(머리 줄은 ${table.width}개) — ${EXPOSURE} ${line}번째 줄`);
	const blank = ['질문 1', '질문 2'].filter((_, i) => isBlankQuestion(cells[i + 2]));
	if (blank.length) warn(slug, `시험표의 ${blank.join(' · ')} 칸이 비어 있음 — ${EXPOSURE} ${line}번째 줄에 독자가 검색할 말을 적음`);
}

if (only.length) {
	const exposure = readExposure();
	if (!exposure) err(EXPOSURE, '시험표를 못 찾음 — 파일이 없거나, 제목 «## 시험표» 나 머리 줄 «| # | 글 | 질문 1 | 질문 2 | …» 이 바뀌었나 봄');
	for (const slug of only) {
		const path = join(BLOG, slug, 'index.md');
		if (!existsSync(path)) { err(slug, '글이 없음'); continue; }
		const src = readFileSync(path, 'utf8');
		checkSource(slug, src, fm(src));
		if (exposure) checkExposure(slug, exposure);
		// 코드 안의 ![..](..) 는 문법 예시라 그림이 아니다
		const prose = blankPostCode(src);
		for (const m of prose.matchAll(/!\[([^\]]*)\]\(/g)) if (m[1].trim().length < 5) warn(slug, '짧거나 빈 이미지 alt');
	}
	for (const s of skipped) console.log('  건너뜀 ' + s);
	for (const w of warns) console.log('  경고 ' + w);
	for (const e of errors) console.log('  오류 ' + e);
	console.log(`check-seo: 지정한 글 ${only.length}편 · 오류 ${errors.length} · 경고 ${warns.length} · 키워드 건너뜀 ${skipped.length}`);
	// --strict: 초안 게이트(R-BLOG-SEO) — 경고도 실패
	const strict = process.argv.includes('--strict');
	process.exit(errors.length || (strict && warns.length) ? 1 : 0);
}

if (!existsSync(DIST)) {
	console.error('check-seo: dist 가 없습니다 — npm run build 먼저');
	process.exit(2);
}

const slugs = readdirSync(BLOG).filter((d) => existsSync(join(BLOG, d, 'index.md')));
const published = [];
const dates = [];
for (const slug of slugs) {
	const src = readFileSync(join(BLOG, slug, 'index.md'), 'utf8');
	const f = fm(src);
	if (f.draft) continue;
	published.push(slug);
	dates.push(Date.parse(f.date));
	checkSource(slug, src, f);
	// 4. 빌드 결과
	const htmlPath = join(DIST, 'posts', slug, 'index.html');
	if (!existsSync(htmlPath)) { err(slug, '빌드 HTML 없음'); continue; }
	const html = readFileSync(htmlPath, 'utf8');
	if (!html.includes('rel="canonical"')) err(slug, 'canonical 없음');
	if (/name="robots" content="noindex/.test(html)) err(slug, 'noindex 가 붙음');
	if (!html.includes('"BlogPosting"')) err(slug, 'JSON-LD BlogPosting 없음');
	if (kwHits(`${f.title}\n${f.description}\n${body(src)}`).length && !html.includes('"about":[')) err(slug, 'JSON-LD about(사이트 핵심 키워드) 없음');
	if (!html.includes('og:description')) err(slug, 'og:description 없음');
	if (!html.includes('type="text/markdown"')) err(slug, '원문 마크다운 링크(rel=alternate) 없음');
	if (!existsSync(join(DIST, 'posts', `${slug}.md`))) err(slug, '원문 .md 없음');
	for (const m of html.matchAll(/<img [^>]*>/g)) if (!m[0].includes('brand-icon') && !/alt="[^"]{5,}"/.test(m[0])) warn(slug, '짧거나 빈 이미지 alt');
}

// 5. 사이트 단위
const sitemap = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(join(DIST, f), 'utf8')).join('');
const llms = existsSync(join(DIST, 'llms.txt')) ? readFileSync(join(DIST, 'llms.txt'), 'utf8') : '';
if (!llms) err('site', 'llms.txt 없음');
if (!existsSync(join(DIST, 'llms-full.txt'))) err('site', 'llms-full.txt 없음');
// 사이트 핵심 키워드 — 홈 meta · JSON-LD · llms.txt 머리
const home = existsSync(join(DIST, 'index.html')) ? readFileSync(join(DIST, 'index.html'), 'utf8') : '';
for (const k of SITE_KEYWORDS) {
	if (!new RegExp(`<meta name="keywords" content="[^"]*${k.name}`).test(home)) err('site', `홈 meta keywords 에 «${k.name}» 없음`);
	if (!llms.includes(`${k.name}(${k.en})`)) err('site', `llms.txt 핵심 주제에 «${k.name}» 없음`);
}
if (!home.includes('"about":[')) err('site', '홈 JSON-LD about 없음');
// 첫 화면에서 공개한 글마다 링크 하나 — 검색엔진은 아는 페이지의 링크로 새 글을 찾는다(src/components/SDD.md D6)
const homeLinks = new Map();
const files = distFiles();
for (const [, href] of home.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
	let path = null;
	try { path = inSitePath(href, ''); } catch { /* 못 푸는 주소는 없는 주소와 같다 */ }
	if (path === undefined) continue;
	if (!opens(files, path)) err('site', `첫 화면의 링크가 없는 주소로 감 ${href}`);
	const slug = path?.match(/^posts\/([^/]+)\/$/)?.[1];
	if (slug) homeLinks.set(slug, (homeLinks.get(slug) ?? 0) + 1);
}
if (!published.length) err('site', '첫 화면과 견줄 공개한 글이 없음');
for (const slug of published) if (homeLinks.get(slug) !== 1) err(slug, `첫 화면의 글 링크가 ${homeLinks.get(slug) ?? 0}개(1개여야 함)`);
// 첫 화면과 글 목록의 수정일 = 가장 늦은 글 날짜(D5)
const newest = Math.max(...dates.filter((d) => !Number.isNaN(d)));
for (const path of ['', 'posts/']) {
	const at = Date.parse(sitemap.split(`<loc>${SITE_ROOT}${path}</loc><lastmod>`)[1]?.split('<')[0] ?? '');
	if (at !== newest) err('site', `사이트맵의 /${path} 수정일이 가장 늦은 글 날짜와 다름`);
}
for (const slug of published) {
	if (!sitemap.includes(`/posts/${slug}/`)) err(slug, '사이트맵에 없음');
	if (!llms.includes(`/posts/${slug}.md`)) err(slug, 'llms.txt 목차에 없음');
}
for (const d of readdirSync(join(DIST, 'posts'))) if (d.endsWith('.md') && !published.includes(d.slice(0, -3))) err(d, '초안이 원문 .md 로 나감');
const counted = checkRawLinks();

for (const s of skipped) console.log('  건너뜀 ' + s);

for (const w of warns) console.log('  경고 ' + w);
for (const e of errors) console.log('  오류 ' + e);
console.log(`check-seo: 발행 글 ${published.length}편 · 오류 ${errors.length} · 경고 ${warns.length} · 키워드 건너뜀 ${skipped.length} · ${counted}`);
process.exit(errors.length ? 1 : 0);
