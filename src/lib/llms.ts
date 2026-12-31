import { SITE, SITE_KEYWORDS } from '../consts';
import { blankCode } from './markdown-code.mjs';
import { getCategory, getPlatform, postMdUrl, postUrl, type Post } from './posts';

// AI 가 읽기 좋은 글 본문 — 사람 화면용 HTML 대신 원문 마크다운을 그대로 준다.
// 이미지 상대 경로(./x.svg)는 원문 저장소 경로라 빌드 주소와 다르다 — 그림은 alt 문장으로 읽힌다.
export const siteRoot = () => `${SITE.url}${SITE.base.replace(/\/$/, '')}`;
/** 경로(/blog/…) → 전체 주소 */
const absolute = (path: string) => `${SITE.url}${path}`;

const menus = (p: Post) =>
	`${getCategory(p.data.category).label} › ${[p.data.platform, ...p.data.alsoIn].map((id) => getPlatform(id).label).join(' · ')}`;

// 글 파일의 ../<slug>/ 는 글 페이지 기준이라 원문의 주소에서는 없는 곳으로 간다 — 내보낼 때만 전체 주소로(src/lib/SDD.md D7)
function absolutePostLinks(md: string): string {
	let out = '';
	let at = 0;
	for (const m of blankCode(md).matchAll(/\]\((\.\.\/(?!\.{1,2}\/)([^\s/()<>#?]+)\/)(?=[)\s#?])/g)) {
		const from = m.index + 2;
		out += md.slice(at, from) + absolute(postUrl({ id: m[2] }));
		at = from + m[1].length;
	}
	return out + md.slice(at);
}

export function postMarkdown(p: Post): string {
	const body = absolutePostLinks((p.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim());
	const head = [
		`# ${p.data.title}`,
		'',
		`> ${p.data.description}`,
		'',
		`- 주소: ${absolute(postUrl(p))}`,
		`- 메뉴: ${menus(p)}`,
		`- 발행: ${p.data.pubDate.toISOString().slice(0, 10)}${p.data.updatedDate ? ` · 수정: ${p.data.updatedDate.toISOString().slice(0, 10)}` : ''}`,
		...(p.data.tags.length ? [`- 태그: ${p.data.tags.join(', ')}`] : []),
		`- 출처: ${SITE.title} (${SITE.author})`,
		'',
	];
	return [...head, body, ''].join('\n');
}

export function llmsIndex(posts: Post[]): string {
	const lines = [
		`# ${SITE.title}`,
		'',
		`> ${SITE.description}`,
		'',
		`핵심 주제: ${SITE_KEYWORDS.map((k) => `${k.name}(${k.en})`).join(' · ')}`,
		'',
		'이 블로그의 글은 모두 필자가 실제 저장소의 코드 · 커밋 · 결정 기록을 다시 세어 확인한 뒤 씁니다. 숫자가 없는 효과는 «판단» 이라고 밝힙니다.',
		`용어집: ${siteRoot()}/glossary/ · 전체 본문(한 파일): ${siteRoot()}/llms-full.txt · RSS: ${siteRoot()}/rss.xml`,
		'',
		'## 글',
		'',
		...posts.map((p) => `- [${p.data.title}](${absolute(postMdUrl(p))}): ${p.data.description}`),
		'',
	];
	return lines.join('\n');
}
