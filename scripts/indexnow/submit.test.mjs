// 짧은 시간 제한은 «안 열림» 을 보는 시험에만 준다 — 기계가 바쁠 때 거짓 빨강이 나지 않게
// submit.mjs 의 짝 시험 — 이 기계 안의 임시 서버만 쓴다(BDD S1 ~ S9 · 설계 SDD.md D10). 실행: node --test scripts/indexnow/submit.test.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SUBMIT = fileURLToPath(new URL('./submit.mjs', import.meta.url));
const KEY = 'a'.repeat(32);
const REAL = 'https://api.indexnow.org/indexnow';
const sha = (s) => createHash('sha256').update(s).digest('hex');

// 공개 사이트 겸 받는 쪽. live = 경로 → 본문(문자열 = 200) 이나 { status, headers }
let server, site, live, answer, posts, dir, seen;
before(async () => {
	server = createServer((req, res) => {
		const path = new URL(req.url, 'http://x').pathname;
		if (req.method === 'POST') {
			let body = '';
			req.on('data', (c) => (body += c)).on('end', () => {
				posts.push({ path, body, type: req.headers['content-type'] });
				if (answer === 'hang') return;
				if (answer === 'cut') return req.socket.destroy();
				res.writeHead(answer.status ?? answer, answer.headers).end('::error::본문');
			});
			return;
		}
		seen[path] = (seen[path] ?? 0) + 1;
		const got = typeof live[path] === 'function' ? live[path](seen[path]) : live[path];
		if (got === 'hang') return;
		if (got === 'cut') return req.socket.destroy();
		if (got === undefined) return res.writeHead(404).end('없음');
		if (typeof got === 'string') return res.writeHead(200).end(got);
		res.writeHead(got.status, got.headers).end(got.body ?? '');
	});
	await new Promise((r) => server.listen(0, '127.0.0.1', r));
	site = `http://127.0.0.1:${server.address().port}/blog`;
});
after(() => { server.closeAllConnections(); server.close(); });
beforeEach(() => {
	live = {}; posts = []; seen = {}; answer = 200;
	dir = mkdtempSync(join(tmpdir(), 'indexnow-'));
	mkdirSync(join(dir, 'public'));
	writeFileSync(join(dir, 'public', `${KEY}.txt`), KEY);
	mkdirSync(join(dir, 'dist', 'posts'), { recursive: true });
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

const build = (slug, text, canonical = `${site}/posts/${slug}/`) => {
	mkdirSync(join(dir, 'dist', 'posts', slug), { recursive: true });
	writeFileSync(join(dir, 'dist', 'posts', slug, 'index.html'), `<link rel="canonical" href="${canonical}">`);
	writeFileSync(join(dir, 'dist', 'posts', `${slug}.md`), text);
};
const publish = (slug, text) => { live[`/blog/posts/${slug}.md`] = text; live[`/blog/posts/${slug}/`] = '<html>'; };
const index = (...slugs) => { live['/blog/llms.txt'] = slugs.map((s) => `- [글](${site}/posts/${s}.md): 설명`).join('\n'); };
const known = () => { live[`/blog/${KEY}.txt`] = KEY; };
const run = (args, env = {}) => new Promise((done) => {
	const { GITHUB_ACTIONS, GITHUB_OUTPUT, GITHUB_STEP_SUMMARY, ...rest } = process.env;
	const child = spawn(process.execPath, [SUBMIT, ...args], { cwd: dir, env: { ...rest, ...env } });
	let out = '';
	child.stdout.on('data', (c) => (out += c)); child.stderr.on('data', (c) => (out += c));
	child.on('close', (rc) => done({ rc, out }));
});
const plan = async (...more) => {
	const file = join(dir, 'output');
	writeFileSync(file, '');
	const r = await run(['plan', '--dist', 'dist', '--site', site, '--retry-ms', '1', ...more], { GITHUB_OUTPUT: file });
	const line = readFileSync(file, 'utf8');
	return { ...r, line, items: line ? JSON.parse(line.replace(/^plan=/, '')) : null };
};
const names = (r) => r.items?.map((i) => (i.sha256 ? '' : '-') + i.url.slice(`${site}/posts/`.length, -1)).sort();
const send = (value, ...more) => run(['send', '--site', site, '--endpoint', `${new URL(site).origin}/indexnow`, '--every-ms', '5', '--limit-ms', '60000', ...more],
	{ GITHUB_STEP_SUMMARY: join(dir, 'summary'), ...(value === undefined ? {} : { PLAN: typeof value === 'string' ? value : JSON.stringify(value) }) });
const item = (slug, text) => ({ url: `${site}/posts/${slug}/`, sha256: text === null ? null : sha(text) });

// ── 계획 ──
test('S1 고친 글과 새 글만 고른다', async () => {
	known(); index('same', 'edited');
	for (const s of ['same', 'edited']) publish(s, '옛 글');
	build('same', '옛 글'); build('edited', '고친 글'); build('new', '새 글');
	const r = await plan();
	assert.equal(r.rc, 0, r.out);
	assert.deepEqual(names(r), ['edited', 'new']);
	assert.equal(r.items.find((i) => i.url.includes('edited')).sha256, sha('고친 글'));
});
test('S2 키 파일이 아직 공개되지 않았으면 모두 고른다', async () => {
	index('a', 'b'); publish('a', '글'); publish('b', '글'); build('a', '글'); build('b', '글');
	assert.deepEqual(names(await plan()), ['a', 'b']);
});
test('S3 지운 글은 고르고 공개한 적 없는 초안은 고르지 않는다', async () => {
	known(); index('kept', 'gone'); publish('kept', '글'); publish('gone', '글'); build('kept', '글');
	mkdirSync(join(dir, 'src/content/blog/draft-post'), { recursive: true });
	writeFileSync(join(dir, 'src/content/blog/draft-post/index.md'), '---\ndraft: true\n---\n');
	assert.deepEqual(names(await plan()), ['-gone']);
});
test('S4 바뀐 글이 없으면 빈 목록을 넘긴다', async () => {
	known(); index('a'); publish('a', '글'); build('a', '글');
	const r = await plan();
	assert.equal(r.rc, 0); assert.equal(r.line, 'plan=[]\n');
});
for (const [name, set] of [
	['사이트가 통째로 안 열림', () => {}],
	['키 파일이 500', () => { index('a'); live[`/blog/${KEY}.txt`] = { status: 500 }; }],
	['키 파일이 답하지 않음', () => { index('a'); live[`/blog/${KEY}.txt`] = 'hang'; }],
	['키 파일이 다른 곳으로 보냄', () => { index('a'); live[`/blog/${KEY}.txt`] = { status: 302, headers: { location: '/blog/llms.txt' } }; }],
	['공개 원문이 503', () => { known(); index('a'); live['/blog/posts/a.md'] = { status: 503 }; }],
	['llms.txt 가 404', () => { known(); publish('a', '글'); }],
	['llms.txt 에 글 주소가 없음', () => { known(); live['/blog/llms.txt'] = '# 제목'; publish('a', '글'); }],
]) test(`S6 계획 실패 — ${name}`, async () => {
	set(); build('a', '글');
	const r = await plan('--timeout-ms', name.includes('답하지') ? '300' : '10000');
	assert.equal(r.rc, 1, r.out); assert.equal(r.line, ''); assert.match(r.out, /::error::/);
});
test('잠깐 끊긴 것은 다시 해 본다', async () => {
	known(); index('a'); build('a', '글'); live['/blog/posts/a.md'] = (n) => (n < 3 ? { status: 503 } : '글');
	assert.equal((await plan()).line, 'plan=[]\n');
});
test('빌드에 글이 없으면 실패', async () => { known(); index('a'); assert.equal((await plan()).rc, 1); });
test('글 페이지가 없는 원문은 글이 아니다', async () => {
	known(); index('a'); publish('a', '글'); build('a', '글'); writeFileSync(join(dir, 'dist/posts/stray.md'), 'x');
	assert.equal((await plan()).line, 'plan=[]\n');
});
test('글 페이지의 canonical 이 보낼 주소와 다르면 실패', async () => {
	known(); index('a'); publish('a', '글'); build('a', '글', `${site}/post/a/`);
	const r = await plan(); assert.equal(r.rc, 1); assert.match(r.out, /canonical/);
});
test('쓸 수 없는 글 이름이면 실패', async () => { known(); index('a'); build("a'b", '글'); assert.equal((await plan()).rc, 1); });
test('키 파일이 둘이거나 내용이 다르면 실패', async () => {
	index('a'); build('a', '글');
	writeFileSync(join(dir, 'public', `${KEY}.txt`), 'b'); assert.equal((await plan()).rc, 1);
	writeFileSync(join(dir, 'public', `${KEY}.txt`), KEY); writeFileSync(join(dir, 'public', `${'b'.repeat(32)}.txt`), 'b'.repeat(32)); assert.equal((await plan()).rc, 1);
});
test('S8 손으로 고른 글만 · all 은 모두 · 없는 글은 실패', async () => {
	known(); index('a', 'b'); for (const s of ['a', 'b']) { publish(s, '글'); build(s, '글'); }
	assert.deepEqual(names(await plan('--only=a')), ['a']);
	assert.deepEqual(names(await plan('--only= a, b ')), ['a', 'b']);
	assert.deepEqual(names(await plan('--only=all')), ['a', 'b']);
	assert.deepEqual(names(await plan('--only=')), []);
	assert.equal((await plan('--only=a,draft')).rc, 1);
});
test('도구가 만드는 이름은 모두 받는다', async () => {
	known(); index('a'); publish('a', '글'); for (const s of ['a', 'ai-', 'My_post.v2']) build(s, '글');
	assert.deepEqual(names(await plan()), ['My_post.v2', 'ai-']);
});
test('설명에 다른 .md 링크가 있어도 글 주소만 읽는다', async () => {
	known(); index('a', 'gone'); live['/blog/llms.txt'] += ' [README](https://github.com/o/r/blob/main/README.md) 설명\n- [책 [1]](' + site + '/posts/b.md): 설명';
	publish('a', '글'); publish('b', '글'); build('a', '글'); build('b', '글');
	assert.deepEqual(names(await plan()), ['-gone']);
});
test('S8 초안으로 남아 있는 글은 지운 글로 골라도 보내지 않는다', async () => {
	known(); index('a'); build('a', '글'); mkdirSync(join(dir, 'src/content/blog/secret'), { recursive: true });
	const r = await plan('--only=-secret'); assert.equal(r.rc, 1); assert.equal(r.line, '');
});
test('S8 지운 글도 골라 다시 보낼 수 있다', async () => {
	known(); index('a'); publish('a', '글'); build('a', '글');
	assert.deepEqual(names(await plan('--only=-gone')), ['-gone']);
	assert.equal((await plan('--only=-a')).rc, 1);
});

// ── 보내기 ──
test('S1 S3 열린 글과 닫힌 글을 한 번에 보내고 기록에 남긴다', async () => {
	known(); publish('a', '글');
	const r = await send([item('a', '글'), item('gone', null)]);
	assert.equal(r.rc, 0, r.out); assert.equal(posts.length, 1);
	assert.deepEqual(JSON.parse(posts[0].body), { host: new URL(site).host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: [`${site}/posts/a/`, `${site}/posts/gone/`] });
	assert.match(posts[0].type, /application\/json; charset=utf-8/);
	for (const text of [r.out, readFileSync(join(dir, 'summary'), 'utf8')]) assert.match(text, /posts\/a\//);
});
test('S4 빈 목록이면 보내지 않고 성공', async () => { const r = await send('[]'); assert.equal(r.rc, 0); assert.equal(posts.length, 0); });
for (const [name, value] of [['없음', undefined], ['빈 값', ''], ['못 읽는 값', '{'], ['목록 아님', '{}'], ['우리 밖 주소', [{ url: 'https://example.com/blog/posts/a/', sha256: null }]], ['글 아닌 주소', () => [{ url: `${site}/posts/../about/`, sha256: null }]], ['내용 값 없음', () => [{ url: `${site}/posts/a/` }]]])
	test(`S6 계획이 이상하면 실패 — ${name}`, async () => {
		known(); publish('a', '글');
		const r = await send(typeof value === 'function' ? value() : value);
		assert.equal(r.rc, 1, r.out); assert.equal(posts.length, 0); assert.match(r.out, /::error::/);
		if (!Array.isArray(value) && typeof value !== 'function' && value !== '{}') assert.match(r.out, /resend/);
	});
test('늦게 열려도 기다렸다 보낸다', async () => {
	live[`/blog/${KEY}.txt`] = (n) => (n < 3 ? { status: 503 } : KEY);
	live['/blog/posts/a.md'] = (n) => (n < 2 ? 'cut' : n < 4 ? '옛 글' : '글'); live['/blog/posts/a/'] = (n) => (n < 2 ? undefined : '<html>');
	const r = await send([item('a', '글')]);
	assert.equal(r.rc, 0, r.out); assert.equal(posts.length, 1);
});
for (const [name, set, value = () => item('a', '글')] of [
	['원문이 옛 것', () => { known(); publish('a', '옛 글'); }],
	['글 페이지가 404', () => { known(); live['/blog/posts/a.md'] = '글'; }],
	['키 파일이 다른 내용', () => { publish('a', '글'); live[`/blog/${KEY}.txt`] = '<html>'; }],
	['요청이 매달림', () => { known(); publish('a', '글'); live['/blog/posts/a/'] = 'hang'; }],
	['지운 글이 아직 열림', () => { known(); publish('gone', '글'); }, () => item('gone', null)],
	['지운 글 자리가 503', () => { known(); live['/blog/posts/gone/'] = { status: 503 }; }, () => item('gone', null)],
]) test(`S5 열리지 않으면 보내지 않는다 — ${name}`, async () => {
	set(); const r = await send([value()], '--limit-ms', '300', '--timeout-ms', name.includes('매달림') ? '200' : '10000');
	assert.equal(r.rc, 1, r.out); assert.equal(posts.length, 0); assert.match(r.out, /::error::/); assert.match(r.out, /resend/);
});
test('410 도 지운 것으로 본다', async () => { known(); live['/blog/posts/gone/'] = { status: 410 }; assert.equal((await send([item('gone', null)])).rc, 0); });
test('202 는 키 확인 중으로 적는다', async () => { known(); publish('a', '글'); answer = 202; const r = await send([item('a', '글')]); assert.equal(r.rc, 0); assert.match(r.out, /키 확인 중/); });
for (const a of [400, 403, 422, 429, 500, { status: 302, headers: { location: '/blog/llms.txt' } }, 'hang', 'cut'])
	test(`S6 받는 쪽이 받지 않으면 실패 — ${JSON.stringify(a)}`, async () => {
		known(); index('a'); publish('a', '글'); answer = a;
		const r = await send([item('a', '글')], '--post-ms', a === 'hang' ? '300' : '30000');
		assert.equal(r.rc, 1, r.out); assert.equal(posts.length, 1);
		if (typeof a !== 'string') assert.match(r.out, new RegExp(`::error::.*${a.status ?? a}`));
		assert.match(r.out, /resend.*\ba\b/s); assert.doesNotMatch(r.out, /본문/);
		assert.match(readFileSync(join(dir, 'summary'), 'utf8'), /resend/);
	});
test('S7 받는 주소가 없으면 기다리지 않고 찍기만 한다', async () => {
	const r = await run(['send', '--site', site], { PLAN: JSON.stringify([item('a', '글')]) });
	assert.equal(r.rc, 0, r.out); assert.match(r.out, /urlList/); assert.equal(posts.length, 0); assert.deepEqual(seen, {});
});
// 진짜 주소를 쓰는 표본은 계획을 빈 목록으로 준다 — 막는 코드가 깨져도 나갈 것이 없다
for (const [name, args, env] of [
	['Actions 밖의 진짜 주소', () => ['--endpoint', REAL], {}],
	['시험 사이트와 진짜 주소', () => ['--endpoint', REAL, '--site', site], { GITHUB_ACTIONS: 'true' }],
	['진짜 사이트와 이 기계', () => ['--endpoint', `${new URL(site).origin}/indexnow`], {}],
	['다른 곳', () => ['--endpoint', 'https://example.com/indexnow'], { GITHUB_ACTIONS: 'true' }],
	['이 기계를 흉내 낸 이름', () => ['--endpoint', 'http://127.0.0.1.example.com/', '--site', site], {}],
	['빈 주소', () => ['--endpoint', '', '--site', site], {}],
]) test(`S9 보낼 수 없는 짝이면 아무것도 안 한다 — ${name}`, async () => {
	const r = await run(['send', ...args()], { PLAN: '[]', ...env });
	assert.equal(r.rc, 1, r.out); assert.equal(posts.length, 0); assert.deepEqual(seen, {});
});
test('모르는 명령과 인자는 실패', async () => { assert.equal((await run([])).rc, 1); assert.equal((await run(['send', '--endpont', 'x'], { PLAN: '[]' })).rc, 1); });

// ── 워크플로 ──
test('워크플로가 결과를 넘기고 배포 뒤에만 보낸다', () => {
	const yml = readFileSync(new URL('../../.github/workflows/deploy.yml', import.meta.url), 'utf8');
	const [, build_, deploy, notify] = yml.match(/\n  build:\n([\s\S]*?)\n  deploy:\n([\s\S]*?)\n  notify:\n([\s\S]*)$/) ?? [];
	assert.ok(notify, 'job 차례 build · deploy · notify');
	assert.match(build_, /outputs:\n      plan: \$\{\{ steps\.plan\.outputs\.plan \}\}/);
	assert.match(build_, /id: plan\n        continue-on-error: true\n        timeout-minutes: 5\n/);
	assert.ok(build_.indexOf('withastro/action') < build_.indexOf('id: plan'), '업로드 뒤');
	assert.match(build_, /RESEND: \$\{\{ inputs\.resend \}\}/);
	assert.doesNotMatch(deploy, /notify|indexnow/i);
	assert.match(notify, /^    needs: \[build, deploy\]\n    if: github\.ref == 'refs\/heads\/main'\n/m);
	assert.match(notify, /^    continue-on-error: true\n    timeout-minutes: 20\n    permissions:\n      contents: read\n/m);
	assert.match(notify, /PLAN: \$\{\{ needs\.build\.outputs\.plan \}\}/);
	assert.ok(notify.includes(`send --endpoint ${REAL}`));
	assert.doesNotMatch(yml, /always\(\)/);
	for (const [line] of yml.matchAll(/^.*\brun:.*$/gm)) assert.doesNotMatch(line, /\$\{\{/);
});
