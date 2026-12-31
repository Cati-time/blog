// @ts-check

import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { SITE, CATEGORIES } from './site.config.mjs';

// ── 사이트맵 정리용: 낸 글의 분류와 날짜 ──
// 어떤 글을 냈는지는 여기서 정하지 않는다. src/lib/posts.ts getPosts 가 고른 글만 페이지가 되므로, 빌드가 만든 페이지 목록에서 읽는다.
const BLOG_DIR = './src/content/blog';
const basePath = SITE.base.replace(/\/?$/, '/');
const categoryIds = new Set(CATEGORIES.map((c) => c.id));
/** 글이 있는 분류 · 플랫폼 페이지만 사이트맵에 넣는다 (빈 페이지는 noindex) @type {Set<string>} */
const filledListPages = new Set();
/** 글 페이지의 lastmod = 수정일 또는 발행일 @type {Map<string, string | undefined>} */
const lastmod = new Map();
/** @type {import('astro').AstroIntegration} */
const readBuiltPosts = {
	name: 'read-built-posts',
	hooks: {
		'astro:build:done': ({ pages }) => {
			filledListPages.clear();
			lastmod.clear();
			const built = new Set(pages.map((p) => p.pathname));
			for (const d of readdirSync(BLOG_DIR, { withFileTypes: true })) {
				if (!d.isDirectory() || !built.has(`posts/${d.name}/`)) continue;
				const file = ['index.md', 'index.mdx'].map((f) => `${BLOG_DIR}/${d.name}/${f}`).find((f) => existsSync(f));
				if (!file) continue;
				const fm = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
				/** @param {string} k */
				const get = (k) => fm.match(new RegExp(`^${k}:\\s*['"]?([^'"\\n]*)`, 'm'))?.[1]?.trim();
				filledListPages.add(`${get('category')}/`).add(`${get('category')}/${get('platform')}/`);
				lastmod.set(`/posts/${d.name}/`, get('updatedDate') || get('pubDate'));
			}
			if (!lastmod.size) throw new Error('사이트맵에 쓸 글이 0 — 빌드가 만든 페이지 목록에서 posts/<글>/ 을 못 찾았다');
			// 첫 화면과 전체 글 목록은 글 목록이 내용이라 가장 늦은 글 날짜를 쓴다(src/components/SDD.md D5)
			const newest = [...lastmod.values()].map((d) => d ?? '').filter((d) => !Number.isNaN(Date.parse(d))).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
			if (newest) for (const path of ['/', '/posts/']) lastmod.set(path, newest);
		},
	},
};
/** @param {string} page */
const sitePath = (page) => new URL(page).pathname.slice(basePath.length - 1).replace(/^\//, '');

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	base: SITE.base,
	trailingSlash: 'always',
	integrations: [
		mdx(),
		readBuiltPosts, // sitemap() 앞이어야 한다. 적힌 차례대로 불리므로, 뒤에 두면 사이트맵에서 분류 · 플랫폼 페이지와 수정일이 모두 빠진다
		sitemap({
			filter: (page) => {
				const path = sitePath(page);
				return !categoryIds.has(path.split('/')[0]) || filledListPages.has(path);
			},
			serialize: (item) => {
				const date = lastmod.get(`/${sitePath(item.url)}`);
				return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
			},
		}),
	],
	markdown: {
		// 문장부호 자동 변환 끄기: "--force" 가 "–force" 로, "따옴표" 가 “따옴표” 로 바뀌지 않게 (내용은 쓴 그대로)
		processor: satteri({ features: { smartPunctuation: false } }),
		shikiConfig: {
			theme: 'github-light',
			wrap: false,
		},
	},
});
