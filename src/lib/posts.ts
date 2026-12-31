import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, PLATFORMS, platformsOf } from '../../site.config.mjs';

export type Post = CollectionEntry<'blog'>;
export type Category = (typeof CATEGORIES)[number];
export type Platform = (typeof PLATFORMS)[number];
export { CATEGORIES, PLATFORMS, platformsOf };

const base = import.meta.env.BASE_URL;

/**
 * 발행된 글을 최신 순으로. 날짜가 같으면 slug 역순 — 시리즈는 마지막 편이 위(③②①).
 * 개발 서버에서는 draft 도 보입니다. 개발 서버에서도 빼야 하면 `drafts: false` 를 넘깁니다.
 */
export async function getPosts({ drafts = import.meta.env.DEV }: { drafts?: boolean } = {}): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => drafts || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || b.id.localeCompare(a.id));
}

/** 카테고리(＋플랫폼)로 거른 글 */
export function filterPosts(posts: Post[], category: string, platform?: string): Post[] {
	return posts.filter(
		(p) => p.data.category === category && (!platform || p.data.platform === platform || p.data.alsoIn.includes(platform)),
	);
}

/** 태그별 글 개수 (많은 순) */
export async function getTagCounts(): Promise<[string, number][]> {
	const posts = await getPosts();
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id)!;
export const getPlatform = (id: string) => PLATFORMS.find((p) => p.id === id)!;

/** 글 주소(경로) — id 만 있으면 된다 */
export function postUrl(post: Pick<Post, 'id'>): string {
	return `${base}posts/${post.id}/`;
}

/** 글 원문 마크다운 주소 */
export function postMdUrl(post: Post): string {
	return `${base}posts/${post.id}.md`;
}

export function categoryUrl(category: string, platform?: string): string {
	return platform ? `${base}${category}/${platform}/` : `${base}${category}/`;
}

export function tagUrl(tag: string): string {
	return `${base}tags/${encodeURIComponent(tag)}/`;
}
