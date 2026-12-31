import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { getCategory, getPlatform, getPosts, postUrl } from '../lib/posts';

export async function GET(context) {
	const posts = await getPosts();
	return rss({
		title: SITE.title,
		description: SITE.description,
		site: new URL(SITE.base.replace(/\/?$/, '/'), context.site).href,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: [getCategory(post.data.category).label, getPlatform(post.data.platform).label, ...post.data.tags],
			link: postUrl(post),
		})),
		customData: `<language>${SITE.lang}</language>`,
	});
}
