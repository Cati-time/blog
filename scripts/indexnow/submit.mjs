#!/usr/bin/env node
// 배포 뒤 바뀐 글 주소를 검색엔진에 알린다(IndexNow). 설계 = 같은 폴더 SDD.md · 부르는 곳 = .github/workflows/deploy.yml
//   node scripts/indexnow/submit.mjs plan --dist dist [--only=<글,-지운글 | all>]   배포 앞 — 보낼 글을 고른다
//   PLAN='…' node scripts/indexnow/submit.mjs send [--endpoint <주소>]             배포 뒤 — 열린 것을 보고 보낸다. 주소가 없으면 찍기만 한다
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { parseArgs } from 'node:util';
import { SITE } from '../../site.config.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const REAL_SITE = `${SITE.url}${SITE.base}`.replace(/\/+$/, '');
const SLUG = /^\w[\w.-]*$/; // 주소와 셸과 로그에 그대로 써도 되는 글자만. 글 이름의 규칙은 여기서 정하지 않는다
const RESEND = '다시 보내기: 10분 뒤 Actions 의 «Run workflow» 에서 resend 에';
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

/** 다른 곳으로 보내는 답은 따라가지 않는다. 물음표 값은 CDN 에 남은 옛 답을 피하려는 것이다 */
const get = (url, timeout) => fetch(`${url}?t=${Date.now()}`, { redirect: 'manual', signal: AbortSignal.timeout(timeout) });

const readKey = () => {
	const files = readdirSync('public').filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
	if (files.length !== 1) throw new Error(`키 파일이 ${files.length}개다(public 에 1개여야 함)`);
	const key = files[0].slice(0, -4);
	if (readFileSync(join('public', files[0]), 'utf8') !== key) throw new Error('키 파일의 내용이 이름과 다르다');
	return key;
};

const slugOf = (url, site) => {
	const slug = url.startsWith(`${site}/posts/`) && url.endsWith('/') ? url.slice(`${site}/posts/`.length, -1) : '';
	if (!SLUG.test(slug)) throw new Error(`글 주소가 아니다 ${JSON.stringify(url)}`);
	return slug;
};

async function plan({ dist, only, site, ...o }) {
	const read = async (path, allowed) => {
		for (let left = 4; ; left--) {
			let why;
			try {
				const res = await get(`${site}/${path}`, o.timeout);
				if (allowed.includes(res.status)) return res.status === 200 ? Buffer.from(await res.arrayBuffer()) : null;
				why = `답 ${res.status}`;
			} catch (e) { why = e.name; }
			if (!left) throw new Error(`공개 사이트의 ${path} 를 못 읽음(${why})`);
			await sleep(o.retry);
		}
	};
	const key = readKey();
	const posts = join(dist, 'posts');
	const built = new Map();
	for (const file of readdirSync(posts).filter((f) => f.endsWith('.md'))) {
		const slug = file.slice(0, -3);
		const page = join(posts, slug, 'index.html');
		if (!existsSync(page)) continue;
		const url = `${site}/posts/${slug}/`;
		slugOf(url, site);
		// 주소를 만드는 담당(src/lib/posts.ts postUrl)은 astro 안에서만 부를 수 있어, 그 담당이 만든 canonical 과 견준다
		const canonical = readFileSync(page, 'utf8').match(/<link rel="canonical" href="([^"]*)"/)?.[1];
		if (canonical !== url) throw new Error(`글 페이지의 canonical 이 보낼 주소와 다르다 ${JSON.stringify(canonical)} ≠ ${url}`);
		built.set(slug, { url, sha256: sha256(readFileSync(join(posts, file))) });
	}
	if (!built.size) throw new Error(`${posts} 에 글이 없다`);

	if (only === 'all') return [...built.values()];
	if (only) return only.split(',').map((name) => {
		const [, gone, slug] = name.trim().match(/^(-?)(.*)$/);
		if (!SLUG.test(slug) || built.has(slug) === Boolean(gone)) throw new Error(`고른 글이 새 빌드와 맞지 않는다 ${JSON.stringify(name)}`);
		if (gone && existsSync(join('src/content/blog', slug))) throw new Error(`글이 저장소에 초안으로 남아 있어 보내지 않는다 ${slug}`);
		return built.get(slug) ?? { url: `${site}/posts/${slug}/`, sha256: null };
	});

	const llms = String(await read('llms.txt', [200]));
	const live = [...llms.matchAll(/^- .*?\]\((\S+?\/posts\/[^)\s]+)\.md\): /gm)].map((m) => `${m[1]}/`);
	if (!live.length) throw new Error('공개된 llms.txt 에 글 주소가 없다');
	const gone = live.filter((url) => !built.has(slugOf(url, site))).map((url) => ({ url, sha256: null }));
	const first = (await read(`${key}.txt`, [200, 404])) === null;
	const changed = await Promise.all([...built].map(async ([slug, post]) => {
		if (first) return post;
		const old = await read(`posts/${slug}.md`, [200, 404]);
		return old === null || sha256(old) !== post.sha256 ? post : null;
	}));
	return [...changed.filter(Boolean), ...gone];
}

