/** 글자 폭 — 탭은 줄 처음부터 센 네 칸 자리까지 간다. from = 이 글자가 시작하는 칸 */
const width = (/** @type {string} */ s, from = 0) => {
	let at = from;
	for (const c of s) at += c === '\t' ? 4 - (at % 4) : 1;
	return at - from;
};
// HTML 블록 — 안에서는 펜스도 들여쓴 코드도 열리지 않는다. 앞의 넷은 닫는 글자까지, 나머지는 빈 줄까지다
const RAW_HTML = /^<(!--|(?:pre|script|style|textarea)(?=[\s>]|$))/i;
const BLOCK_HTML = /^<(?:\/?(?:address|article|aside|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|nav|ol|optgroup|option|p|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?=[\s/>]|$)|\/?[a-z][^<>]*>\s*$)/i;

/**
 * 마크다운에서 코드 안 글자만 빈칸으로 바꾼다. 길이와 줄 수는 그대로라, 찾은 자리를 원래 글에 그대로 쓸 수 있다.
 * 펜스(``` · ~~~)와 네 칸 들여쓴 코드, 한 줄 안의 인라인 코드를 본다. 규칙은 src/lib/SDD.md D10.
 * @param {string} md
 * @param {string} [fill] 빈칸 대신 넣을 글자 하나
 */
export function blankCode(md, fill = ' ') {
	/** @type {{ mark: string, quotes: number, list: number } | null} */
	let fence = null;
	/** @type {{ end: RegExp, quotes: number } | null} end 가 나오는 줄에서 HTML 블록이 끝난다 */
	let html = null;
	let list = 0; // 목록 안 글이 시작하는 칸
	let deep = 0; // 들여쓴 코드를 셀 때 쓰는 그 칸 — 빈 줄 없이 이어진 줄로는 목록이 끝나지 않는다. 헷갈리면 크게 잡아 덜 가린다
	let gap = true; // 앞이 문단이 아닌가(빈 줄 · 제목 · 코드) — 문단에 이어진 들여쓰기는 코드가 아니다
	return md
		.split('\n')
		.map((line) => {
			const head = line.match(/^(?: {0,3}>[ \t]?)*/)?.[0] ?? '';
			const quotes = head.split('>').length - 1;
			const rest = line.slice(head.length);
			const left = width(head);
			const indent = width(rest.match(/^[ \t]*/)?.[0] ?? '', left);
			const blank = fill.repeat(line.length);
			const empty = /^[ \t\r]*$/.test(rest); // 다른 빈칸 글자(U+00A0 등)만 있는 줄은 빈 줄이 아니다
			// 인용이나 목록이 끝나면 닫지 않은 코드도 끝난다
			if (fence && (quotes < fence.quotes || (!empty && indent < fence.list))) fence = null;
			if (fence) {
				const end = rest.match(/^[ \t]*(`{3,}|~{3,})\s*$/)?.[1];
				if (end && quotes === fence.quotes && indent <= fence.list + 3 && end.startsWith(fence.mark)) {
					fence = null;
					gap = true;
				}
				return blank;
			}
			if (html && quotes < html.quotes) html = null;
			const inHtml = html;
			const bare = !inHtml || quotes === inHtml.quotes; // HTML 블록 안의 «>» 만 있는 줄은 빈 줄이 아니다
			if (html && bare && html.end.test(rest)) html = null;
			const afterGap = gap && !inHtml;
			gap = (empty && bare) || /^ {0,3}#{1,6}(?:[ \t]|\r?$)/.test(rest);
			if (afterGap && !empty && indent >= deep + 4) {
				gap = true;
				return blank;
			}
			const items = rest.match(/^(?:[ \t]*(?:[-*+]|\d+[.)])(?:[ \t]+|\r?$))*/)?.[0] ?? '';
			if (items) list = deep = width(items, left) + (/[ \t]$/.test(items) ? 0 : 1);
			else if (!empty) list = Math.min(list, indent);
			if (/^ {0,3}\[\^[^\]]+\]:/.test(rest)) deep = 4; // 각주에 딸린 문단은 네 칸 들여쓴다
			else if (!items && afterGap && !empty) deep = Math.min(deep, indent);
			const text = rest.slice(items.length);
			if (!inHtml) {
				const tag = text.replace(/^[ \t]*(?:\[\^[^\]]+\]:[ \t]*)?/, '');
				const raw = tag.match(RAW_HTML)?.[1];
				const end = raw ? (raw === '!--' ? /-->/ : /<\/(?:pre|script|style|textarea)>/i) : BLOCK_HTML.test(tag) && /^[ \t\r]*$/;
				if (end && !end.test(text)) html = { end, quotes };
				const open = text.match(/^[ \t]*(`{3,}|~{3,})([^]*)$/);
				// 네 칸 넘게 들여쓴 ``` 는 펜스가 아니다 — 펜스로 보면 뒤의 글이 모두 가려진다
				if (open && (items || indent <= list + 3) && !(open[1][0] === '`' && open[2].includes('`'))) {
					fence = { mark: open[1], quotes, list };
					return blank;
				}
			}
			return line.replace(/\\[`[\]]|(?<!`)(`+)(?!`)(?:.*?[^`])\1(?!`)/g, (s) => fill.repeat(s.length));
		})
		.join('\n');
}

/** 글 파일 통째로 — 머리(frontmatter)는 마크다운이 아니라 그대로 둔다. @param {string} src @param {string} [fill] */
export function blankPostCode(src, fill) {
	const at = src.match(/^---\r?\n[^]*?\n---\r?\n/)?.[0].length ?? 0;
	return src.slice(0, at) + blankCode(src.slice(at), fill);
}
