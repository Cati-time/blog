/**
 * 마크다운에서 코드 안 글자만 빈칸으로 바꾼다. 길이와 줄 수는 그대로라, 찾은 자리를 원래 글에 그대로 쓸 수 있다.
 * 펜스(``` · ~~~)와 네 칸 들여쓴 코드, 한 줄 안의 인라인 코드를 본다. 규칙은 src/lib/SDD.md D10.
 * @param {string} md
 */
export function blankCode(md) {
	/** @type {{ mark: string, quotes: number, list: number } | null} */
	let fence = null;
	let list = 0; // 목록 안 글이 시작하는 칸
	let deep = 0; // 들여쓴 코드를 셀 때 쓰는 그 칸 — 빈 줄 없이 이어진 줄로는 목록이 끝나지 않는다. 헷갈리면 크게 잡아 덜 가린다
	let gap = true; // 앞이 빈 줄이거나 들여쓴 코드인가 — 문단에 이어진 들여쓰기는 코드가 아니다
	return md
		.split('\n')
		.map((line) => {
			const head = line.match(/^(?: {0,3}>[ \t]?)*/)?.[0] ?? '';
			const quotes = head.split('>').length - 1;
			const rest = line.slice(head.length);
			const indent = (rest.match(/^[ \t]*/)?.[0] ?? '').replace(/\t/g, '    ').length;
			const blank = ' '.repeat(line.length);
			// 인용이나 목록이 끝나면 닫지 않은 코드도 끝난다
			if (fence && (quotes < fence.quotes || (rest.trim() && indent < fence.list))) fence = null;
			if (fence) {
				const end = rest.match(/^[ \t]*(`{3,}|~{3,})\s*$/)?.[1];
				if (end && quotes === fence.quotes && indent <= fence.list + 3 && end.startsWith(fence.mark)) fence = null;
				return blank;
			}
			const items = rest.match(/^(?:[ \t]*(?:[-*+]|\d+[.)])[ \t]+)*/)?.[0] ?? '';
			if (items) list = items.length;
			else if (rest.trim()) list = Math.min(list, indent);
			const afterGap = gap;
			gap = !rest.trim();
			if (items) deep = items.replace(/\t/g, '    ').length;
			else if (/^ {0,3}\[\^[^\]]+\]:/.test(rest)) deep = 4; // 각주에 딸린 문단은 네 칸 들여쓴다
			else if (afterGap && !gap) deep = Math.min(deep, indent);
			const open = rest.slice(items.length).match(/^[ \t]*(`{3,}|~{3,})([^]*)$/);
			// 네 칸 넘게 들여쓴 ``` 는 펜스가 아니다 — 펜스로 보면 뒤의 글이 모두 가려진다
			if (open && (items || indent <= list + 3) && !(open[1][0] === '`' && open[2].includes('`'))) {
				fence = { mark: open[1], quotes, list };
				return blank;
			}
			if (afterGap && !gap && !items && indent >= deep + 4) {
				gap = true;
				return blank;
			}
			return line.replace(/\\[`[\]]|(?<!`)(`+)(?!`)(?:.*?[^`])\1(?!`)/g, (s) => ' '.repeat(s.length));
		})
		.join('\n');
}