async function waitOpen(items, key, { site, ...o }) {
	const status = async (url) => (await get(url, o.timeout)).status;
	const body = async (url) => { const res = await get(url, o.timeout); return res.status === 200 ? Buffer.from(await res.arrayBuffer()) : null; };
	let left = [
		{ name: '키 파일', ok: async () => String(await body(`${site}/${key}.txt`)) === key },
		...items.map(({ url, sha256: want }) => ({
			name: url,
			ok: async () => {
				if (want === null) return [404, 410].includes(await status(url));
				const raw = await body(`${url.slice(0, -1)}.md`);
				return raw !== null && sha256(raw) === want && (await status(url)) === 200;
			},
		})),
	];
	const end = Date.now() + o.limit;
	for (;;) {
		const done = await Promise.all(left.map((c) => c.ok().catch(() => false)));
		left = left.filter((_, i) => !done[i]);
		if (!left.length) return;
		if (Date.now() >= end) throw new Error(`시간 안에 배포된 모습이 안 됨: ${left.map((c) => c.name).join(' ')}`);
		await sleep(o.every);
	}
}

/** 둘 다 이 기계이거나, 둘 다 진짜이고 GitHub Actions 안이어야 보낸다 — 시험이나 손이 실수로 보내지 않게 */
function checkPair(site, endpoint) {
	const local = (u) => URL.canParse(u) && new URL(u).protocol === 'http:' && new URL(u).hostname === '127.0.0.1';
	if (local(site) && local(endpoint)) return;
	if (site === REAL_SITE && endpoint === ENDPOINT && process.env.GITHUB_ACTIONS === 'true') return;
	throw new Error('이 짝으로는 보낼 수 없다 — 진짜 주소로는 GitHub Actions 안에서만 보낸다');
}

async function send({ endpoint, site, ...o }) {
	if (endpoint !== undefined) checkPair(site, endpoint);
	let items;
	try { items = JSON.parse(process.env.PLAN ?? ''); } catch { throw new Error(`계획이 없거나 읽을 수 없다 — build 의 계획 단계를 본다 · ${RESEND} 이번에 바뀐 글 이름(지운 글은 앞에 -)이나 all`); }
	if (!Array.isArray(items) || items.some((i) => i?.sha256 !== null && !/^[a-f0-9]{64}$/.test(i?.sha256))) throw new Error('계획의 꼴이 다르다');
	const names = items.map((i) => (i.sha256 === null ? '-' : '') + slugOf(String(i.url), site));
	if (!items.length) return report('바뀐 글이 없어 보내지 않음');
	const key = readKey();
	const body = JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: items.map((i) => i.url) });
	if (endpoint === undefined) return console.log(`받는 주소가 없어 찍기만 함\n${body}`);
	try {
		await waitOpen(items, key, { site, ...o });
		let res;
		try {
			res = await fetch(endpoint, { method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body, signal: AbortSignal.timeout(o.post) });
		} catch (e) { throw new Error(`답이 없어 받았는지 모름(${e.name})`); }
		if (![200, 202].includes(res.status)) throw new Error(`받지 않음 — 답 ${res.status}`);
		report(`${res.status === 202 ? '받음 · 키 확인 중' : '받음'}(답 ${res.status}) · ${items.length}개`, ...items.map((i) => i.url));
	} catch (e) {
		throw new Error(`${e.message} · ${RESEND} ${names.join(',')}`);
	}
}

const report = (title, ...lines) => {
	const text = [`IndexNow: ${title}`, ...lines.map((l) => `- ${l}`)].join('\n');
	console.log(text);
	if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
};

try {
	const s = { type: 'string' };
	const { values: v, positionals: [command, ...extra] } = parseArgs({ allowPositionals: true, options: { dist: s, only: s, site: s, endpoint: s, 'retry-ms': s, 'timeout-ms': s, 'every-ms': s, 'limit-ms': s, 'post-ms': s } });
	const ms = (name, or) => Number(v[`${name}-ms`] ?? or);
	const o = { site: v.site ?? REAL_SITE, retry: ms('retry', 5_000), timeout: ms('timeout', 10_000), post: ms('post', 30_000), every: ms('every', 10_000), limit: ms('limit', 900_000) };
	if (extra.length || !['plan', 'send'].includes(command)) throw new Error('쓰는 법: submit.mjs plan --dist <폴더> | submit.mjs send');
	if (command === 'send') await send({ ...o, endpoint: v.endpoint });
	else {
		const items = await plan({ ...o, dist: v.dist ?? 'dist', only: v.only?.trim() });
		console.log(`알릴 글 ${items.length}개`, ...items.map((i) => `\n- ${i.sha256 ? '' : '(지움) '}${i.url}`));
		if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `plan=${JSON.stringify(items)}\n`);
	}
} catch (e) {
	const why = `IndexNow: ${String(e.message).replace(/\s+/g, ' ')}`;
	console.log(`::error::${why}`);
	if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `**실패** ${why}\n`);
	process.exitCode = 1;
}
