#!/usr/bin/env node
/**
 * 글에 들어가는 그래프(SVG)를 만든다 — node scripts/make-charts.mjs
 * 데이터는 글 본문에 적힌 숫자와 같다. 숫자를 고치면 여기도 같이 고치고 다시 실행한다.
 * 색: 블로그 강조 초록 + 데이터 시각화 기본 팔레트(파랑·주황) — 색약 대비 검사 통과 조합.
 * 상태색(일치·불일치)은 아이콘과 글자를 함께 쓴다.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const C = {
	surface: '#ffffff',
	text: '#111318',
	muted: '#4b5563',
	subtle: '#6b7280',
	grid: '#e5e7eb',
	s1: '#047857', // 블로그 강조 초록
	s2: '#2a78d6',
	s3: '#eb6834',
	good: '#0ca30c',
	critical: '#d03b3b',
};
const FONT = `font-family="Pretendard, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif"`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (w, h, title, desc, body) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<rect width="${w}" height="${h}" fill="${C.surface}"/>
<g ${FONT}>${body}</g>
</svg>`;
const text = (x, y, s, o = {}) =>
	`<text x="${x}" y="${y}" font-size="${o.size ?? 13}" fill="${o.fill ?? C.muted}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}>${esc(s)}</text>`;
/** 위쪽만 4px 둥근 막대 (바닥은 기준선에 붙는다) */
const bar = (x, y, w, h, fill) => {
	const r = Math.min(4, h / 2, w / 2);
	return `<path d="M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z" fill="${fill}"/>`;
};
const out = (path, s) => {
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, s);
	console.log('✔', path);
};

// 글 본문 폭(약 520px)에 거의 1:1 로 들어가도록 폭은 600, 가장 작은 글자는 12.
const W = 600;

// ── 1. 월별 커밋 수 (셋이 남았을 때) ─────────────────────────────
{
	const data = [
		['25.11', 13, ['시작']],
		['12', 92, ['프롬프트', '페르소나']],
		['26.1', 29],
		['2', 127],
		['3', 231, ['하네스']],
		['4', 65],
		['5', 175, ['백엔드', '퇴사']],
		['6', 918, ['규칙 문서', '정비']],
		['7', 1082],
		['8', 941, ['Business', 'Flow']],
		['9', 2083, ['Supervisor', '티켓·CI/CD']],
	];
	const H = 400, L = 48, R = 8, T = 92, B = 44;
	const pw = W - L - R, ph = H - T - B, max = 2100;
	const y = (v) => T + ph - (v / max) * ph;
	const step = pw / data.length, bw = step - 8;
	let b = text(16, 28, '안드로이드 저장소 월별 커밋 수', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '모든 브랜치 · 머지와 AI 세션 커밋 포함', { size: 12, fill: C.subtle });
	for (const g of [0, 500, 1000, 1500, 2000]) {
		b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}" stroke-width="1"/>`;
		b += text(L - 6, y(g) + 4, g.toLocaleString('en-US'), { size: 12, anchor: 'end', fill: C.subtle });
	}
	data.forEach(([m, v, ev], i) => {
		const x = L + i * step + 4, cx = x + bw / 2;
		b += bar(x, y(v), bw, y(0) - y(v), ev ? C.s1 : '#86c9ad');
		b += text(cx, H - B + 18, m, { size: 12, anchor: 'middle', fill: C.subtle });
		if (ev) {
			const top = Math.min(y(v), y(0) - 4) - 8 - ev.length * 14;
			const anchor = i === data.length - 1 ? 'end' : 'middle', ax = i === data.length - 1 ? x + bw : cx;
			b += text(ax, top - 4, v.toLocaleString('en-US'), { size: 13, anchor, fill: C.text, weight: 700 });
			ev.forEach((line, k) => (b += text(ax, top + 12 + k * 14, line, { size: 12, anchor, fill: C.muted })));
		}
	});
	b += text(16, H - 8, '연.월 · 짙은 막대 = 글의 표에 나온 달', { size: 12, fill: C.subtle });
	out(
		'src/content/blog/business-flow-story/commits-by-month.svg',
		svg(W, H, '안드로이드 저장소 월별 커밋 수', '2025년 11월 13개에서 2026년 9월 2,083개까지 월별 커밋 수 막대그래프. 12월 프롬프트·페르소나, 3월 하네스, 5월 백엔드 퇴사, 6월 규칙 문서 정비, 8월 Business Flow, 9월 Supervisor·티켓·CI/CD.', b),
	);
}

// ── 2. rework — 닫히지 않던 검수 (subflow ②) ───────────────────
{
	const H = 300;
	const panel = (x0, title, sub, vals, label) => {
		const L = x0 + 26, pw = 246, T = 84, ph = 150, max = 12, pad = 12;
		const y = (v) => T + ph - (v / max) * ph;
		const xs = vals.map((_, i) => L + pad + (i * (pw - 2 * pad)) / (vals.length - 1));
		let s = text(x0, 28, title, { size: 15, fill: C.text, weight: 700 });
		s += text(x0, 48, sub, { size: 12, fill: C.subtle });
		for (const g of [0, 4, 8, 12]) {
			s += `<line x1="${L}" x2="${L + pw}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
			s += text(L - 6, y(g) + 4, g, { size: 12, anchor: 'end', fill: C.subtle });
		}
		s += `<polyline points="${xs.map((x, i) => `${x},${y(vals[i])}`).join(' ')}" fill="none" stroke="${C.s1}" stroke-width="2" stroke-linejoin="round"/>`;
		vals.forEach((v, i) => {
			s += `<circle cx="${xs[i]}" cy="${y(v)}" r="4.5" fill="${C.s1}" stroke="${C.surface}" stroke-width="2"/>`;
			s += text(xs[i], y(v) - 10, v, { size: 13, anchor: 'middle', fill: C.text, weight: 600 });
			s += text(xs[i], T + ph + 18, `${i + 1}`, { size: 12, anchor: 'middle', fill: C.subtle });
		});
		s += text(L + pw / 2, T + ph + 38, label, { size: 12, anchor: 'middle', fill: C.subtle });
		return s;
	};
	let b = panel(12, '게이트 5회 — 미충족 항목 수', '줄지 않았다 · 닫는 조건이 없었다', [3, 7, 8, 8, 7], '게이트 회차');
	b += panel(312, '4주 뒤 7라운드 — 새 발견 수', '«새 발견 0» 이 한 번도 없었다 → 상한 3', [4, 11, 10, 7, 7, 6, 6], '라운드');
	out(
		'src/content/blog/subflow-2-incident-to-contract/rework-rounds.svg',
		svg(W, H, '닫히지 않던 검수', '왼쪽: 게이트 5회 동안 미충족 항목 수 3, 7, 8, 8, 7. 오른쪽: 4주 뒤 7라운드 동안 새 발견 수 4, 11, 10, 7, 7, 6, 6. 둘 다 0으로 내려가지 않았다.', b),
	);
}

// ── 3. verify/screen 이 세는 것 — N · M · K (예시) ─────────────
{
	const H = 250, N = 10, M = 8;
	let b = text(16, 28, 'verify/screen 이 세는 것', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '배정 N 중 일치 M · 불일치 K — 예시 숫자(N = 10), 실제는 작업마다 다르다', { size: 12, fill: C.subtle });
	const size = 44, gap = 12, x0 = 16, y0 = 72;
	for (let i = 0; i < N; i++) {
		const x = x0 + i * (size + gap), ok = i < M;
		b += `<rect x="${x}" y="${y0}" width="${size}" height="${size}" rx="6" fill="${ok ? '#e7f6e7' : '#fbeaea'}" stroke="${ok ? C.good : C.critical}" stroke-width="2"/>`;
		b += text(x + size / 2, y0 + 30, ok ? '✓' : '✗', { size: 20, anchor: 'middle', fill: ok ? '#0a7a0a' : C.critical, weight: 700 });
		b += text(x + size / 2, y0 + size + 17, `${i + 1}`, { size: 12, anchor: 'middle', fill: C.subtle });
	}
	const brace = (xa, xb, yy, label, color) =>
		`<path d="M${xa},${yy} v8 H${xb} v-8" fill="none" stroke="${color}" stroke-width="1.5"/>` + text((xa + xb) / 2, yy + 27, label, { size: 14, anchor: 'middle', fill: C.text, weight: 600 });
	b += brace(x0, x0 + M * (size + gap) - gap, y0 + size + 28, `✓ 일치 M = ${M}`, C.good);
	b += brace(x0 + M * (size + gap), x0 + N * (size + gap) - gap, y0 + size + 28, `✗ 불일치 K = ${N - M}`, C.critical);
	b += text(16, H - 28, '배정된 화면 N 개를 전부 찍어 기획과 그림으로 대조한다.', { size: 12, fill: C.muted });
	b += text(16, H - 10, '안 본 화면을 «같다» 로 적지 않는다.', { size: 12, fill: C.muted });
	out(
		'src/content/blog/subflow-2-incident-to-contract/verify-screen-nmk.svg',
		svg(W, H, 'verify/screen 이 세는 것', '예시: 테스트 계획에서 화면 축으로 배정된 화면 10개(N)를 모두 촬영해 기획과 대조하면 일치 8개(M), 불일치 2개(K).', b),
	);
}

// ── 4. subflow 개수와 뒤처진 표 (subflow ③) ────────────────────
{
	const cols = ['8월 초', '중순①', '②', '③', '④', '⑤', '8월 말', '9월 초', '9월 중순', '10월 초']; // 글의 표와 같은 이름
	const decl = [10, 12, 16, 17, 18, 20, 20, 21, 24, 25];
	const contract = [10, 10, 16, 17, 18, 18, 20, 21, 24, 25];
	const keyword = [10, 12, 16, 16, 16, 18, 20, 21, 24, 25];
	// 글의 표에서 굵게 표시한 칸 = 뒤처진 표 (네 번)
	const lag = [[1, contract, C.s2, '계약 표'], [3, keyword, C.s3, '키워드 표'], [4, keyword, C.s3, '키워드 표'], [5, contract, C.s2, '계약 표']];
	const H = 400, L = 40, R = 30, T = 96, B = 44;
	const pw = W - L - R, ph = H - T - B, min = 8, max = 26;
	const x = (i) => L + (i * pw) / (cols.length - 1);
	const y = (v) => T + ph - ((v - min) / (max - min)) * ph;
	const stepLine = (vals, color, w, dash = '') => {
		let d = `M${x(0)},${y(vals[0])}`;
		for (let i = 1; i < vals.length; i++) d += ` H${x(i)} V${y(vals[i])}`;
		return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`;
	};
	let b = text(16, 28, 'subflow 개수 — 선언 · 계약 표 · 키워드 표', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '커밋마다 센 값 · ○ = 선언보다 뒤처진 표 (네 번)', { size: 12, fill: C.subtle });
	// 범례 (제목 아래 한 줄)
	let lx = 16;
	[[C.s1, '선언', ''], [C.s2, '계약 표', '2 3'], [C.s3, '키워드 표', '6 4']].forEach(([color, name, dash]) => {
		b += `<line x1="${lx}" x2="${lx + 24}" y1="68" y2="68" stroke="${color}" stroke-width="2.5"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
		b += text(lx + 30, 72, name, { size: 12, fill: C.text });
		lx += 30 + name.length * 13 + 24;
	});
	for (const g of [10, 15, 20, 25]) {
		b += `<line x1="${L}" x2="${L + pw}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
		b += text(L - 6, y(g) + 4, g, { size: 12, anchor: 'end', fill: C.subtle });
	}
	cols.forEach((c, i) => (b += text(x(i), H - B + 18, c, { size: 12, anchor: 'middle', fill: C.subtle })));
	b += stepLine(keyword, C.s3, 2, '6 4');
	b += stepLine(contract, C.s2, 2, '2 3');
	b += stepLine(decl, C.s1, 2.5);
	decl.forEach((v, i) => (b += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${C.s1}" stroke="${C.surface}" stroke-width="2"/>`));
	lag.forEach(([i, vals, color, name]) => {
		const v = vals[i];
		b += `<circle cx="${x(i)}" cy="${y(v)}" r="5.5" fill="${C.surface}" stroke="${color}" stroke-width="2.5"/>`;
	});
	// 라벨: ③·④ 는 같은 값이라 가운데 한 번만
	b += text(x(1), y(10) + 22, '계약 표 10', { size: 12, anchor: 'middle', fill: C.text });
	b += text((x(3) + x(4)) / 2, y(16) + 22, '키워드 표 16 (두 번)', { size: 12, anchor: 'middle', fill: C.text });
	b += text(x(5) + 10, y(18) + 20, '계약 표 18', { size: 12, fill: C.text });
	b += text(x(9), y(25) - 12, '25', { size: 13, fill: C.text, weight: 700, anchor: 'middle' });
	b += text(x(0), y(10) - 12, '10', { size: 13, fill: C.text, weight: 700, anchor: 'middle' });
	out(
		'src/content/blog/subflow-3-grow-and-assemble/subflow-count.svg',
		svg(W, H, 'subflow 개수 — 선언 · 계약 표 · 키워드 표', '8월 초 10개에서 10월 초 25개까지. 계약 표는 8월 중순 ①(10)과 ⑤(18)에, 키워드 표는 ③·④(16)에 선언보다 뒤처졌고 8월 말에 모두 맞춰졌다.', b),
	);
}

// ── 5. 화면(ViewModel)이 기대는 것 — 전/후 (안드로이드 아키텍처 ③) ─────
// 휴대폰 앱 @HiltViewModel 의 생성자 주입 타입을 꼬리 이름으로 센 값(태블릿 앱·별도 앱·템플릿 제외).
// 처음 = 첫 module 을 떼기 직전(ViewModel 57~58) · 지금 = 2026-10-13 판(ViewModel 55). 본문의 «처음» 과 같은 판.
// 블로그 세션과 안드로이드 세션이 따로 센 값이 3 이내로 갈리는 칸은 라벨에 «약» 을 붙인다(UseCase 179/180/177 · StateReader 103/106 · ActionDispatcher 92/95).
{
	const rows = [
		['UseCase', 180, 9, '약 180'],
		['Repository', 28, 10],
		['BT 상태 홀더', 19, 0],
		['StateReader', 0, 105, null, '약 105'],
		['ActionDispatcher', 0, 95, null, '약 95'],
		['SideEffectReader', 0, 41],
		['Selector', 0, 5],
	];
	const H = 430, L = 128, R = 44, T = 92, rowH = 44, bh = 14, max = 200;
	const x = (v) => L + (v / max) * (W - L - R);
	let b = text(16, 28, '화면이 의존하는 것 — module 분리 전과 지금', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '휴대폰 앱 ViewModel 50여 개의 생성자 주입 타입 수 · «약» = 두 세션이 센 값이 ±3 안', { size: 12, fill: C.subtle });
	// 범례
	[[C.s2, '처음 (첫 module 을 떼기 직전)'], [C.s1, '지금']].forEach(([color, name], i) => {
		const lx = 16 + i * 230;
		b += `<rect x="${lx}" y="61" width="12" height="12" rx="3" fill="${color}"/>`;
		b += text(lx + 18, 72, name, { size: 12, fill: C.text });
	});
	for (const g of [0, 50, 100, 150, 200]) {
		b += `<line x1="${x(g)}" x2="${x(g)}" y1="${T - 6}" y2="${T + rows.length * rowH - 8}" stroke="${C.grid}"/>`;
		b += text(x(g), T + rows.length * rowH + 8, g, { size: 12, anchor: 'middle', fill: C.subtle });
	}
	// 위 셋 = 직접 부르기 / 아래 넷 = 알리기·구독하기 — 구분선
	const sepY = T + 3 * rowH - 10;
	b += `<line x1="16" x2="${W - 16}" y1="${sepY}" y2="${sepY}" stroke="${C.grid}" stroke-dasharray="4 4"/>`;
	b += text(W - 16, T - 10, '직접 부르기', { size: 12, anchor: 'end', fill: C.muted });
	b += text(W - 16, sepY + 16, '알리기 · 구독하기', { size: 12, anchor: 'end', fill: C.muted });
	rows.forEach(([name, before, after, beforeLabel, afterLabel], i) => {
		const y0 = T + i * rowH;
		b += text(L - 10, y0 + bh + 4, name, { size: 12, anchor: 'end', fill: C.text });
		[[before, C.s2, 0, beforeLabel], [after, C.s1, bh + 2, afterLabel]].forEach(([v, color, dy, label]) => {
			const w = Math.max(x(v) - L, v > 0 ? 2 : 0);
			if (w > 0) b += `<rect x="${L}" y="${y0 + dy}" width="${w}" height="${bh}" rx="3" fill="${color}"/>`;
			b += text(L + w + 6, y0 + dy + 11, label ?? v, { size: 11, fill: C.text });
		});
	});
	out(
		'src/content/blog/android-architecture-3-how-we-moved/vm-dependencies.svg',
		svg(W, H, '화면이 의존하는 것 — module 분리 전과 지금', '휴대폰 앱 ViewModel 50여 개의 생성자 주입 타입 수. 처음(첫 module 을 떼기 직전): UseCase 약 180, Repository 28, BT 상태 홀더 19, StateReader · ActionDispatcher · SideEffectReader · Selector 0. 지금: UseCase 9, Repository 10, BT 상태 홀더 0, StateReader 약 105, ActionDispatcher 약 95, SideEffectReader 41, Selector 5.', b),
	);
}

// ── 6. 지금 있는 module 24개가 생긴 때 (안드로이드 아키텍처 ③) ─────────
// 지금 남은 24개의 빌드 파일이 처음 추가된 커밋 날짜로 센 누적값(중간에 만들었다 지운 2개는 뺌). 첫 module 을 분리한 달이 1달째.
{
	const months = ['1달째', '2달째', '3달째', '4달째', '5달째', '6달째', '7달째', '8달째', '9달째', '지금'];
	const vals = [8, 13, 14, 14, 16, 21, 21, 23, 24, 24];
	const notes = { 0: '로그인·사용자·아이·기기 …', 1: '홈·미디어·플레이어·미션', 4: 'BT', 5: '테마·딥링크 …' };
	const H = 360, L = 40, R = 24, T = 76, B = 44;
	const pw = W - L - R, ph = H - T - B, max = 26;
	const step = pw / months.length;
	const y = (v) => T + ph - (v / max) * ph;
	let b = text(16, 28, '지금 있는 module 24개가 생긴 때', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '누적 · 첫 module 을 분리한 달이 1달째 · 중간에 만들었다 지운 2개는 뺌', { size: 12, fill: C.subtle });
	for (const g of [0, 8, 16, 24]) {
		b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
		b += text(L - 6, y(g) + 4, g, { size: 12, anchor: 'end', fill: C.subtle });
	}
	vals.forEach((v, i) => {
		const bx = L + i * step + 6, bw = step - 12;
		b += bar(bx, y(v), bw, y(0) - y(v), notes[i] !== undefined ? C.s1 : '#86c9ad');
		b += text(bx + bw / 2, y(v) - 8, v, { size: 13, anchor: 'middle', fill: C.text, weight: 600 });
		b += text(bx + bw / 2, H - B + 18, months[i], { size: 12, anchor: 'middle', fill: C.subtle });
	});
	b += text(16, H - 8, '짙은 막대: 1달째 로그인·사용자·아이·기기 · 2달째 홈·미디어·플레이어·미션 · 5달째 BT · 6달째 테마 등', { size: 11, fill: C.subtle });
	out(
		'src/content/blog/android-architecture-3-how-we-moved/modules-born.svg',
		svg(W, H, '지금 있는 module 24개가 생긴 때', '누적 module 수(첫 module 을 분리한 달이 1달째): 1달째 8, 2달째 13, 3달째 14, 4달째 14, 5달째 16, 6달째 21, 7달째 21, 8달째 23, 9달째 24, 지금 24.', b),
	);
}

// ── 7. 지금 화면이 의존하는 것 (안드로이드 아키텍처 ①) ──────────────────────
// 5번과 같은 측정의 «지금» 쪽만. 위 넷 = 구독·알리기, 아래 둘 = 이전 구조의 흔적.
{
	const rows = [
		['StateReader', 105, '약 105'],
		['ActionDispatcher', 95, '약 95'],
		['SideEffectReader', 41],
		['Selector', 5],
		['Repository', 10],
		['UseCase', 9],
	];
	const H = 340, L = 128, R = 60, T = 84, rowH = 36, bh = 18, max = 120;
	const x = (v) => L + (v / max) * (W - L - R);
	let b = text(16, 28, '지금 화면이 의존하는 것', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '휴대폰 앱 ViewModel 55개의 생성자 주입 타입 수 · «약» = 세는 방법에 따라 ±3', { size: 12, fill: C.subtle });
	const sepY = T + 4 * rowH - 9;
	for (const g of [0, 40, 80, 120]) {
		b += `<line x1="${x(g)}" x2="${x(g)}" y1="${T - 8}" y2="${T + rows.length * rowH - 8}" stroke="${C.grid}"/>`;
		b += text(x(g), T + rows.length * rowH + 10, g, { size: 12, anchor: 'middle', fill: C.subtle });
	}
	b += `<line x1="16" x2="${W - 16}" y1="${sepY}" y2="${sepY}" stroke="${C.grid}" stroke-dasharray="4 4"/>`;
	b += text(W - 16, T - 14, '구독하기 · 알리기', { size: 12, anchor: 'end', fill: C.muted });
	b += text(W - 16, sepY + 16, '직접 부르기 — 이전 구조의 흔적', { size: 12, anchor: 'end', fill: C.muted });
	rows.forEach(([name, v, label], i) => {
		const y0 = T + i * rowH;
		const legacy = i >= 4;
		b += text(L - 10, y0 + bh - 4, name, { size: 12, anchor: 'end', fill: C.text });
		const w = Math.max(x(v) - L, 2);
		b += `<rect x="${L}" y="${y0}" width="${w}" height="${bh}" rx="4" fill="${legacy ? '#86c9ad' : C.s1}"/>`;
		b += text(L + w + 6, y0 + bh - 5, label ?? v, { size: 12, fill: C.text });
	});
	out(
		'src/content/blog/android-architecture-1-one-truth/vm-dependencies-now.svg',
		svg(W, H, '지금 화면이 의존하는 것', '휴대폰 앱 ViewModel 55개의 생성자 주입 타입 수. StateReader 약 105, ActionDispatcher 약 95, SideEffectReader 41, Selector 5, Repository 10, UseCase 9.', b),
	);
}

// ── 8. 새 module 하나 — 설계와 코딩 (안드로이드 아키텍처 ②) ───────────────
// «다음 연결 안내를 언제 다시 띄우나» module. 설계 = BT UI 기능의 설계 문서 커밋(조사·계획·시나리오),
// 코딩 = module 경로를 건드린 커밋 7(기능 4 + 실행 검수 반려 처분 2 + 옆 module 이름 변경을 따라간 1). 날짜는 2026년 8월.
{
	const days = ['8/3', '8/4', '8/5', '8/6', '8/7'];
	const design = [3, 7, 30, 16, 0];
	const code = [0, 0, 0, 2, 5];
	const H = 340, L = 44, R = 20, T = 84, B = 44, max = 32;
	const pw = W - L - R, ph = H - T - B, step = pw / days.length, bw = step - 26;
	const y = (v) => T + ph - (v / max) * ph;
	let b = text(16, 28, '새 module 하나 — 설계 약 10시간, 코딩 약 2시간 반', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '하루 커밋 수 · 작업 시간은 커밋 시각으로 추정(1시간 넘게 비면 쉰 것으로)', { size: 12, fill: C.subtle });
	[[C.s2, '설계 문서'], [C.s1, '코드']].forEach(([color, name], i) => {
		const lx = 16 + i * 110;
		b += `<rect x="${lx}" y="58" width="12" height="12" rx="3" fill="${color}"/>`;
		b += text(lx + 18, 69, name, { size: 12, fill: C.text });
	});
	for (const g of [0, 10, 20, 30]) {
		b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
		b += text(L - 6, y(g) + 4, g, { size: 12, anchor: 'end', fill: C.subtle });
	}
	days.forEach((d, i) => {
		const x = L + i * step + 13;
		let top = y(0);
		[[design[i], C.s2], [code[i], C.s1]].forEach(([v, color]) => {
			if (!v) return;
			const h = y(0) - y(v);
			b += bar(x, top - h, bw, h - (top < y(0) ? 2 : 0), color);
			top -= h;
		});
		const total = design[i] + code[i];
		const label = design[i] && code[i] ? `${design[i]} + ${code[i]}` : `${total}`;
		b += text(x + bw / 2, top - 8, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 });
		b += text(x + bw / 2, H - B + 18, d, { size: 12, anchor: 'middle', fill: C.subtle });
	});
	out(
		'src/content/blog/android-architecture-2-build-and-fix/design-vs-code.svg',
		svg(W, H, '새 module 하나 — 설계 약 10시간, 코딩 약 2시간 반', '2026년 8월 하루 커밋 수. 설계 문서 8/3 3개, 8/4 7개, 8/5 30개, 8/6 16개. 코드 8/6 2개, 8/7 5개. 커밋 시각으로 추정한 실제 작업 시간은 설계 약 10시간, 코딩 약 2시간 반.', b),
	);
}

// ── 9. 테스트 — module 분리 전과 지금 (안드로이드 아키텍처 ②) ───────────────
// @Test 줄 수 · 태블릿 앱·별도 앱·템플릿 제외 · 단위 = src/test, 기기 = src/androidTest.
{
	const rows = [
		['단위 테스트 전체', 281, 4463],
		['그중 module', 0, 1772],
		['ViewModel 테스트', 21, 423],
		['기기 테스트', 31, 33],
	];
	const H = 330, L = 128, R = 64, T = 92, rowH = 52, bh = 16, max = 5000;
	const x = (v) => L + (v / max) * (W - L - R);
	let b = text(16, 28, '테스트 — module 분리 전과 지금', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '@Test 수 · 늘어난 것은 화면 없이 도는 단위 테스트, 기기 테스트는 그대로', { size: 12, fill: C.subtle });
	[[C.s2, '2026년 1월 (분리 직전)'], [C.s1, '2026년 10월 (지금)']].forEach(([color, name], i) => {
		const lx = 16 + i * 190;
		b += `<rect x="${lx}" y="61" width="12" height="12" rx="3" fill="${color}"/>`;
		b += text(lx + 18, 72, name, { size: 12, fill: C.text });
	});
	for (const g of [0, 1000, 2000, 3000, 4000, 5000]) {
		b += `<line x1="${x(g)}" x2="${x(g)}" y1="${T - 6}" y2="${T + rows.length * rowH - 10}" stroke="${C.grid}"/>`;
		b += text(x(g), T + rows.length * rowH + 6, g.toLocaleString('en-US'), { size: 12, anchor: 'middle', fill: C.subtle });
	}
	rows.forEach(([name, before, after], i) => {
		const y0 = T + i * rowH;
		b += text(L - 10, y0 + bh + 4, name, { size: 12, anchor: 'end', fill: C.text });
		[[before, C.s2, 0], [after, C.s1, bh + 2]].forEach(([v, color, dy]) => {
			const w = Math.max(x(v) - L, v > 0 ? 2 : 0);
			if (w > 0) b += `<rect x="${L}" y="${y0 + dy}" width="${w}" height="${bh}" rx="3" fill="${color}"/>`;
			b += text(L + w + 6, y0 + dy + 12, v.toLocaleString('en-US'), { size: 11, fill: C.text });
		});
	});
	out(
		'src/content/blog/android-architecture-2-build-and-fix/tests-before-after.svg',
		svg(W, H, '테스트 — module 분리 전과 지금', '@Test 수. 단위 테스트 전체 281에서 4,463, 그중 module 0에서 1,772, ViewModel 테스트 21에서 423, 기기 테스트 31에서 33.', b),
	);
}

// ── 10. 우리 안드로이드 구조 (안드로이드 아키텍처 ①) ────────────────────────
// 층(app → feature → module → data·bridge) + 화면과 module 사이의 세 통로 + module 안의 흐름
// (Middleware = 요청이 오면 바깥 일 · Runtime Observer = 바깥 변화를 듣고 Action 으로) + 가로지르는 core.
{
	const H = 636;
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const tint = { app: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', core: '#fafafa' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const path = (d, color, id, dash = '') =>
		`<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const chip = (x, y, w, label, stroke) =>
		box(x, y, w, 32, C.surface, stroke, { rx: 7, sw: 1.2 }) + text(x + w / 2, y + 21, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 });
	const chip2 = (x, y, w, h, label, sub, stroke, dash = '') =>
		box(x, y, w, h, C.surface, stroke, { rx: 7, sw: 1.2, dash }) +
		text(x + w / 2, y + 19, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 }) +
		text(x + w / 2, y + 35, sub, { size: 11, anchor: 'middle', fill: C.muted });

	let b = `<defs>${marker('a-blue', BLUE)}${marker('a-green', GREEN)}${marker('a-gray', GRAY)}${marker('a-orange', ORANGE)}</defs>`;
	b += text(16, 30, '우리 안드로이드 구조', { size: 18, fill: C.text, weight: 700 });
	b += text(16, 50, '의존은 위에서 아래로 한 방향 · 층을 건너뛰지 않는다', { size: 12, fill: C.subtle });

	// app
	b += box(16, 70, 432, 46, tint.app, GRAY);
	b += text(32, 99, 'app', { size: 14, fill: C.text, weight: 700 });
	b += text(78, 99, '앱 진입 · 조립 · 화면 이동', { size: 12, fill: C.muted });
	b += arrow(232, 116, 232, 134, GRAY, 'a-gray');

	// feature
	b += box(16, 136, 432, 88, tint.feature, BLUE);
	b += text(32, 159, 'feature', { size: 14, fill: C.text, weight: 700 });
	b += text(98, 159, '화면', { size: 12, fill: C.muted });
	b += chip(32, 172, 150, 'View · 그리기', BLUE);
	b += chip(282, 172, 150, 'ViewModel · 화면 상태', BLUE);
	b += arrow(184, 183, 278, 183, BLUE, 'a-blue');
	b += arrow(280, 197, 186, 197, BLUE, 'a-blue');
	b += text(232, 178, 'onEvent', { size: 11, anchor: 'middle', fill: C.muted });
	b += text(232, 214, 'uiState', { size: 11, anchor: 'middle', fill: C.muted });

	// 화면 ↔ module 세 통로
	const lane = (x, dir, color, id, dash, title, l1, l2) => {
		let s = dir === 'down' ? arrow(x, 228, x, 300, color, id, dash) : arrow(x, 300, x, 228, color, id, dash);
		s += text(x + 10, 252, title, { size: 12, fill: C.text, weight: 700 });
		s += text(x + 10, 268, l1, { size: 11, fill: C.muted });
		if (l2) s += text(x + 10, 283, l2, { size: 11, fill: C.muted });
		return s;
	};
	b += lane(40, 'down', BLUE, 'a-blue', '', '알리기', 'dispatch(Action)', '반환값 없음');
	b += lane(184, 'up', GREEN, 'a-green', '', '구독하기', 'StateReader', 'Selector · 파생된 답');
	b += lane(328, 'up', GREEN, 'a-green', '5 4', '받기', 'SideEffectReader', '한 번만 일어나는 사건');

	// module
	b += box(16, 304, 432, 184, tint.module, GREEN, { sw: 2 });
	b += text(32, 328, 'module', { size: 14, fill: C.text, weight: 700 });
	b += text(96, 328, '도메인 상태를 관리', { size: 12, fill: C.muted });
	b += box(350, 313, 84, 22, GREEN, GREEN, { rx: 11, sw: 1 }) + text(392, 328, 'SSOT', { size: 11, anchor: 'middle', fill: '#ffffff', weight: 700 });
	b += chip2(32, 342, 100, 44, 'Action', '일어난 일', GREEN);
	b += chip2(176, 342, 122, 44, 'Reducer', '상태는 여기서만 바뀐다', GREEN);
	b += chip2(340, 342, 92, 44, 'State', 'Store 가 든다', GREEN);
	b += arrow(134, 364, 172, 364, GREEN, 'a-green');
	b += arrow(300, 364, 336, 364, GREEN, 'a-green');
	// 아래 줄: 요청이 오면 움직이는 Middleware / 바깥 변화를 듣는 Runtime Observer
	b += chip2(32, 418, 118, 44, 'Middleware', '요청 · 변화를 받는다', GREEN);
	b += chip2(282, 418, 150, 44, 'Runtime Observer', '신호를 Flow 로 바꾼다', GREEN, '4 3');
	b += arrow(62, 388, 62, 414, GREEN, 'a-green');
	b += arrow(104, 416, 104, 390, GREEN, 'a-green');
	b += text(112, 405, '결과는 Action 으로', { size: 11, fill: C.muted });
	b += arrow(280, 442, 154, 442, GREEN, 'a-green', '4 3');
	b += text(217, 435, '변화를 넘긴다', { size: 11, anchor: 'middle', fill: C.muted });
	b += text(390, 480, '플랫폼 신호를 받는 module 에만', { size: 11, anchor: 'end', fill: C.muted });

	// data · bridge
	b += arrow(80, 464, 80, 526, ORANGE, 'a-orange');
	b += text(88, 508, '부른다', { size: 11, fill: C.muted });
	b += arrow(262, 490, 262, 526, ORANGE, 'a-orange');
	b += text(270, 512, '부른다', { size: 11, fill: C.muted });
	b += arrow(400, 526, 400, 466, ORANGE, 'a-orange', '5 4');
	b += text(392, 512, '신호', { size: 11, anchor: 'end', fill: C.muted });
	b += box(16, 530, 208, 62, tint.io, ORANGE);
	b += text(32, 554, 'data', { size: 14, fill: C.text, weight: 700 });
	b += text(76, 554, '서버 · DB', { size: 12, fill: C.muted });
	b += text(32, 575, '요청 → 응답, 상태는 없다', { size: 11, fill: C.muted });
	b += box(240, 530, 208, 62, tint.io, ORANGE);
	b += text(256, 554, 'bridge', { size: 14, fill: C.text, weight: 700 });
	b += text(312, 554, '안드로이드 프레임워크', { size: 12, fill: C.muted });
	b += text(256, 575, '오디오 · BT · 생명주기 신호', { size: 11, fill: C.muted });

	// core (가로지른다)
	b += box(464, 136, 120, 456, tint.core, GRAY, { dash: '6 4' });
	b += text(482, 160, 'core', { size: 14, fill: C.text, weight: 700 });
	b += text(482, 178, '층 순서 밖에서', { size: 11, fill: C.muted });
	b += text(482, 193, '가로지른다', { size: 11, fill: C.muted });
	b += chip(482, 210, 92, '디자인 시스템', GRAY);
	b += text(482, 258, '화면이 바로 쓴다', { size: 11, fill: C.muted });
	b += chip(482, 272, 92, '로거', GRAY);
	b += chip(482, 314, 92, '유틸', GRAY);
	b += text(482, 372, '도메인 상태가', { size: 11, fill: C.muted });
	b += text(482, 387, '없는 것만 둔다', { size: 11, fill: C.muted });
	b += `<line x1="482" x2="574" y1="508" y2="508" stroke="${GRAY}" stroke-dasharray="3 3"/>`;
	b += text(482, 531, '데이터를 다루면', { size: 11, fill: C.muted });
	b += text(482, 546, 'core 여도 data 와', { size: 11, fill: C.muted });
	b += text(482, 561, '같다 — 화면은', { size: 11, fill: C.muted });
	b += text(482, 576, 'module 을 거친다', { size: 11, fill: C.muted });
	// 머리가 띠 테두리(464)와 칸(482) 사이에 통째로 들어간다
	b += `<path d="M448,206 H456 V226 H479" fill="none" stroke="${GRAY}" stroke-width="1.6" marker-end="url(#a-gray)"/>`;

	// 금지: 건너뛰기
	b += `<circle cx="25" cy="617" r="8" fill="#fbeaea" stroke="${C.critical}" stroke-width="1.5"/>`;
	b += text(25, 621, '✕', { size: 11, anchor: 'middle', fill: C.critical, weight: 700 });
	b += text(40, 621, 'feature 는 data · bridge 를 직접 부르지 않는다 — 읽기만 해도 module 을 거친다', { size: 12, fill: C.text });

	out(
		'src/content/blog/android-architecture-1-one-truth/architecture.svg',
		svg(W, H, '우리 안드로이드 구조', 'app 아래 feature(View·ViewModel), 그 아래 module(SSOT 를 관리 — Action 은 Middleware 를 거쳐 결과 Action 이 되어 Reducer 로 가고 State 가 바뀐다. 일부 module 에는 bridge 신호를 Flow 로 바꿔 Middleware 에 넘기는 Runtime Observer 가 있다), 맨 아래 data(서버·DB)와 bridge(안드로이드 프레임워크). feature 와 module 은 알리기(dispatch), 구독하기(StateReader·Selector), 받기(SideEffectReader) 세 통로로만 대화한다. bridge 의 신호는 Runtime Observer 가 받는다. core(디자인 시스템·로거·유틸)는 층 순서 밖에서 가로지르며 화면이 디자인 시스템을 바로 쓴다. feature 는 data·bridge 를 직접 부르지 않는다.', b),
	);
}

// ── 11. 앱 정보 화면이 거친 경로 (안드로이드 아키텍처 ③) ───────────────────────
// 설정 화면 전체를 옮긴 Business Flow 안에서 «앱 정보» 몫. 단계마다 독립 검수 — 최대 세 라운드.
{
	const H = 360;
	const steps = [
		['조사', '검수 세 라운드', '지적 약 24 → 10 → 7'],
		['아키텍처', '한 번 반려', '이력을 다시 씀'],
		['BDD', '반려 1 · 세 라운드', '시나리오 177'],
		['SDD', '세 라운드', '어긋난 사본을 하나로'],
		['계획', '세 라운드 · 반려 13', '슬라이스 22'],
		['완료 기준', '세 번 반려', '고친 뒤 통과'],
		['실행', '독립 검수 · 반려', '명세 → Store → 화면'],
		['검증', '아직 열려 있음', '설정 화면 전체'],
	];
	const w = 130, h = 78, gap = 16, x0 = 16;
	const marker = `<marker id="t-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.s1}"/></marker>`;
	let b = `<defs>${marker}</defs>`;
	b += text(16, 28, '앱 정보 화면이 거친 경로', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '조사 ~ 완료 기준은 설정 화면 전체 기준 · 실행이 앱 정보 몫 · 단계마다 독립 검수, 최대 세 라운드', { size: 12, fill: C.subtle });
	const pos = (i) => (i < 4 ? [x0 + i * (w + gap), 76] : [x0 + (7 - i) * (w + gap), 226]);
	steps.forEach(([name, date, out], i) => {
		const [x, y] = pos(i);
		const exec = i === 6;
		b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${exec ? '#e8f5ef' : C.surface}" stroke="${C.s1}" stroke-width="${exec ? 2 : 1.3}"/>`;
		b += text(x + 12, y + 24, `${i + 1}. ${name}`, { size: 13, fill: C.text, weight: 700 });
		b += text(x + 12, y + 42, date, { size: 11, fill: C.subtle });
		b += text(x + 12, y + 62, out, { size: 11.5, fill: C.text });
	});
	for (let i = 0; i < 3; i++) {
		const [x, y] = pos(i);
		b += `<line x1="${x + w + 2}" y1="${y + h / 2}" x2="${x + w + gap - 2}" y2="${y + h / 2}" stroke="${C.s1}" stroke-width="1.8" marker-end="url(#t-ah)"/>`;
	}
	const [sx, sy] = pos(3);
	b += `<path d="M${sx + w / 2},${sy + h + 2} V${226 - 4}" fill="none" stroke="${C.s1}" stroke-width="1.8" marker-end="url(#t-ah)"/>`;
	for (let i = 4; i < 7; i++) {
		const [x, y] = pos(i);
		b += `<line x1="${x - 2}" y1="${y + h / 2}" x2="${x - gap + 2}" y2="${y + h / 2}" stroke="${C.s1}" stroke-width="1.8" marker-end="url(#t-ah)"/>`;
	}
	b += text(16, 328, '앱 정보 화면 쪽 작업은 커밋 시각으로 약 4시간 반(실행 단계만 약 3시간)', { size: 12, fill: C.muted });
	b += text(16, 346, '설정 화면 전체는 약 86시간 — AI 작업이 겹친 커밋 기준이라 사람의 시간이 아니다', { size: 12, fill: C.muted });
	out(
		'src/content/blog/android-architecture-3-how-we-moved/app-info-flow.svg',
		svg(W, H, '앱 정보 화면이 거친 경로', '조사부터 완료 기준까지는 설정 화면 전체 기준이고 실행이 앱 정보 몫. 조사(검수 세 라운드, 설정 전체 지적 약 24 → 10 → 7) → 아키텍처(한 번 반려, 이력을 다시 씀) → BDD(반려 1, 세 라운드, 시나리오 177) → SDD(세 라운드, 어긋난 사본을 하나로) → 계획(세 라운드, 반려 13, 슬라이스 22) → 완료 기준(세 번 반려 뒤 통과) → 실행(독립 검수, 명세 → Store → 화면) → 검증(설정 화면 전체 기준으로 아직 열려 있음). 앱 정보 화면 쪽 작업은 커밋 시각으로 약 4시간 반(실행 단계만 약 3시간), 설정 화면 전체는 약 86시간(AI 작업이 겹친 커밋 기준).', b),
	);
}

// ── 12. 지금 있는 검사 74종이 생긴 때 (안드로이드 아키텍처 ③) ──────────
// 하드 가드 파일이 지금 자리(규칙 폴더의 검사 자리)에 처음 추가된 때로 센 누적값. 처음 = 되살린 26종, 한 달 뒤 = 47, 지금 = 74(그사이 하나는 지움).
{
	const months = ['처음', '한 달 뒤', '지금'];
	const vals = [26, 47, 74];
	const H = 320, L = 44, R = 24, T = 78, B = 44, max = 80;
	const pw = W - L - R, ph = H - T - B, step = pw / months.length, bw = step - 70;
	const y = (v) => T + ph - (v / max) * ph;
	let b = text(16, 28, '지금 있는 검사 74종이 생긴 때', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '하드 가드 · 누적 · 처음 26종은 그 전 두 달 사이에 만들었다가 문서 정리 때 지워진 것을 되살린 것', { size: 12, fill: C.subtle });
	for (const g of [0, 20, 40, 60, 80]) {
		b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
		b += text(L - 6, y(g) + 4, g, { size: 12, anchor: 'end', fill: C.subtle });
	}
	vals.forEach((v, i) => {
		const x = L + i * step + 35;
		b += bar(x, y(v), bw, y(0) - y(v), i === 0 ? '#86c9ad' : C.s1);
		b += text(x + bw / 2, y(v) - 8, `${v}`, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		const note = i === 0 ? '되살린 26종' : `새로 +${v - vals[i - 1]}`;
		b += text(x + bw / 2, y(v) + 20, note, { size: 11, anchor: 'middle', fill: i === 0 ? C.text : '#ffffff', weight: 600 });
		b += text(x + bw / 2, H - B + 18, months[i], { size: 12, anchor: 'middle', fill: C.subtle });
	});
	out(
		'src/content/blog/android-architecture-3-how-we-moved/guards-growth.svg',
		svg(W, H, '지금 있는 검사 74종이 생긴 때', '하드 가드 누적: 처음 26종(되살린 것), 한 달 뒤 47종(새로 21), 지금 74종(새로 27, 그사이 하나는 지움).', b),
	);
}

// ── 13. 분석 이벤트와 로그가 나오는 자리 (안드로이드 아키텍처 ②) ─────────────
// 10번 구조 그림을 그대로 쓰고, 오른쪽 core 띠 자리에 «관찰 · 기록» 띠를 그린다(로거는 core, GA 싱크는 firebase module).
// 관찰은 흐름을 바꾸지 않으므로 점선 · 한 방향.
// 층(app → feature → module → data·bridge) + 화면과 module 사이의 세 통로 + module 안의 흐름
// (Middleware = 요청이 오면 바깥 일 · Runtime Observer = 바깥 변화를 듣고 Action 으로) + 가로지르는 core.
{
	const H = 636;
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const tint = { app: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', core: '#fafafa' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const path = (d, color, id, dash = '') =>
		`<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const chip = (x, y, w, label, stroke) =>
		box(x, y, w, 32, C.surface, stroke, { rx: 7, sw: 1.2 }) + text(x + w / 2, y + 21, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 });
	const chip2 = (x, y, w, h, label, sub, stroke, dash = '') =>
		box(x, y, w, h, C.surface, stroke, { rx: 7, sw: 1.2, dash }) +
		text(x + w / 2, y + 19, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 }) +
		text(x + w / 2, y + 35, sub, { size: 11, anchor: 'middle', fill: C.muted });

	const VIOLET = '#7c3aed';
	let b = `<defs>${marker('a-blue', BLUE)}${marker('a-green', GREEN)}${marker('a-gray', GRAY)}${marker('a-orange', ORANGE)}${marker('a-violet', VIOLET)}</defs>`;
	b += text(16, 30, '분석 이벤트와 로그가 나오는 자리', { size: 18, fill: C.text, weight: 700 });
	b += text(16, 50, '①편의 구조 그림 위에 · 관찰은 흐름을 바꾸지 않는다(보라 점선)', { size: 12, fill: C.subtle });

	// app
	b += box(16, 70, 432, 46, tint.app, GRAY);
	b += text(32, 99, 'app', { size: 14, fill: C.text, weight: 700 });
	b += text(78, 99, '앱 진입 · 조립 · 화면 이동', { size: 12, fill: C.muted });
	b += arrow(232, 116, 232, 134, GRAY, 'a-gray');

	// feature
	b += box(16, 136, 432, 88, tint.feature, BLUE);
	b += text(32, 159, 'feature', { size: 14, fill: C.text, weight: 700 });
	b += text(98, 159, '화면', { size: 12, fill: C.muted });
	b += chip(32, 172, 150, 'View · 그리기', BLUE);
	b += chip(282, 172, 150, 'ViewModel · 화면 상태', BLUE);
	b += arrow(184, 183, 278, 183, BLUE, 'a-blue');
	b += arrow(280, 197, 186, 197, BLUE, 'a-blue');
	b += text(232, 178, 'onEvent', { size: 11, anchor: 'middle', fill: C.muted });
	b += text(232, 214, 'uiState', { size: 11, anchor: 'middle', fill: C.muted });

	// 화면 ↔ module 세 통로
	const lane = (x, dir, color, id, dash, title, l1, l2) => {
		let s = dir === 'down' ? arrow(x, 228, x, 300, color, id, dash) : arrow(x, 300, x, 228, color, id, dash);
		s += text(x + 10, 252, title, { size: 12, fill: C.text, weight: 700 });
		s += text(x + 10, 268, l1, { size: 11, fill: C.muted });
		if (l2) s += text(x + 10, 283, l2, { size: 11, fill: C.muted });
		return s;
	};
	b += lane(40, 'down', BLUE, 'a-blue', '', '알리기', 'dispatch(Action)', '반환값 없음');
	b += lane(184, 'up', GREEN, 'a-green', '', '구독하기', 'StateReader', 'Selector · 파생된 답');
	b += lane(328, 'up', GREEN, 'a-green', '5 4', '받기', 'SideEffectReader', '한 번만 일어나는 사건');

	// module
	b += box(16, 304, 432, 184, tint.module, GREEN, { sw: 2 });
	b += text(32, 328, 'module', { size: 14, fill: C.text, weight: 700 });
	b += text(96, 328, '도메인 상태를 관리', { size: 12, fill: C.muted });
	b += box(350, 313, 84, 22, GREEN, GREEN, { rx: 11, sw: 1 }) + text(392, 328, 'SSOT', { size: 11, anchor: 'middle', fill: '#ffffff', weight: 700 });
	b += chip2(32, 342, 100, 44, 'Action', '일어난 일', GREEN);
	b += chip2(176, 342, 122, 44, 'Reducer', '상태는 여기서만 바뀐다', GREEN);
	b += chip2(340, 342, 92, 44, 'State', 'Store 가 든다', GREEN);
	b += arrow(134, 364, 172, 364, GREEN, 'a-green');
	b += arrow(300, 364, 336, 364, GREEN, 'a-green');
	// 아래 줄: 요청이 오면 움직이는 Middleware / 바깥 변화를 듣는 Runtime Observer
	b += chip2(32, 418, 118, 44, 'Middleware', '요청 · 변화를 받는다', GREEN);
	b += chip2(282, 418, 150, 44, 'Runtime Observer', '신호를 Flow 로 바꾼다', GREEN, '4 3');
	b += arrow(62, 388, 62, 414, GREEN, 'a-green');
	b += arrow(104, 416, 104, 390, GREEN, 'a-green');
	b += text(112, 405, '결과는 Action 으로', { size: 11, fill: C.muted });
	b += arrow(280, 442, 154, 442, GREEN, 'a-green', '4 3');
	b += text(217, 435, '변화를 넘긴다', { size: 11, anchor: 'middle', fill: C.muted });
	b += text(390, 480, '플랫폼 신호를 받는 module 에만', { size: 11, anchor: 'end', fill: C.muted });
	// Store 가 커밋한 전이(Action · 이전 · 다음 상태)를 받는 두 자리 — 진단 로거와 그 옆 옵저버
	b += text(436, 405, '전이 → StoreLogger · 옵저버', { size: 10.5, anchor: 'end', fill: C.muted });

	// data · bridge
	b += arrow(80, 464, 80, 526, ORANGE, 'a-orange');
	b += text(88, 508, '부른다', { size: 11, fill: C.muted });
	b += arrow(262, 490, 262, 526, ORANGE, 'a-orange');
	b += text(270, 512, '부른다', { size: 11, fill: C.muted });
	b += arrow(400, 526, 400, 466, ORANGE, 'a-orange', '5 4');
	b += text(392, 512, '신호', { size: 11, anchor: 'end', fill: C.muted });
	b += box(16, 530, 208, 62, tint.io, ORANGE);
	b += text(32, 554, 'data', { size: 14, fill: C.text, weight: 700 });
	b += text(76, 554, '서버 · DB', { size: 12, fill: C.muted });
	b += text(32, 575, '요청 → 응답, 상태는 없다', { size: 11, fill: C.muted });
	b += box(240, 530, 208, 62, tint.io, ORANGE);
	b += text(256, 554, 'bridge', { size: 14, fill: C.text, weight: 700 });
	b += text(312, 554, '안드로이드 프레임워크', { size: 12, fill: C.muted });
	b += text(256, 575, '오디오 · BT · 생명주기 신호', { size: 11, fill: C.muted });

	// 관찰 · 기록 띠 (core 띠 자리)
	// 본문 상자(448) · 회색 줄기(455) · 보라 줄기(461) · 띠 테두리(468)를 6 ~ 7px 씩 띄우고, 머리는 띠 테두리와 칸(486) 사이에 둔다
	b += box(468, 136, 118, 456, '#f5f3ff', VIOLET, { dash: '6 4' });
	b += text(486, 160, '관찰 · 기록', { size: 14, fill: C.text, weight: 700 });
	b += text(486, 178, '흐름을 바꾸지', { size: 11, fill: C.muted });
	b += text(486, 193, '않는다', { size: 11, fill: C.muted });
	// 분석 이벤트 (GA) — 화면은 ViewModel 의 onEvent, module 은 StoreLogger 옆 옵저버
	b += box(486, 212, 94, 140, C.surface, VIOLET, { rx: 7, sw: 1.4 });
	b += text(491, 231, '분석 이벤트', { size: 12, fill: C.text, weight: 700 });
	b += text(491, 249, '← 탭 (화면)', { size: 11, fill: C.text });
	b += text(498, 264, 'onEvent 에서', { size: 10.5, fill: C.muted });
	b += text(491, 284, '← 전이 (module)', { size: 11, fill: C.text });
	b += text(498, 299, 'StoreLogger 옆', { size: 10.5, fill: C.muted });
	b += text(498, 313, '옵저버', { size: 10.5, fill: C.muted });
	b += text(491, 341, '→ GA (firebase)', { size: 10.5, fill: C.subtle });
	// 화면의 입력(탭) → GA
	b += path('M432,196 H461 V245 H482', VIOLET, 'a-violet', '5 4');
	// module 의 전이(State) → GA
	b += path('M432,370 H461 V280 H482', VIOLET, 'a-violet', '5 4');
	// 디버그 로그 — 모든 층에서 로거의 진입점 하나로 (module 은 StoreLogger 자리 옆에서 잇는다)
	b += `<line x1="455" x2="455" y1="160" y2="578" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
	for (const yy of [168, 401, 578]) b += `<line x1="448" x2="455" y1="${yy}" y2="${yy}" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
	b += arrow(455, 452, 482, 452, GRAY, 'a-gray', '3 3');
	b += box(486, 402, 94, 124, C.surface, GRAY, { rx: 7, sw: 1.4 });
	b += text(491, 421, '디버그 로그', { size: 12, fill: C.text, weight: 700 });
	b += text(491, 438, '로거의 진입점 하나', { size: 11, fill: C.muted });
	b += text(491, 454, '로그 레벨 필터링', { size: 11, fill: C.muted });
	b += text(491, 469, '+ 개인정보', { size: 11, fill: C.muted });
	b += text(491, 484, '마스킹 (core)', { size: 11, fill: C.muted });
	b += text(491, 503, 'Store 전이는', { size: 10.5, fill: C.text });
	b += text(491, 517, 'StoreLogger 에서', { size: 10.5, fill: C.text });
	// 가르는 질문
	b += `<line x1="486" x2="580" y1="538" y2="538" stroke="${VIOLET}" stroke-dasharray="3 3"/>`;
	b += text(486, 556, '의도와 전후가', { size: 11, fill: C.text });
	b += text(486, 571, '있으면 이벤트,', { size: 11, fill: C.text });
	b += text(486, 586, '없으면 로그', { size: 11, fill: C.text });

	// 금지: 건너뛰기
	b += `<circle cx="25" cy="617" r="8" fill="#fbeaea" stroke="${C.critical}" stroke-width="1.5"/>`;
	b += text(25, 621, '✕', { size: 11, anchor: 'middle', fill: C.critical, weight: 700 });
	b += text(40, 621, 'feature 는 data · bridge 를 직접 부르지 않는다 — 읽기만 해도 module 을 거친다', { size: 12, fill: C.text });

	out(
		'src/content/blog/android-architecture-2-build-and-fix/architecture-telemetry.svg',
		svg(W, H, '분석 이벤트와 로그가 나오는 자리', '①편의 구조 그림 위에 관찰과 기록을 덧그린 그림. 분석 이벤트는 화면에서는 ViewModel 의 onEvent 로 들어온 입력(탭)을, module 에서는 StoreLogger 옆 옵저버가 받는 상태 전이를 GA 로 보낸다(이름은 이음새를 가진 층이 짓고, 싱크는 firebase module). Store 의 전이 기록은 StoreLogger 에서 남고, 모든 층의 디버그 로그는 core 로거의 진입점 하나에서 로그 레벨 필터링과 개인정보 마스킹를 거친다. 관찰은 흐름을 바꾸지 않는다. 의도와 전후가 있으면 이벤트, 없으면 로그.', b),
	);
}

// ── 12. 웹 어드민 구조 (웹 어드민 아키텍처 ①) ────────────────────────
// 계층(app → feature → module → data) + 상태 세 단계(useState · uiAtoms · module atom) + ViewModel 만 Store 를 부른다 + 가로지르는 core.
{
	const H = 660;
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const tint = { app: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', core: '#fafafa' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const chip2 = (x, y, w, h, label, sub, stroke, dash = '') =>
		box(x, y, w, h, C.surface, stroke, { rx: 7, sw: 1.2, dash }) +
		text(x + w / 2, y + 19, label, { size: 12, anchor: 'middle', fill: C.text, weight: 600 }) +
		text(x + w / 2, y + 35, sub, { size: 11, anchor: 'middle', fill: C.muted });
	const tag = (x, y, w, label, stroke) =>
		box(x, y, w, 22, C.surface, stroke, { rx: 11, sw: 1 }) + text(x + w / 2, y + 15, label, { size: 11, anchor: 'middle', fill: C.muted });

	let b = `<defs>${marker('w-blue', BLUE)}${marker('w-green', GREEN)}${marker('w-gray', GRAY)}${marker('w-orange', ORANGE)}</defs>`;
	b += text(16, 30, '웹 어드민 구조', { size: 18, fill: C.text, weight: 700 });
	b += text(16, 50, '의존은 위에서 아래로 한 방향 · 계층마다 모르는 것이 있다', { size: 12, fill: C.subtle });

	// app
	b += box(16, 70, 432, 46, tint.app, GRAY);
	b += text(32, 99, 'app', { size: 14, fill: C.text, weight: 700 });
	b += text(78, 99, '라우트 · 내비게이션 · 권한 게이트', { size: 12, fill: C.muted });
	b += arrow(88, 116, 88, 136, GRAY, 'w-gray');
	b += text(96, 131, 'Entry 를 마운트', { size: 11, fill: C.muted });

	// feature
	b += box(16, 140, 432, 124, tint.feature, BLUE);
	b += text(32, 160, 'feature', { size: 14, fill: C.text, weight: 700 });
	b += text(98, 160, '화면', { size: 12, fill: C.muted });
	b += chip2(32, 172, 112, 44, 'Entry', '생명주기', BLUE);
	b += chip2(164, 172, 112, 44, 'View', '그리기만', BLUE);
	b += chip2(304, 172, 128, 44, 'ViewModel', '판정 · 화면 상태', BLUE);
	b += arrow(146, 194, 160, 194, BLUE, 'w-blue');
	b += arrow(278, 186, 300, 186, BLUE, 'w-blue');
	b += arrow(302, 204, 280, 204, BLUE, 'w-blue');
	b += tag(164, 230, 112, 'useState · 휘발', BLUE);
	b += tag(304, 230, 128, 'uiAtoms · 화면 지속', BLUE);

	// feature ↔ module — ViewModel 만
	b += arrow(338, 268, 338, 330, BLUE, 'w-blue');
	b += arrow(408, 330, 408, 268, GREEN, 'w-green');
	b += text(330, 290, 'actions', { size: 11, anchor: 'end', fill: C.muted });
	b += text(416, 290, 'state', { size: 11, fill: C.muted });
	b += text(416, 305, 'snapshot', { size: 11, fill: C.muted });
	b += text(32, 290, 'Store 는 ViewModel 만 부른다', { size: 12, fill: C.text, weight: 700 });
	b += text(32, 307, 'use<이름>Store() → { state, actions, snapshot }', { size: 11, fill: C.muted });

	// module
	b += box(16, 334, 432, 158, tint.module, GREEN, { sw: 2 });
	b += text(32, 358, 'module', { size: 14, fill: C.text, weight: 700 });
	b += text(96, 358, '도메인 상태를 관리', { size: 12, fill: C.muted });
	b += box(380, 343, 52, 22, GREEN, GREEN, { rx: 11, sw: 1 }) + text(406, 358, 'SSOT', { size: 11, anchor: 'middle', fill: '#ffffff', weight: 700 });
	b += chip2(32, 372, 132, 44, 'actions', '변경 · 재조회까지', GREEN);
	b += chip2(300, 372, 132, 44, 'atoms', '도메인 상태', GREEN);
	b += arrow(166, 394, 296, 394, GREEN, 'w-green');
	b += text(231, 388, '결과를 저장', { size: 11, anchor: 'middle', fill: C.muted });
	b += chip2(32, 438, 132, 44, 'service', 'API 를 감싼다', GREEN);
	b += chip2(300, 438, 132, 44, 'snapshot', '파생된 답 · can(권한)', GREEN);
	b += arrow(98, 417, 98, 435, GREEN, 'w-green');
	b += arrow(366, 417, 366, 435, GREEN, 'w-green');

	// data · 서버
	b += arrow(98, 484, 98, 532, ORANGE, 'w-orange');
	b += text(106, 514, '부른다', { size: 11, fill: C.muted });
	b += box(16, 536, 260, 62, tint.io, ORANGE);
	b += text(32, 560, 'data', { size: 14, fill: C.text, weight: 700 });
	b += text(76, 560, 'REST 호출 · DTO · 직렬화', { size: 12, fill: C.muted });
	b += text(32, 581, '상태는 없다', { size: 11, fill: C.muted });
	b += arrow(278, 567, 294, 567, ORANGE, 'w-orange');
	b += box(298, 536, 150, 62, C.surface, ORANGE, { dash: '5 4' });
	b += text(312, 560, '게이트웨이 · 서버', { size: 13, fill: C.text, weight: 700 });
	b += text(312, 581, '권한은 여기서 강제', { size: 11, fill: C.muted });

	// core (가로지른다)
	b += box(464, 140, 120, 458, tint.core, GRAY, { dash: '6 4' });
	b += text(478, 164, 'core', { size: 14, fill: C.text, weight: 700 });
	b += text(478, 182, '계층 밖에서', { size: 11, fill: C.muted });
	b += text(478, 197, '가로지른다', { size: 11, fill: C.muted });
	b += chip2(474, 214, 100, 44, 'useApiQuery', '토큰 · 401/403', GRAY);
	b += chip2(474, 270, 100, 44, 'antd 파사드', '화면이 바로 쓴다', GRAY);
	b += `<line x1="474" x2="574" y1="478" y2="478" stroke="${GRAY}" stroke-dasharray="3 3"/>`;
	b += text(478, 500, '경로가 아니라', { size: 11, fill: C.muted });
	b += text(478, 515, '내용으로 판정 —', { size: 11, fill: C.muted });
	b += text(478, 530, 'I/O 를 하면', { size: 11, fill: C.muted });
	b += text(478, 545, 'data 몫이다', { size: 11, fill: C.muted });

	// 금지
	const no = (y, s) =>
		`<circle cx="25" cy="${y - 4}" r="8" fill="#fbeaea" stroke="${C.critical}" stroke-width="1.5"/>` +
		text(25, y, '✕', { size: 11, anchor: 'middle', fill: C.critical, weight: 700 }) +
		text(40, y, s, { size: 12, fill: C.text });
	b += no(626, 'feature 는 data 를 직접 부르지 않는다 — 남은 예외는 줄어들기만 한다');
	b += no(650, 'View 는 Store 를 부르지 않고, 화면은 역할 이름 대신 권한 키로 묻는다');

	out(
		'src/content/blog/web-admin-architecture-1-structure/architecture.svg',
		svg(W, H, '웹 어드민 구조', 'app(라우트 · 내비게이션 · 권한 게이트)이 feature 의 Entry 를 마운트한다. feature 안에는 Entry(생명주기) · View(그리기만) · ViewModel(판정 · 화면 상태)이 있고, View 의 휘발 상태는 useState, 화면 지속 상태는 ViewModel 옆 uiAtoms 에 둔다. Store 는 ViewModel 만 부르며 use<이름>Store() 로 state · actions · snapshot 을 받는다. module 은 도메인 상태(SSOT)를 관리한다 — actions 가 service 를 불러 결과를 atoms 에 저장하고, snapshot 이 권한 같은 파생된 답을 낸다. data 는 REST 호출 · DTO 만 하고 상태가 없으며, 권한은 게이트웨이 · 서버가 강제한다. core(useApiQuery · antd 파사드)는 계층 밖에서 가로지르고, I/O 를 하면 data 몫으로 본다. feature 는 data 를 직접 부르지 않고, View 는 Store 를 부르지 않는다.', b),
	);
}

// ── 13~15. 왜 아키텍처인가 — 세 저장소의 계층 · 의존 방향 · 선택지 좁히기 ─────────────
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af', RED = C.critical;
	const tint = { top: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', core: '#fafafa' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const curve = (d, color, id, dash = '') =>
		`<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const defs = (p) => `<defs>${marker(p + '-g', GREEN)}${marker(p + '-gray', GRAY)}${marker(p + '-r', RED)}${marker(p + '-b', BLUE)}</defs>`;
	const layer = (x, y, w, h, fill, stroke, name, sub) =>
		box(x, y, w, h, fill, stroke) +
		text(x + w / 2, y + (sub ? 21 : 27), name, { size: 13, anchor: 'middle', fill: C.text, weight: 700 }) +
		(sub ? text(x + w / 2, y + 38, sub, { size: 11, anchor: 'middle', fill: C.muted }) : '');
	const xmark = (cx, cy) =>
		`<circle cx="${cx}" cy="${cy}" r="9" fill="#fbeaea" stroke="${RED}" stroke-width="1.5"/>` + text(cx, cy + 4, '✕', { size: 11, anchor: 'middle', fill: RED, weight: 700 });

	// 13. 세 저장소의 계층
	{
		const H = 470;
		let b = defs('l');
		b += text(16, 30, '세 저장소의 계층', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '위에서 아래로만 의존한다 · 가로로 놓인 core 는 계층이 아니라 공통 코드', { size: 12, fill: C.subtle });
		const cols = [
			{ x: 16, title: '안드로이드 앱', rows: [['app', '진입 · 조립 · 화면 이동', 'top'], ['feature', '화면 — View · ViewModel', 'feature'], ['module', '도메인 상태 (SSOT)', 'module'], ['data · bridge', '서버 · DB · OS 신호', 'io']] },
			{ x: 212, title: '웹 어드민', rows: [['app', '라우트 · 내비게이션', 'top'], ['feature', '화면 — View · ViewModel', 'feature'], ['module', '도메인 상태 (SSOT)', 'module'], ['data', 'REST 호출 · DTO', 'io']] },
			{ x: 408, title: '백엔드 서버', rows: [['controller', '요청 → 서비스 DTO', 'top'], ['service · usecase', '업무 흐름 조율', 'feature'], ['repository', '저장 · 조회', 'module'], ['domain', '엔티티 · 규칙', 'io']] },
		];
		const W2 = 176, LH = 52, GAP = 22, Y0 = 92;
		const strokeOf = { top: GRAY, feature: BLUE, module: GREEN, io: ORANGE };
		for (const c of cols) {
			b += text(c.x + W2 / 2, 80, c.title, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
			c.rows.forEach(([n, s, k], i) => {
				const y = Y0 + i * (LH + GAP);
				b += layer(c.x, y, W2, LH, tint[k], strokeOf[k], n, s);
				if (i < c.rows.length - 1) b += arrow(c.x + W2 / 2, y + LH + 2, c.x + W2 / 2, y + LH + GAP - 2, GREEN, 'l-g');
			});
		}
		const coreY = Y0 + 4 * (LH + GAP) - 8;
		b += box(16, coreY, 372, 40, tint.core, GRAY, { dash: '6 4' });
		b += text(202, coreY + 25, 'core — 디자인 시스템 · 로거 · HTTP 클라이언트 등 (계층 밖 공통)', { size: 11.5, anchor: 'middle', fill: C.muted });
		b += box(408, coreY, W2, 40, tint.core, GRAY, { dash: '6 4' });
		b += text(408 + W2 / 2, coreY + 25, '앱 화면이 없어 계층 넷', { size: 11.5, anchor: 'middle', fill: C.muted });
		b += text(16, H - 14, '화살표 = «이 계층은 아래 계층만 안다(import 한다)» · 거꾸로나 건너뛰기는 막는다', { size: 12, fill: C.text });
		out('src/content/blog/why-architecture-in-ai-era/layers-three-repos.svg',
			svg(W, H, '세 저장소의 계층', '안드로이드 앱은 app → feature → module → data·bridge, 웹 어드민은 app → feature → module → data, 백엔드 서버는 controller → service·usecase → repository → domain 으로 위에서 아래로만 의존한다. 앱 두 곳에는 계층 밖에서 가로지르는 공통 코드 core 가 있다.', b));
	}

	// 14. 의존은 한 방향 — 허용 · 금지 · 누가 막나
	{
		const H = 430;
		let b = defs('d');
		b += text(16, 30, '의존은 한 방향으로만', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '허용되는 화살표는 하나 · 건너뛰기와 거꾸로는 기계가 막는다', { size: 12, fill: C.subtle });
		// 왼쪽 여백 66 — 바깥으로 휜 점선과 상자 사이에 «거꾸로» 글자가 통째로 들어간다
		const X = 66, Wd = 174;
		b += layer(X, 78, Wd, 54, tint.feature, BLUE, '화면 계층', 'feature · controller');
		b += layer(X, 192, Wd, 54, tint.module, GREEN, '상태 · 업무 계층', 'module · service');
		b += layer(X, 306, Wd, 54, tint.io, ORANGE, '데이터 계층', 'data · repository');
		b += arrow(X + 70, 134, X + 70, 188, GREEN, 'd-g');
		b += arrow(X + 70, 248, X + 70, 302, GREEN, 'd-g');
		b += text(X + 78, 166, '허용', { size: 11, fill: GREEN, weight: 700 });
		b += text(X + 78, 280, '허용', { size: 11, fill: GREEN, weight: 700 });
		// 건너뛰기 · 거꾸로 — 머리 끝이 상자 테두리 바깥 약 3px 앞에서 멈춘다
		b += curve(`M${X + Wd},105 C${X + Wd + 60},150 ${X + Wd + 60},290 ${X + Wd + 5},330`, RED, 'd-r', '5 4');
		b += xmark(X + Wd + 45, 219);
		b += text(X + Wd + 58, 214, '건너뛰기', { size: 11.5, fill: RED, weight: 700 });
		b += text(X + Wd + 58, 230, '화면 → 데이터', { size: 11, fill: C.muted });
		// 거꾸로
		b += curve(`M${X},333 C${X - 58},290 ${X - 58},150 ${X - 5},110`, RED, 'd-r', '5 4');
		b += xmark(X - 44, 219);
		b += text(X - 21, 246, '거꾸로', { size: 11.5, anchor: 'middle', fill: RED, weight: 700 });
		b += text(48, 392, '거꾸로: 아래 계층이 위 계층을 import (예: 도메인이 서비스를, 서비스가 컨트롤러의 요청 클래스를)', { size: 11, fill: C.muted });
		// 누가 막나
		const TX = 384;
		b += text(TX, 92, '누가 막나', { size: 13, fill: C.text, weight: 700 });
		const rows = [['안드로이드', 'Gradle 모듈 의존 + 검사 스크립트'], ['웹 어드민', 'ESLint 규칙 → CI 빌드 실패'], ['백엔드 A', '모듈 의존 방향 — 컴파일 오류'], ['백엔드 B', 'import 방향 가드 — 빌드 전 실패']];
		rows.forEach(([k, v], i) => {
			const y = 108 + i * 56;
			b += box(TX, y, 200, 46, C.surface, GRAY, { rx: 7, sw: 1.2 });
			b += text(TX + 12, y + 19, k, { size: 12, fill: C.text, weight: 700 });
			b += text(TX + 12, y + 36, v, { size: 11, fill: C.muted });
		});
		out('src/content/blog/why-architecture-in-ai-era/dependency-direction.svg',
			svg(W, H, '의존은 한 방향으로만', '화면 계층은 상태·업무 계층을, 상태·업무 계층은 데이터 계층을 부르는 것만 허용한다. 화면이 데이터 계층을 바로 부르는 건너뛰기와, 아래 계층이 위 계층을 import 하는 거꾸로는 막는다. 안드로이드는 Gradle 모듈 의존과 검사 스크립트, 웹 어드민은 ESLint 규칙을 CI 빌드가, 백엔드 A 는 모듈 의존 방향의 컴파일 오류가, 백엔드 B 는 import 방향 가드가 막는다.', b));
	}

	// 15. 선택지 좁히기 — 규칙이 없을 때 vs 있을 때
	{
		const H = 330;
		let b = defs('o');
		b += text(16, 30, 'AI 의 선택지를 좁힌다', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '같은 요구(«목록을 보여 줘»)에 AI 가 고를 수 있는 경로', { size: 12, fill: C.subtle });
		// 왼쪽
		b += text(150, 82, '규칙이 없을 때', { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		b += layer(16, 168, 110, 40, tint.feature, BLUE, '화면');
		const dests = ['API 직접 호출', '다른 화면 상태 복사', '공용 유틸', '옛 코드의 판정 복사'];
		dests.forEach((n, k) => {
			const y = 98 + k * 50;
			b += box(160, y, 128, 36, C.surface, RED, { rx: 7, sw: 1.2, dash: '4 3' });
			b += text(224, y + 23, n, { size: 11, anchor: 'middle', fill: C.text });
			b += curve(`M126,188 C143,188 140,${y + 18} 157,${y + 18}`, RED, 'o-r', '4 3');
		});
		b += text(152, 310, '모두 «돌아가는» 코드 — 판단이 흩어진다', { size: 11, anchor: 'middle', fill: C.muted });
		// 오른쪽
		const R0 = 330;
		b += text(R0 + 130, 82, '규칙이 있을 때', { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		b += layer(R0 + 70, 98, 120, 40, tint.feature, BLUE, '화면');
		b += layer(R0 + 70, 168, 120, 40, tint.module, GREEN, 'ViewModel');
		b += layer(R0 + 70, 238, 120, 40, tint.module, GREEN, 'module (SSOT)');
		b += arrow(R0 + 130, 140, R0 + 130, 164, GREEN, 'o-g');
		b += arrow(R0 + 130, 210, R0 + 130, 234, GREEN, 'o-g');
		b += text(R0 + 196, 190, '경로가 하나', { size: 11.5, fill: GREEN, weight: 700 });
		b += text(R0 + 130, 310, '틀린 경로는 빌드가 막는다', { size: 11, anchor: 'middle', fill: C.muted });
		b += `<line x1="300" x2="300" y1="74" y2="310" stroke="${C.grid}" stroke-width="1"/>`;
		out('src/content/blog/why-architecture-in-ai-era/narrowing-choices.svg',
			svg(W, H, 'AI 의 선택지를 좁힌다', '규칙이 없으면 화면에서 목록을 보여 주는 길이 API 직접 호출, 다른 화면 상태 복사, 공용 유틸, 옛 코드의 판정 복사 등 여러 개로 열려 있다. 규칙이 있으면 화면 → ViewModel → module 의 한 경로만 남고, 틀린 경로는 빌드가 막는다.', b));
	}
}

// ── 16~18. 백엔드 워크플로우 적용기 — 처음과 지금 · mock 이 못 보는 영역 · 감사 라운드 ─────────────
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af', RED = C.critical;
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id) =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" marker-end="url(#${id})"/>`;

	// 16. 처음과 지금 — 규칙 · 가드 · 결정 기록
	{
		const H = 300, base = 236, top = 86, max = 50;
		const data = [['규칙', 42, 48], ['가드', 7, 9], ['결정 기록', 3, 48]];
		let b = text(16, 30, '처음 도입했을 때와 지금', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '같은 정의로 센 개수 · 결정 기록이 가장 많이 늘었다', { size: 12, fill: C.subtle });
		b += `<rect x="404" y="64" width="12" height="12" rx="2" fill="${GRAY}"/>` + text(422, 74, '처음', { size: 12 });
		b += `<rect x="470" y="64" width="12" height="12" rx="2" fill="${GREEN}"/>` + text(488, 74, '지금', { size: 12 });
		b += `<line x1="40" x2="580" y1="${base}" y2="${base}" stroke="${C.grid}"/>`;
		const hOf = (v) => ((base - top) * v) / max;
		data.forEach(([n, a, z], i) => {
			const cx = 120 + i * 180;
			b += bar(cx - 48, base - hOf(a), 44, hOf(a), GRAY);
			b += bar(cx + 4, base - hOf(z), 44, hOf(z), GREEN);
			b += text(cx - 26, base - hOf(a) - 6, a, { size: 12, anchor: 'middle', fill: C.text });
			b += text(cx + 26, base - hOf(z) - 6, z, { size: 12, anchor: 'middle', fill: C.text, weight: 700 });
			b += text(cx, base + 22, n, { size: 13, anchor: 'middle', fill: C.text });
		});
		b += text(16, H - 14, '규칙 = 규칙 문서에 제목으로 선 규칙 · 가드 = 검사 스크립트', { size: 12, fill: C.muted });
		out('src/content/blog/backend-workflow-adoption/before-after.svg',
			svg(W, H, '처음 도입했을 때와 지금', '규칙 42에서 48, 가드 7에서 9, 결정 기록 3에서 48. 결정 기록이 가장 많이 늘었다.', b));
	}

	// 17. mock 이 못 보는 영역 — 끝났다 vs 검증됐다
	{
		const H = 290;
		let b = `<defs>${marker('m-g', GREEN)}${marker('m-o', ORANGE)}${marker('m-gray', GRAY)}</defs>`;
		b += text(16, 30, '«끝났다» 와 «검증됐다» 는 다르다', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, 'mock 테스트가 보는 영역과 실제 DB 에서만 드러나는 영역', { size: 12, fill: C.subtle });
		b += box(16, 70, 270, 150, '#e8f5ef', GREEN);
		b += text(32, 96, 'mock 테스트가 보는 것', { size: 13, fill: C.text, weight: 700 });
		['비즈니스 로직 · 분기', '응답의 형태와 값', '예외 처리', '호출 순서'].forEach((t, i) => (b += text(40, 124 + i * 26, '✓  ' + t, { size: 12, fill: C.text })));
		b += box(314, 70, 270, 150, '#fdf0e8', ORANGE);
		b += text(330, 96, '실제 DB 에서만 보이는 것', { size: 13, fill: C.text, weight: 700 });
		['JPA 매핑이 실제 컬럼과 맞나', '트랜잭션 경계', '페이징 · collation', 'DDL 이 만드는 제약(유니크 · 외래 키)'].forEach((t, i) => (b += text(338, 124 + i * 26, '?  ' + t, { size: 12, fill: C.text })));
		// 흐름
		const fy = 240;
		b += box(16, fy, 150, 40, C.surface, GREEN, { rx: 7, sw: 1.2 }) + text(91, fy + 25, 'mock 테스트 통과', { size: 12, anchor: 'middle', fill: C.text, weight: 600 });
		b += arrow(168, fy + 20, 206, fy + 20, GRAY, 'm-gray');
		b += box(210, fy, 170, 40, C.surface, ORANGE, { rx: 7, sw: 1.2 }) + text(295, fy + 25, '확인 SQL 을 사람에게 위임', { size: 12, anchor: 'middle', fill: C.text, weight: 600 });
		b += text(295, fy - 8, '여기서 «끝났다»', { size: 11, anchor: 'middle', fill: C.muted });
		b += arrow(382, fy + 20, 420, fy + 20, GRAY, 'm-gray');
		b += box(424, fy, 160, 40, C.surface, GREEN, { rx: 7, sw: 1.8 }) + text(504, fy + 25, '결과 기록 → «검증됐다»', { size: 12, anchor: 'middle', fill: C.text, weight: 700 });
		out('src/content/blog/backend-workflow-adoption/mock-blind-spots.svg',
			svg(W, H, '끝났다와 검증됐다는 다르다', 'mock 테스트는 비즈니스 로직, 응답의 형태와 값, 예외 처리, 호출 순서를 본다. JPA 매핑, 트랜잭션 경계, 페이징과 collation, DDL 이 만드는 제약은 실제 DB 에서만 보인다. mock 테스트를 통과하고 확인 SQL 을 사람에게 넘기면 작업은 끝나고, 그 결과가 기록되어야 검증된 것으로 본다.', b));
	}

	// 18. 사례의 감사 라운드 — 6곳 × 3라운드
	{
		const H = 300;
		const stages = ['조사', '설계', 'BDD', '계약', '계획', '완료 게이트'];
		const red = { 'BDD-2': 2, 'BDD-3': 1, '계약-1': 1, '계획-1': 1 };
		let b = text(16, 30, '감사 18라운드 — 심각한 문제는 4라운드에서 5건', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '계약을 만드는 여섯 곳에서 각각 최대 3라운드 · 칸 = 그 라운드에서 나온 심각한 문제 수', { size: 12, fill: C.subtle });
		const X0 = 150, CW = 140, RH = 32, Y0 = 92;
		['1라운드', '2라운드', '3라운드'].forEach((t, j) => (b += text(X0 + j * CW + CW / 2, Y0 - 10, t, { size: 12, anchor: 'middle', fill: C.muted })));
		stages.forEach((s, i) => {
			const y = Y0 + i * RH;
			b += text(X0 - 14, y + 21, s, { size: 12.5, anchor: 'end', fill: C.text });
			for (let j = 0; j < 3; j++) {
				const n = red[`${s}-${j + 1}`];
				b += box(X0 + j * CW + 4, y + 3, CW - 8, RH - 6, n ? '#fbeaea' : '#f3f4f6', n ? RED : C.grid, { rx: 5, sw: 1 });
				b += text(X0 + j * CW + CW / 2, y + 21, n ? `${n}건` : '0', { size: 12, anchor: 'middle', fill: n ? RED : C.subtle, weight: n ? 700 : 400 });
			}
		});
		out('src/content/blog/backend-workflow-adoption/audit-rounds.svg',
			svg(W, H, '감사 18라운드 — 심각한 문제는 4라운드에서 5건', '조사 · 설계 · BDD · 계약 · 계획 · 완료 게이트 여섯 곳에서 각각 최대 3라운드, 모두 18라운드. 그대로 두면 틀린 결과가 나오는 문제는 BDD 2라운드 2건, BDD 3라운드 1건, 계약 1라운드 1건, 계획 1라운드 1건으로 모두 5건이었다.', b));
	}
}

// ── 19~22. 표준 하나가 판단을 바꾼다 — 공유 컴포넌트 10개 · 경계 두 형태 · 코치마크 전후 · 제공 함수 ─────────────
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af', RED = C.critical;
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const node = (x, y, w, h, fill, stroke, name, sub, o = {}) =>
		box(x, y, w, h, fill, stroke, o) +
		text(x + w / 2, y + (sub ? 19 : 24), name, { size: 12, anchor: 'middle', fill: C.text, weight: 700 }) +
		(sub ? text(x + w / 2, y + 35, sub, { size: 10.5, anchor: 'middle', fill: C.muted }) : '');
	const tint = { feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', top: '#f3f4f6' };
	const dir = 'src/content/blog/android-ui-joint-spec/';

	// 19. 공유 컴포넌트 10개의 형태
	{
		const H = 476;
		const cols = ['닫힌 형태', '명령형 메서드', '화면 이름별 함수', 'Render 추가 입력'];
		const rows = [
			['팝업', [1, 0, 0, 0]], ['로딩', [1, 0, 0, 0]],
			['토스트', [0, 1, 0, 1]], ['코치마크', [0, 1, 0, 1]], ['블루투스 연결', [0, 1, 1, 0]],
			['대화 속도', [0, 0, 1, 0]], ['블루투스 상태', [0, 0, 1, 0]], ['회원가입', [0, 0, 1, 0]],
			['약관 동의', [0, 0, 0, 1]], ['기기 활성화', [0, 0, 0, 1]],
		];
		let b = text(16, 30, '공유 컴포넌트 10개, 닫힌 형태는 2개', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '표준을 정하기 직전(11월 초) · 칸 = 그 컴포넌트의 공개 인터페이스에 해당 형태가 있음', { size: 12, fill: C.subtle });
		const X0 = 150, CW = 110, RH = 34, Y0 = 96;
		cols.forEach((c, j) => (b += text(X0 + j * CW + CW / 2, Y0 - 12, c, { size: 11.5, anchor: 'middle', fill: j === 0 ? GREEN : C.muted, weight: 700 })));
		rows.forEach(([n, v], i) => {
			const y = Y0 + i * RH;
			b += text(X0 - 12, y + 22, n, { size: 12, anchor: 'end', fill: C.text });
			v.forEach((on, j) => {
				const ok = j === 0;
				b += box(X0 + j * CW + 6, y + 4, CW - 12, RH - 8, on ? (ok ? '#e8f5ef' : '#fdf0e8') : '#fafafa', on ? (ok ? GREEN : ORANGE) : C.grid, { rx: 5, sw: 1 });
				if (on) b += text(X0 + j * CW + CW / 2, y + 22, ok ? '✓' : '●', { size: 12, anchor: 'middle', fill: ok ? GREEN : ORANGE, weight: 700 });
			});
		});
		b += text(16, H - 14, '명령형 메서드 12개(컴포넌트 3개) · 화면 이름별 함수 10개(컴포넌트 4개) · Render 추가 입력 컴포넌트 4개', { size: 11.5, fill: C.muted });
		out(dir + 'shared-components.svg',
			svg(W, H, '공유 컴포넌트 10개, 닫힌 형태는 2개', '표준을 정하기 직전 공유 컴포넌트 10개 중 Render(modifier) 하나만 가진 닫힌 형태는 팝업과 로딩 2개였다. 명령형 메서드는 토스트 · 코치마크 · 블루투스 연결에 모두 12개, 화면 이름별 그리기 함수는 블루투스 연결 · 대화 속도 · 블루투스 상태 · 회원가입에 모두 10개, Render 에 modifier 밖 입력을 받는 것은 토스트 · 코치마크 · 약관 동의 · 기기 활성화 4개였다.', b));
	}

	// 20. 경계는 두 가지 형태
	{
		const H = 330;
		let b = `<defs>${marker('j-b', BLUE)}${marker('j-g', GREEN)}${marker('j-gray', GRAY)}</defs>`;
		b += text(16, 30, '경계는 삽입형과 호출형으로만', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, 'feature 사이의 경계에만 표준을 두고, 안쪽 UI 는 자유', { size: 12, fill: C.subtle });
		// 삽입형
		b += text(150, 84, '삽입형 — RouteEntry', { size: 13.5, anchor: 'middle', fill: C.text, weight: 700 });
		b += box(20, 98, 260, 170, tint.feature, BLUE);
		b += text(34, 120, '화면 A', { size: 12, fill: C.text, weight: 700 });
		b += box(50, 136, 200, 84, C.surface, GREEN, { dash: '5 4', sw: 1.5 });
		b += text(150, 166, 'feature B 의 화면', { size: 12, anchor: 'middle', fill: C.text, weight: 700 });
		b += text(150, 186, 'Render(navigation, modifier)', { size: 11, anchor: 'middle', fill: C.muted });
		b += text(150, 206, '자리(Slot)에 통째로 넣는다', { size: 11, anchor: 'middle', fill: C.muted });
		b += text(150, 290, 'Page · Slot', { size: 11.5, anchor: 'middle', fill: C.muted });
		// 호출형
		b += text(450, 84, '호출형 — Component + dispatch', { size: 13.5, anchor: 'middle', fill: C.text, weight: 700 });
		b += box(320, 98, 260, 170, tint.feature, BLUE);
		b += text(334, 120, '화면 A', { size: 12, fill: C.text, weight: 700 });
		b += node(338, 140, 104, 44, C.surface, BLUE, 'ViewModel', 'sideEffect');
		b += node(338, 208, 104, 44, C.surface, BLUE, 'Route', 'dispatch(Request)');
		b += arrow(390, 186, 390, 204, BLUE, 'j-b');
		b += node(470, 140, 96, 112, '#e8f5ef', GREEN, 'feature B', '');
		b += text(518, 190, 'Render(modifier)', { size: 10.5, anchor: 'middle', fill: C.muted });
		b += text(518, 206, '보일지는', { size: 10.5, anchor: 'middle', fill: C.muted });
		b += text(518, 220, 'module 이 판정', { size: 10.5, anchor: 'middle', fill: C.muted });
		b += arrow(444, 230, 466, 230, GREEN, 'j-g');
		b += text(450, 290, 'Overlay — 팝업 · 토스트 · 로딩', { size: 11.5, anchor: 'middle', fill: C.muted });
		b += text(450, 310, 'Render · dispatch 는 필요한 것만 둔다', { size: 11.5, anchor: 'middle', fill: C.muted });
		b += `<line x1="300" x2="300" y1="74" y2="300" stroke="${C.grid}"/>`;
		out(dir + 'two-joints.svg',
			svg(W, H, '경계는 삽입형과 호출형으로만', '삽입형은 다른 feature 의 화면을 화면 A 의 자리(Slot)에 RouteEntry.Render(navigation, modifier) 로 통째로 넣는다. 호출형은 화면 A 의 ViewModel 이 sideEffect 로 시점을 알리면 Route 가 dispatch(Request) 로 feature B 에 요청하고, feature B 는 Render(modifier) 로 그리며 보일지는 module 이 판정한다. Render 와 dispatch 는 필요한 것만 둔다.', b));
	}

	// 21. 코치마크 전과 후
	{
		const H = 360;
		let b = `<defs>${marker('c-r', RED)}${marker('c-g', GREEN)}${marker('c-gray', GRAY)}</defs>`;
		b += text(16, 30, '코치마크 — 전과 후', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '쓰는 화면은 «언제» 만 말하고, 보일지는 module 이 판정한다', { size: 12, fill: C.subtle });
		// 전
		b += text(150, 84, '전', { size: 14, anchor: 'middle', fill: C.text, weight: 700 });
		b += node(20, 100, 120, 44, tint.feature, BLUE, '쓰는 쪽 파일 5개', '헤더 · 하트 · 플로팅');
		b += node(170, 100, 120, 64, '#fdf0e8', ORANGE, '코치마크', 'show · dismiss ·');
		b += text(230, 152, 'consume · …', { size: 10.5, anchor: 'middle', fill: C.muted });
		b += arrow(142, 116, 166, 116, RED, 'c-r');
		b += arrow(142, 130, 166, 130, RED, 'c-r');
		b += text(80, 168, '명령형 호출 10곳', { size: 11, anchor: 'middle', fill: RED, weight: 700 });
		b += node(170, 196, 120, 44, '#fdf0e8', ORANGE, '노출 판정', '컴포넌트가 다시 함');
		b += arrow(230, 166, 230, 192, GRAY, 'c-gray');
		b += node(170, 266, 120, 44, '#fdf0e8', ORANGE, 'Render(kind)', 'ViewModel 쥐고 그림');
		b += arrow(230, 242, 230, 262, GRAY, 'c-gray');
		// 후
		const R = 310;
		b += text(R + 140, 84, '후', { size: 14, anchor: 'middle', fill: C.text, weight: 700 });
		b += node(R, 100, 120, 44, tint.feature, BLUE, '쓰는 화면', '요청만 보냄');
		b += node(R + 150, 100, 120, 44, '#e8f5ef', GREEN, '코치마크', 'dispatch 한 경로');
		b += arrow(R + 122, 122, R + 146, 122, GREEN, 'c-g');
		b += text(R + 60, 168, 'dispatch(Request)', { size: 11, anchor: 'middle', fill: GREEN, weight: 700 });
		b += node(R + 150, 196, 120, 44, '#e8f5ef', GREEN, 'module', '보일지 판정');
		b += arrow(R + 210, 146, R + 210, 192, GREEN, 'c-g');
		b += node(R, 266, 120, 44, tint.feature, BLUE, '앵커 Slot', '쓰는 화면 안 자리');
		b += node(R + 150, 266, 120, 44, '#e8f5ef', GREEN, 'CoachmarkView', '상태 없음');
		b += arrow(R + 122, 288, R + 146, 288, GREEN, 'c-g');
		b += `<line x1="300" x2="300" y1="74" y2="320" stroke="${C.grid}"/>`;
		b += text(16, H - 14, '11월 초 기준 · 마이그레이션용 메서드 1개는 홈 화면 조각까지 남긴다 · 골든마스터 테스트 단언은 그대로', { size: 11.5, fill: C.muted });
		out(dir + 'coachmark-before-after.svg',
			svg(W, H, '코치마크 — 전과 후', '전: 쓰는 쪽 파일 다섯 개가 코치마크의 show · dismiss · consume 같은 명령형 메서드를 10곳에서 부르고, 컴포넌트가 노출 판정을 다시 하고, Render(kind) 가 ViewModel 을 쥐고 직접 그렸다. 후: 쓰는 화면은 dispatch(Request) 한 경로로 요청만 보내고, 보일지는 module 이 판정하며, 그림은 쓰는 화면 안 앵커 Slot 에서 상태 없는 CoachmarkView 가 그린다. 마이그레이션용 메서드 1개는 홈 화면 조각까지 남는다.', b));
	}

	// 22. 제공 함수 하나
	{
		const H = 300;
		let b = `<defs>${marker('p-r', RED)}${marker('p-g', GREEN)}</defs>`;
		b += text(16, 30, '«한 번만 제공» → «제공 함수 하나»', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, 'Compose 루트가 여럿이라 «한 번» 은 지킬 수 없었다 · 루트와 제공 목록은 예시', { size: 12, fill: C.subtle });
		b += text(150, 84, '전 — 루트마다 따로 제공', { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		const roots = [['루트 A', 'A · B · C 제공'], ['루트 B', 'A · C 제공'], ['루트 C', 'B 제공']];
		roots.forEach(([n, s], i) => (b += node(30, 100 + i * 56, 240, 44, '#fdf0e8', ORANGE, n, s)));
		b += text(150, 282, '빠뜨려도 NoOp 이 조용히 아무것도 안 그림', { size: 11, anchor: 'middle', fill: RED, weight: 700 });
		const R = 320;
		b += text(R + 130, 84, '바꾼 규칙 — 모든 루트가 한 함수를 부름', { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		roots.forEach(([n], i) => {
			b += node(R, 100 + i * 56, 100, 44, tint.feature, BLUE, n, '');
			b += arrow(R + 102, 122 + i * 56, R + 146, 162 + i * 16, GREEN, 'p-g');
		});
		b += node(R + 150, 150, 110, 56, '#e8f5ef', GREEN, '제공 함수', 'app 이 가짐');
		b += text(R + 130, 282, '그 밖에서 제공하면 규칙 위반', { size: 11, anchor: 'middle', fill: C.muted });
		b += `<line x1="300" x2="300" y1="74" y2="290" stroke="${C.grid}"/>`;
		out(dir + 'provision-function.svg',
			svg(W, H, '한 번만 제공에서 제공 함수 하나로', '전: Compose 루트마다 공유 컴포넌트를 따로 제공해서, 한 루트에서 빠뜨려도 NoOp 기본값이 조용히 아무것도 그리지 않았다. 바꾼 규칙: 모든 루트가 app 이 가진 제공 함수 하나를 부르고, 그 밖에서 제공하면 규칙 위반이다.', b));
	}
}

// ── 23~25. 어드민 서버 아키텍처 — 계층 · 거꾸로 가던 의존 · 규칙이 들어온 순서 ─────────────
// 기준: 통합선 2026-11-08 판. 파일 수는 계층 가드의 판정 함수(layer_of)로 센 값(블로그 세션 · 원천 세션이 같은 값).
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af', RED = C.critical;
	const tint = { top: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8', core: '#fafafa' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const xmark = (cx, cy) =>
		`<circle cx="${cx}" cy="${cy}" r="9" fill="#fbeaea" stroke="${RED}" stroke-width="1.5"/>` + text(cx, cy + 4, '✕', { size: 11, anchor: 'middle', fill: RED, weight: 700 });
	const dir1 = 'src/content/blog/admin-server-architecture-1-one-way/';
	const dir2 = 'src/content/blog/admin-server-architecture-2-what-went-wrong/';
	const dir3 = 'src/content/blog/admin-server-architecture-3-how-we-moved/';

	// 23. 계층과 의존 방향
	{
		const H = 560;
		let b = `<defs>${marker('a-g', GREEN)}${marker('a-gray', GRAY)}</defs>`;
		b += text(16, 30, '어드민 서버의 계층', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '의존은 아래로만 · 괄호는 파일 수(자바 파일 1,418개 기준)', { size: 12, fill: C.subtle });
		const L = 16, LW = 340, LH = 70, GAP = 30;
		const rows = [
			['controller (442)', 'HTTP 입출력 · 요청 검증 · 요청 → 서비스 DTO 변환', 'top', GRAY],
			['service (524)', '업무 흐름 조율 · 트랜잭션 경계 · 엔티티 ↔ DTO', 'feature', BLUE],
			['repository (88)', 'JPA · QueryDSL 로 저장 · 조회', 'module', GREEN],
			['domain (138)', '엔티티 · 값 · 도메인 규칙', 'io', ORANGE],
		];
		const Y0 = 80;
		rows.forEach(([n, s, k, st], i) => {
			const y = Y0 + i * (LH + GAP);
			b += box(L, y, LW, LH, tint[k], st, { sw: 2 });
			b += text(L + 16, y + 28, n, { size: 14, fill: C.text, weight: 700 });
			b += text(L + 16, y + 50, s, { size: 11.5, fill: C.muted });
			if (i < rows.length - 1) b += arrow(L + LW / 2, y + LH + 2, L + LW / 2, y + LH + GAP - 3, GREEN, 'a-g');
		});
		// usecase 는 service 안
		const sy = Y0 + LH + GAP;
		b += box(L + 236, sy + 10, 92, 26, '#ffffff', BLUE, { rx: 13, sw: 1, dash: '4 3' });
		b += text(L + 282, sy + 27, 'usecase 포함', { size: 11, anchor: 'middle', fill: BLUE, weight: 700 });
		// client — service 와 같은 높이
		b += box(392, sy, 192, LH, tint.feature, BLUE, { dash: '6 4' });
		b += text(408, sy + 28, 'client (60)', { size: 14, fill: C.text, weight: 700 });
		b += text(408, sy + 50, '다른 서비스로 가는 어댑터', { size: 11.5, fill: C.muted });
		b += arrow(L + LW + 2, sy + LH / 2, 388, sy + LH / 2, GREEN, 'a-g');
		// exception 리프
		const ey = Y0 + 3 * (LH + GAP);
		// service → domain — 건너뛰어도 되는 길
		b += `<path d="M${L + LW + 1},${sy + LH - 12} H374 V${ey + 14} H${L + LW + 4}" fill="none" stroke="${GREEN}" stroke-width="1.8" marker-end="url(#a-g)"/>`;
		b += text(384, sy + LH + 62, 'service 는 domain 을', { size: 12, fill: C.muted });
		b += text(384, sy + LH + 78, '바로 써도 된다', { size: 12, fill: C.muted });
		b += box(392, ey, 192, LH, tint.core, GRAY, { dash: '4 3' });
		b += text(408, ey + 28, 'exception 리프 (59)', { size: 14, fill: C.text, weight: 700 });
		b += text(408, ey + 50, '계층을 부르지 않는 오류 코드', { size: 11.5, fill: C.muted });
		b += arrow(L + LW + 2, ey + LH / 2, 388, ey + LH / 2, GRAY, 'a-gray', '4 3');
		b += text(488, ey - 10, '모든 계층이 쓸 수 있다', { size: 11, anchor: 'middle', fill: C.muted });
		// 금지
		const ny = Y0 + 4 * (LH + GAP) - 4;
		const no = (y, s) => xmark(25, y - 4) + text(42, y, s, { size: 12, fill: C.text });
		b += no(ny + 6, '위로 가는 의존 — domain → service, client → controller 등');
		b += no(ny + 30, 'controller 가 repository · domain 을 바로 쓰기');
		b += text(16, ny + 56, '설정 · 보안 · 공통 유틸 등(107)은 계층 밖 — 가드가 검사하지 않아 리뷰로 본다', { size: 11.5, fill: C.muted });
		out(dir1 + 'layers.svg',
			svg(W, H, '어드민 서버의 계층', '자바 파일 1,418개 기준. controller(442) → service(524, usecase 포함) → repository(88) → domain(138) 순서로 아래로만 의존하고, service 는 domain 을 바로 써도 된다. client(60)는 다른 서비스로 가는 어댑터로 service 와 같은 레벨에 있고, exception 리프(59)는 오류 코드 · 예외로 모든 계층이 쓸 수 있지만 다른 계층을 부르지 않는다. 위로 가는 의존과 controller 가 repository · domain 을 바로 쓰는 것은 금지다. 설정 · 보안 · 공통 유틸 등 107개는 계층 밖이라 가드가 검사하지 않는다.', b));
	}

	// 24. 거꾸로 가던 의존 19건
	{
		const data = [
			['domain → service', 9, '조율 코드가 domain 에 있었다'],
			['domain → client', 6, '같은 조율 코드가 외부도 불렀다'],
			['service → controller', 3, '서비스 DTO 가 요청 클래스를 받았다'],
			['client → controller', 1, '외부로 보내는 응답이 화면 응답 클래스를 썼다'],
		];
		const H = 330, L = 168, max = 10, pw = 250;
		let b = text(16, 30, '거꾸로 가던 의존 19건 → 0', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '계층 규칙과 가드를 넣은 날 함께 정리 · 지금 가드 위반 0', { size: 12, fill: C.subtle });
		data.forEach(([n, v, why], i) => {
			const y = 80 + i * 52;
			b += text(L - 10, y + 17, n, { size: 12.5, anchor: 'end', fill: C.text, weight: 700 });
			const w = (v / max) * pw;
			b += `<rect x="${L}" y="${y}" width="${w}" height="24" rx="4" fill="${i < 2 ? ORANGE : BLUE}"/>`;
			b += text(L + w + 8, y + 17, `${v}건`, { size: 13, fill: C.text, weight: 700 });
			b += text(L, y + 42, why, { size: 11.5, fill: C.muted });
		});
		b += `<line x1="16" x2="${W - 16}" y1="292" y2="292" stroke="${C.grid}"/>`;
		b += text(16, 316, '같은 날 controller → domain 직접 참조 49곳도 정리 — 대부분 오류 코드 enum · 안 쓰는 import', { size: 11.5, fill: C.muted });
		out(dir2 + 'reverse-imports.svg',
			svg(W, H, '거꾸로 가던 의존 19건', '계층 규칙과 가드를 넣은 날 정리한 거꾸로 가던 의존 19건. domain → service 9건과 domain → client 6건은 domain 패키지에 있던 조율 코드 때문이었고, service → controller 3건은 서비스 DTO 가 controller 요청 클래스를 받아서, client → controller 1건은 외부로 보내는 응답이 화면 응답 클래스를 써서 생겼다. 지금 가드 위반은 0이다. 같은 날 controller 가 domain 을 바로 참조하던 49곳도 정리했는데 대부분 오류 코드 enum 과 안 쓰는 import 였다.', b));
	}

	// 25. AI 공동 작성 커밋과 규칙이 들어온 때
	{
		const data = [['6월', 17, ['코딩 규약']], ['7월', 2], ['8월', 13], ['9월', 2], ['10월', 76, ['규칙 문서', '첫 규칙 · 가드']], ['11월', 151, ['usecase 경계', '도메인 구조']], ['12월', 88, ['22일까지']]];
		const H = 380, L = 48, R = 16, T = 100, B = 44;
		const pw = W - L - R, ph = H - T - B, max = 200;
		const y = (v) => T + ph - (v / max) * ph;
		const step = pw / data.length, bw = step - 24;
		let b = text(16, 30, 'AI 공동 작성 커밋 — 달마다', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '2026년 · 커밋에 AI 공동 작성 표시가 있는 것만 · 표시 없는 AI 작업은 빠짐', { size: 12, fill: C.subtle });
		for (const g of [0, 60, 120]) {
			b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}" stroke-width="1"/>`;
			b += text(L - 6, y(g) + 4, String(g), { size: 12, anchor: 'end', fill: C.subtle });
		}
		data.forEach(([m, v, ev], i) => {
			const x = L + i * step + 12, cx = x + bw / 2;
			b += bar(x, y(v), bw, y(0) - y(v), ev ? C.s1 : '#86c9ad');
			b += text(cx, H - B + 18, m, { size: 12, anchor: 'middle', fill: C.subtle });
			const top = y(v) - 8 - (ev ? ev.length * 14 : 0);
			b += text(cx, top - 4, String(v), { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
			(ev ?? []).forEach((line, k) => (b += text(cx, top + 12 + k * 14, line, { size: 11.5, anchor: 'middle', fill: C.muted })));
		});
		out(dir3 + 'ai-commits.svg',
			svg(W, H, 'AI 공동 작성 커밋 — 달마다', '2026년 어드민 서버에서 AI 공동 작성 표시가 있는 커밋 수. 6월 17(첫 AI 커밋과 같은 날 코딩 규약 문서), 7월 2, 8월 13, 9월 2, 10월 76(규칙 문서 뼈대, 첫 규칙과 가드), 11월 151(usecase 경계, 도메인 구조 규칙), 12월 22일까지 88. 모두 349개이고, 표시 없는 AI 작업은 빠져 있다.', b));
	}
}

// ── 26~29. Business Flow 를 내 저장소에 — 세 층 · 여섯 단계 · 새 버전 받는 고리 · 단계별 졸업 수 ─────────────
// 원천: 공통 규칙 쪽 조사 회신(2026-11-12) · 단계별 충족 수 = 보급과 다시 측정(저장소 15곳 · 2026-11-25) — 블로그 세션이 다시 셈 일치.
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const tint = { top: '#f3f4f6', feature: '#eaf2fc', module: '#e8f5ef', io: '#fdf0e8' };
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const curve = (d, color, id, dash = '') =>
		`<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const node = (x, y, w, h, fill, stroke, name, sub, o = {}) =>
		box(x, y, w, h, fill, stroke, o) +
		text(x + w / 2, y + (sub ? 20 : 25), name, { size: 12.5, anchor: 'middle', fill: C.text, weight: 700 }) +
		(sub ? text(x + w / 2, y + 37, sub, { size: 10.5, anchor: 'middle', fill: C.muted }) : '');
	const dir = 'src/content/blog/business-flow-adoption-guide/';

	// 26. 세 층
	{
		const H = 430;
		let b = `<defs>${marker('t-g', GREEN)}${marker('t-o', ORANGE)}</defs>`;
		b += text(16, 30, '구조 하나, 내용은 저장소마다', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '위는 «무엇을 갖춰야 하나», 아래로 갈수록 «그 저장소의 내용»', { size: 12, fill: C.subtle });
		b += node(150, 74, 300, 52, tint.top, GRAY, '팀 전파용 구조', '어떤 항목이 있어야 하나 — 인터페이스');
		b += arrow(300, 128, 300, 150, GREEN, 't-g');
		b += node(150, 154, 300, 52, tint.module, GREEN, '공통 규칙', '항목마다 최소 기준 — 구조의 구현', { sw: 2 });
		const repos = ['앱', '웹', '서버', '인프라'];
		repos.forEach((r, i) => {
			const x = 24 + i * 142;
			b += curve(`M300,208 C300,240 ${x + 62},236 ${x + 62},262`, GREEN, 't-g');
			b += node(x, 266, 124, 52, tint.feature, BLUE, `${r} 규칙 문서`, '저장소의 내용 · 문장');
		});
		b += text(300, 246, '인스턴스', { size: 11, anchor: 'middle', fill: C.muted });
		// 새 버전 고리
		b += box(24, 340, 552, 72, '#fff7f1', ORANGE, { dash: '5 4' });
		b += text(40, 362, '새 버전을 받는 절차 (상시)', { size: 13, fill: C.text, weight: 700 });
		const steps = ['배포', '정리 문서', '요청', '수신', '대조', '개정', '심사', '머지 · 보고'];
		steps.forEach((s2, i) => {
			const x = 40 + i * 66;
			b += text(x + 26, 394, s2, { size: 11, anchor: 'middle', fill: C.muted });
			if (i < steps.length - 1) b += arrow(x + 50, 390, x + 62, 390, ORANGE, 't-o');
		});
		out(dir + 'three-layers.svg',
			svg(W, H, '구조 하나, 내용은 저장소마다', '맨 위 팀 전파용 구조(어떤 항목이 있어야 하나)를 공통 규칙이 구현하고(항목마다 최소 기준), 앱 · 웹 · 서버 · 인프라 저장소의 규칙 문서가 공통 규칙의 인스턴스가 되어 그 저장소의 내용과 문장을 채운다. 공통 규칙에 새 버전이 나오면 배포 → 정리 문서 → 요청 → 수신 → 대조 → 개정 → 심사 → 머지 · 보고 절차로 저장소에 들어간다.', b));
	}

	// 27. 여섯 단계
	{
		const H = 560;
		const steps = [
			['S0', '저장소를 파악한다', '빌드 · 테스트 실행 결과 · 못 하는 일', '규칙 문서 폴더 첫 커밋'],
			['S1', '머지 경로', '규칙 문서 머리 + 계층 표 · 통합 브랜치', '첫 결정 기록이 초록으로 머지'],
			['S2', 'Supervisor 세션', 'Supervisor 세션 · 티켓 · 명부', '왕복 1회 · 묵은 요청 0'],
			['S3', '현재 버전 받기', '현재 규칙 정리 문서로 한 번에', '인용 버전 = 현재 버전'],
			['S4', '첫 Subflow', '실제 일 하나 · 규칙마다 자동 검사', '계약 표 1행 · 대상 0 = 실패'],
			['S5', '첫 Business Flow', 'Subflow 를 묶어 끝까지 · 확인 지점 하나', 'Report · Supervisor 가 닫음 1회'],
		];
		let b = `<defs>${marker('s-g', GREEN)}</defs>`;
		b += text(16, 30, 'Business Flow 를 도입하는 여섯 단계', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '다음 단계는 앞 단계가 실제로 돌았다는 증거가 있을 때 연다', { size: 12, fill: C.subtle });
		b += text(200, 78, '할 일', { size: 11.5, fill: C.subtle, weight: 700 });
		b += text(404, 78, '완료 기준', { size: 11.5, fill: C.subtle, weight: 700 });
		steps.forEach(([id, name, todo, done], i) => {
			const y = 88 + i * 74;
			const col = i < 3 ? GRAY : i < 4 ? BLUE : GREEN;
			b += box(16, y, 568, 56, i % 2 ? '#ffffff' : '#fafafa', C.grid, { sw: 1 });
			b += `<circle cx="44" cy="${y + 28}" r="17" fill="${col}"/>` + text(44, y + 32, id, { size: 11.5, anchor: 'middle', fill: '#ffffff', weight: 700 });
			b += text(72, y + 33, name, { size: 13, fill: C.text, weight: 700 });
			b += text(200, y + 33, todo, { size: 11.5, fill: C.muted });
			b += text(404, y + 33, '✓ ' + done, { size: 11.5, fill: GREEN });
			if (i < steps.length - 1) b += arrow(44, y + 47, 44, y + 72, GREEN, 's-g');
		});
		b += text(16, H - 22, 'S0 ~ S2 운영 구성 · S3 공통 규칙 맞추기 · S4 ~ S5 실제 일 — 그 뒤(여러 작업 · 지표)는 필요가 생겼을 때만', { size: 11.5, fill: C.muted });
		out(dir + 'six-steps.svg',
			svg(W, H, 'Business Flow 를 도입하는 여섯 단계', 'S0 저장소를 파악한다(빌드 · 테스트 실행 결과 · 에이전트가 못 하는 일, 완료 기준: 규칙 문서 폴더 첫 커밋) → S1 머지 경로(규칙 문서 머리와 계층 표, 통합 브랜치, 완료 기준: 첫 결정 기록이 초록으로 머지) → S2 Supervisor 세션(티켓 · 명부, 완료 기준: 왕복 1회 · 묵은 요청 0) → S3 현재 버전 받기(완료 기준: 인용 버전이 현재 버전) → S4 첫 Subflow(실제 일 하나 · 규칙마다 자동 검사, 완료 기준: 계약 표 1행 · 대상 0 이면 실패) → S5 첫 Business Flow(완료 기준: Report · Supervisor 가 닫음 1회). 그 뒤 단계는 필요가 생겼을 때만 연다.', b));
	}

	// 28. 새 버전 받는 고리
	{
		const H = 360;
		let b = `<defs>${marker('r-o', ORANGE)}${marker('r-b', BLUE)}</defs>`;
		b += text(16, 30, '새 버전 하나가 저장소에 들어가는 아홉 단계', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '위 줄은 공통 규칙 쪽, 아래 줄은 저장소 쪽', { size: 12, fill: C.subtle });
		const top = [['0 배포', '바뀐 행동'], ['1 정리 문서', '현재 규칙 · 주의할 점'], ['2 요청', 'Supervisor 마다'], ['6 심사', '적합 · 조건부'], ['8 다시 확인', '통합 브랜치']];
		const bot = [['3 수신', '세 줄'], ['4 대조', '있다 · 일부 · 없다'], ['5 개정', '저장소 절차'], ['7 머지', '초록 · 보고']];
		b += box(16, 66, 568, 104, '#fff7f1', ORANGE, { dash: '5 4' });
		b += box(16, 222, 568, 108, tint.feature, BLUE, { dash: '5 4' });
		top.forEach(([n, s2], i) => (b += node(32 + i * 110, 96, 96, 50, '#ffffff', ORANGE, n, s2)));
		bot.forEach(([n, s2], i) => (b += node(87 + i * 120, 252, 100, 50, '#ffffff', BLUE, n, s2)));
		b += arrow(128, 121, 140, 121, ORANGE, 'r-o') + arrow(238, 121, 250, 121, ORANGE, 'r-o');
		b += curve('M298,148 C298,200 137,200 137,248', ORANGE, 'r-o');
		b += arrow(189, 277, 205, 277, BLUE, 'r-b') + arrow(309, 277, 325, 277, BLUE, 'r-b');
		b += curve('M377,250 C377,200 408,200 408,150', BLUE, 'r-b');
		b += curve('M420,150 C460,200 480,210 480,248', ORANGE, 'r-o');
		b += curve('M489,250 C500,200 518,200 518,150', BLUE, 'r-b');
		b += text(32, 88, '공통 규칙 쪽', { size: 11.5, fill: ORANGE, weight: 700 });
		b += text(32, 318, '저장소 쪽 (Supervisor · 규칙 개정 작업)', { size: 11.5, fill: BLUE, weight: 700 });
		b += text(16, H - 14, '최근 버전 하나: Supervisor 열다섯 개 모두 머지 · 저장소 한 곳과 왕복 최소 4번', { size: 11.5, fill: C.muted });
		out(dir + 'receive-loop.svg',
			svg(W, H, '새 버전 하나가 저장소에 들어가는 아홉 단계', '공통 규칙 쪽이 새 버전을 배포하고(0 · 바뀐 행동) 현재 규칙과 주의할 점을 정리 문서 한 장으로 묶어(1) 저장소 Supervisor 마다 위임한다(2). 저장소 쪽은 Supervisor 가 세 줄로 수신하고(3) 규칙 개정 작업이 항목마다 있다 · 일부 · 없다로 대조(4)하고 저장소 절차로 개정(5)한다. 공통 규칙 쪽이 심사(6)하면 저장소가 통합 브랜치에 초록으로 머지하고 보고(7)하며, 공통 규칙 쪽이 통합 브랜치에서 다시 확인한다(8). 최근 버전 하나는 Supervisor 열다섯 개가 모두 머지했고 저장소 한 곳과의 왕복은 최소 네 번이었다.', b));
	}

	// 29. 단계별 충족 수
	{
		const data = [['S0', '파악', 15], ['S1', '머지 경로', 12], ['S2', 'Supervisor', 9], ['S3', '현재 버전', 15], ['S4', '첫 Subflow', 8], ['S5', '첫 완료', 9]];
		const H = 340, L = 48, R = 16, T = 80, B = 56;
		const pw = W - L - R, ph = H - T - B, max = 15;
		const y = (v) => T + ph - (v / max) * ph;
		const step = pw / data.length, bw = step - 26;
		let b = text(16, 30, '단계마다 완료 기준을 충족한 저장소 수', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '저장소 15곳 · 2026-11-25 다시 측정 · 충족 = 그 단계의 «완료 기준» 이 실제로 있음', { size: 12, fill: C.subtle });
		for (const g of [0, 5, 10, 15]) {
			b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}" stroke-width="1"/>`;
			b += text(L - 6, y(g) + 4, String(g), { size: 12, anchor: 'end', fill: C.subtle });
		}
		data.forEach(([id, n, v], i) => {
			const x = L + i * step + 13, cx = x + bw / 2;
			b += bar(x, y(v), bw, y(0) - y(v), v >= 9 ? C.s1 : '#86c9ad');
			b += text(cx, y(v) - 8, String(v), { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
			b += text(cx, H - B + 18, id, { size: 12, anchor: 'middle', fill: C.text, weight: 700 });
			b += text(cx, H - B + 34, n, { size: 11, anchor: 'middle', fill: C.subtle });
		});
		out(dir + 'adoption-progress.svg',
			svg(W, H, '단계마다 완료 기준을 충족한 저장소 수', '저장소 15곳 기준 2026-11-25 다시 측정한 값. S0 저장소 파악 15, S1 머지 경로 12, S2 Supervisor 세션 9, S3 현재 버전 받기 15, S4 첫 Subflow 8, S5 첫 Business Flow 완료 9.', b));
	}
}

// ── 30~32. AI 가 일을 얼마나 하나 — 기능 개발 체크리스트 · 영역별 자동화율 · 월별 추이 ─────────────
// 원천: 백엔드 자동화 현황 보고 판 4.0(2026-11-23 · 웹 분리) 1 · 3 · 3-1 · 4-1 절 — 블로그 세션이 3 절 표로 다시 셈 일치(98 · 40 · 34 · 17 · 7).
{
	const GREEN = C.s1, BLUE = C.s2, GRAY = '#9ca3af';
	const dir = 'src/content/blog/backend-ax-automation-rate/';

	// 30. 기능 개발 체크리스트 11 행동
	{
		const rows = [
			['무엇을 만들지 · 고칠지 정하기', 0], ['일감을 쪼개 티켓으로 넘기기', 1], ['작업 · Supervisor 세션 열기', 0],
			['설계 문서(조사 · 구조 · 시나리오 · 계획)', 1], ['실행 직전 판정', 1], ['코드 쓰기 · 커밋', 1], ['테스트 쓰기 · 검사 돌리기', 1],
			['실환경 테스트', 1], ['리뷰', 1], ['진행 기록(티켓 · 작업 이력)', 1], ['결과가 목적과 맞나 판정', 0],
		];
		const RH = 32, Y0 = 82, H = Y0 + rows.length * RH + 48;
		let b = text(16, 30, '서버 기능 개발 — 행동 11 개', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '한 줄 = 사람이 하는 행동 하나 · 2026-11 기준', { size: 12, fill: C.subtle });
		rows.forEach(([n, auto], i) => {
			const y = Y0 + i * RH;
			b += `<rect x="16" y="${y}" width="568" height="${RH - 4}" rx="6" fill="${i % 2 ? '#ffffff' : '#fafafa'}"/>`;
			b += text(32, y + 19, n, { size: 12.5, fill: C.text });
			const col = auto ? GREEN : BLUE;
			b += `<rect x="470" y="${y + 5}" width="98" height="18" rx="9" fill="${auto ? '#e8f5ef' : '#eaf2fc'}" stroke="${col}"/>`;
			b += text(519, y + 18, auto ? '✓ 자동' : '사람', { size: 11.5, anchor: 'middle', fill: col, weight: 700 });
		});
		b += text(16, H - 18, '자동 8 ÷ 행동 11 = 73 % · 사람 셋 중 «정하기 · 판정» 은 규칙이 사람에게 둔 일', { size: 12, fill: C.muted });
		out(dir + 'feature-checklist.svg',
			svg(W, H, '서버 기능 개발 — 행동 11 개', '무엇을 만들지 정하기(사람) · 일감을 티켓으로 넘기기(자동) · 세션 열기(사람) · 설계 문서(자동) · 실행 직전 판정(자동) · 코드 쓰기 · 커밋(자동) · 테스트 쓰기 · 검사(자동) · 실환경 테스트(자동) · 리뷰(자동) · 진행 기록(자동) · 결과가 목적과 맞나 판정(사람). 자동 8 ÷ 11 = 73 %.', b));
	}

	// 31. 영역별 자동화율 + 최대
	{
		const data = [['서버 로직', 58, 70], ['CI/CD', 45, 64], ['인프라', 19, 42], ['직무 전체', 41, 58]];
		const H = 290, L = 110, T = 80, RH = 44, pw = 400;
		const x = (v) => L + (v / 100) * pw;
		let b = text(16, 30, '백엔드 직무 — 영역별 자동화율', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '진한 막대 = 자동 ÷ 행동 · 옅은 막대 = 확인 안 됨이 모두 자동일 때(최대)', { size: 12, fill: C.subtle });
		for (const g of [0, 25, 50, 75, 100]) {
			b += `<line x1="${x(g)}" x2="${x(g)}" y1="${T - 8}" y2="${T + data.length * RH}" stroke="${C.grid}"/>`;
			b += text(x(g), T + data.length * RH + 16, g + ' %', { size: 11, anchor: 'middle', fill: C.subtle });
		}
		data.forEach(([n, v, mx], i) => {
			const y = T + i * RH, last = i === data.length - 1;
			b += text(L - 10, y + 19, n, { size: 13, anchor: 'end', fill: C.text, weight: last ? 700 : 400 });
			b += `<rect x="${L}" y="${y + 4}" width="${x(mx) - L}" height="22" rx="4" fill="#cfe9dd"/>`;
			b += `<rect x="${L}" y="${y + 4}" width="${x(v) - L}" height="22" rx="4" fill="${last ? GREEN : '#2f9b72'}"/>`;
			b += text(x(mx) + 8, y + 20, `${v} %  (최대 ${mx} %)`, { size: 12, fill: C.text, weight: 700 });
		});
		out(dir + 'area-rates.svg',
			svg(W, H, '백엔드 직무 — 영역별 자동화율', '서버 로직 58 %(최대 70 %), CI/CD 45 %(64 %), 인프라 19 %(42 %), 직무 전체 41 %(58 %). 최대는 확인 안 된 행동이 모두 자동일 때의 값.', b));
	}

	// 32. 기능 개발 월별 추이
	{
		const data = [['6월', 0, ''], ['7월', 0, ''], ['8월', 18, '코드 · 설계'], ['9월', 27, '테스트 · 로컬 CI'], ['10월', 64, '티켓 · 판정 · 리뷰'], ['11월', 73, '실환경 테스트']];
		const H = 360, L = 48, R = 16, T = 80, B = 50;
		const pw = W - L - R, ph = H - T - B;
		const y = (v) => T + ph - (v / 100) * ph;
		const step = pw / data.length, bw = step - 24;
		let b = text(16, 30, '서버 기능 개발 — 달마다 자동화율', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '2026년 · 같은 11 행동 체크리스트 · 장치가 처음 생긴 달부터 자동으로 셈', { size: 12, fill: C.subtle });
		for (const g of [0, 25, 50, 75, 100]) {
			b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}"/>`;
			b += text(L - 6, y(g) + 4, g + '%', { size: 11, anchor: 'end', fill: C.subtle });
		}
		data.forEach(([m, v, ev], i) => {
			const bx = L + i * step + 12, cx = bx + bw / 2;
			if (v > 0) b += bar(bx, y(v), bw, y(0) - y(v), C.s1);
			b += text(cx, y(v) - (ev ? 24 : 8), `${v} %`, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
			if (ev) b += text(cx, y(v) - 8, ev, { size: 10.5, anchor: 'middle', fill: C.muted });
			b += text(cx, H - B + 18, m, { size: 12, anchor: 'middle', fill: C.subtle });
		});
		out(dir + 'feature-trend.svg',
			svg(W, H, '서버 기능 개발 — 달마다 자동화율', '2026년 6월 0 %, 7월 0 %, 8월 18 %(코드 쓰기 · 설계 문서), 9월 27 %(테스트 · 로컬 CI), 10월 64 %(티켓 · 실행 직전 판정 · 리뷰), 11월 73 %(실환경 테스트).', b));
	}
}

// ── 33~34. 다른 팀에 Business Flow 를 전하는 법 — 두 경로 · 도입 단계와 구축 단계 ─────────────
// 원천: 팀용 템플릿 조사 회신(2026-11-25) · 시범 두 팀 정정(T-003337 · 2026-11-25) · 단계 대응은 템플릿의 단계 문서 기준. 글자는 본문과 같은 말(사용자 용어 결정 2026-11-25 · T-003314).
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const box = (x, y, w, h, fill, stroke, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${fill}" stroke="${stroke}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const node = (x, y, w, h, fill, stroke, name, sub, o = {}) =>
		box(x, y, w, h, fill, stroke, o) +
		text(x + w / 2, y + (sub ? 22 : 28), name, { size: 13, anchor: 'middle', fill: C.text, weight: 700 }) +
		(sub ? text(x + w / 2, y + 40, sub, { size: 11.5, anchor: 'middle', fill: C.muted }) : '');
	const dir = 'src/content/blog/team-harness-propagation/';

	// 33. 두 경로
	{
		const H = 420;
		let b = `<defs>${marker('p-g', GREEN)}${marker('p-o', ORANGE)}</defs>`;
		b += text(16, 30, '팀용 템플릿과 두 경로', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '위는 «무엇을 갖춰야 하나», 아래로 갈수록 «그 저장소의 내용»', { size: 12, fill: C.subtle });
		b += node(150, 74, 300, 56, '#f3f4f6', GRAY, '팀용 템플릿(구조)', '고유 내용을 빼고 구조만 남김');
		b += node(24, 200, 250, 56, '#e8f5ef', GREEN, '원본', '우리 팀이 실제로 쓰는 규칙', { sw: 2 });
		b += node(326, 200, 250, 56, '#fdf0e8', ORANGE, '다른 팀(기획 · 디자인)', '템플릿을 시범으로 받아 써 봄', { sw: 2 });
		b += node(24, 310, 250, 50, '#eaf2fc', BLUE, '저장소가 채운 내용', '저장소마다 규칙 문서');
		b += node(326, 310, 250, 50, '#fafafa', GRAY, '저장소가 채운 내용', '지금은 원본에서 직접 받은 규칙');
		b += `<line x1="149" y1="258" x2="149" y2="308" stroke="${GRAY}" stroke-width="1.5"/>`;
		b += `<line x1="451" y1="258" x2="451" y2="308" stroke="${GRAY}" stroke-width="1.5"/>`;
		// 반영 경로
		b += arrow(170, 198, 170, 132, GREEN, 'p-g');
		b += text(160, 170, '반영 · 여러 번 돎', { size: 12, anchor: 'end', fill: GREEN, weight: 700 });
		b += arrow(360, 198, 360, 132, ORANGE, 'p-o');
		b += text(352, 170, '피드백 반영', { size: 12, anchor: 'end', fill: ORANGE, weight: 700 });
		// 배포 경로
		b += arrow(430, 132, 430, 198, ORANGE, 'p-o');
		b += text(440, 170, '시범으로 받음', { size: 12, fill: ORANGE, weight: 700 });
		b += text(16, H - 36, '두 팀의 피드백으로 템플릿의 저장소 종류 · 도입 단계를 다시 짰다', { size: 11.5, fill: C.muted });
		b += text(16, H - 16, '지금 두 팀의 저장소는 원본에서 직접 받은 규칙을 쓴다 — 템플릿의 새 버전으로 운영하는 팀은 아직 없다', { size: 11.5, fill: C.muted });
		out(dir + 'two-paths.svg',
			svg(W, H, '팀용 템플릿과 두 경로', '맨 위 팀용 템플릿(우리 팀 고유 내용을 빼고 구조만 남긴 것). 그 아래 왼쪽은 원본(우리 팀이 실제로 쓰는 규칙)이고 오른쪽은 템플릿을 시범으로 받아 써 본 같은 조직의 다른 두 팀(기획 · 디자인)이며, 각각 아래에 저장소가 채운 내용이 있다. 원본에서 템플릿으로 반영하는 경로는 여러 번 돌았고, 두 팀의 시범 피드백도 템플릿에 반영됐다. 지금 두 팀의 저장소는 원본에서 직접 받은 규칙을 쓴다.', b));
	}

	// 34. 도입 단계와 구축 단계의 맞물림
	{
		const rows = [
			['S0 ~ S1', '저장소 파악 · 머지 경로', 'H0 점검 · H1 규칙 채택 · H2 개정 번호 발급'],
			['S2', 'Supervisor 세션', 'H3 요청 수신 · 응답 보장'],
			['S3', '현재 버전 한 번에 받기', 'H4 티켓은 증거로만 닫기'],
			['S4', '규칙과 자동 검사 함께 두기', 'H1 (새 가드는 H5 도구 만들기)'],
			['S5 ~ S8', 'Business Flow 완료 ~ Supervisor 운영', 'H6 Supervisor 연결'],
			['S9', '운영 지표', 'H9 Flow 진단 지표'],
			['상시 절차', '새 버전 받기', 'H8 새 규칙 배포 경로 (H7 담당 세션)'],
		];
		const H = 130 + rows.length * 50;
		let b = `<defs>${marker('l-g', GREEN)}</defs>`;
		b += text(16, 30, '도입 단계와 구축 단계는 맞물려 갑니다', { size: 18, fill: C.text, weight: 700 });
		b += text(16, 50, '저장소가 도입 단계를 하나 올라가려면 오른쪽 구축 단계가 먼저 갖춰져 있어야 한다', { size: 12, fill: C.subtle });
		b += text(32, 82, '도입 단계(저장소)', { size: 12, fill: BLUE, weight: 700 });
		b += text(350, 82, '먼저 갖춰야 할 구축 단계(공통 규칙 쪽)', { size: 12, fill: GREEN, weight: 700 });
		rows.forEach(([id, name, h], i) => {
			const y = 94 + i * 50;
			b += box(16, y, 568, 42, i % 2 ? '#ffffff' : '#fafafa', C.grid, { sw: 1 });
			b += text(30, y + 26, id, { size: 12.5, fill: BLUE, weight: 700 });
			b += text(108, y + 26, name, { size: 12, fill: C.text });
			b += arrow(318, y + 21, 340, y + 21, GREEN, 'l-g');
			b += text(350, y + 26, h, { size: 12, fill: C.text });
		});
		b += text(16, H - 16, '사람이 한 명뿐인 팀이 S5 까지 가는 데 필요한 구축 단계: H0 · H1 · H2 · H3 · H4 · H6', { size: 11.5, fill: C.muted });
		out(dir + 'two-ladders.svg',
			svg(W, H, '도입 단계와 구축 단계는 맞물려 갑니다', '저장소의 도입 단계 S0~S1(저장소 파악 · 머지 경로)은 공통 규칙 쪽 구축 단계 H0 점검 · H1 규칙 채택 · H2 개정 번호 발급이, S2(Supervisor 세션)는 H3 요청 수신과 응답 보장이, S3(현재 버전 받기)는 H4 티켓이, S4(규칙과 자동 검사)는 H1(새 가드는 H5)이, S5~S8(Business Flow 완료 ~ Supervisor 운영)은 H6 Supervisor 연결이, S9(운영 지표)는 H9가, 상시 절차(새 버전 받기)는 H8과 H7이 먼저 받쳐 준다. 사람이 한 명뿐인 팀이 S5까지 가는 데 필요한 구축 단계는 H0 H1 H2 H3 H4 H6.', b));
	}
}

// ── 35~37. 에이전트를 늘리면 무엇이 먼저 막히나 — 대기 시간 · 티켓 시스템 · 로컬 CI ─────────────
// 원천: 로컬 CI 결과 기록(2026-11-18 18시 ~ 25일 18시 · 빌드·테스트를 실행한 CI 요청 241건) · 구조는 도구 조사 회신(2026-11-25).
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const arrow = (x1, y1, x2, y2, color, id, dash = '') =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
	const node = (x, y, w, h, fill, stroke, name, sub) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>` +
		text(x + w / 2, y + 23, name, { size: 13, anchor: 'middle', fill: C.text, weight: 700 }) +
		text(x + w / 2, y + 42, sub, { size: 12, anchor: 'middle', fill: C.muted });
	const dir = 'src/content/blog/agent-bottlenecks/';

	// 35. 대기 시간
	{
		const rows = [
			['제출 → 첫 번째 빌드 · 테스트 시작', 37, 2968],
			['첫 번째 빌드 · 테스트 실행', 79, 351],
		];
		const H = 270, L = 16, max = 2968, w = (v) => Math.max(2, (v / max) * 440);
		let b = text(L, 30, '절반은 37초 안에 시작하고, 약 30%는 10분 이상 기다렸습니다', { size: 17, fill: C.text, weight: 700 });
		b += text(L, 50, '2026년 11월 18일 18시 ~ 25일 18시 · CI 요청 241건 · 단위 초', { size: 12, fill: C.subtle });
		rows.forEach(([name, med, p90], i) => {
			const y = 84 + i * 90;
			b += text(L, y, name, { size: 13, fill: C.text, weight: 700 });
			b += `<rect x="${L}" y="${y + 10}" width="${w(med)}" height="18" fill="${C.s1}"/>`;
			b += text(L + w(med) + 8, y + 24, `중앙값 ${med.toLocaleString('en-US')}초`, { size: 12 });
			b += `<rect x="${L}" y="${y + 34}" width="${w(p90)}" height="18" fill="${C.s3}"/>`;
			b += text(L + w(p90) + 8, y + 48, `p90 ${p90.toLocaleString('en-US')}초`, { size: 12 });
		});
		b += text(L, H - 12, '대기에는 앞 CI 요청 · 빌드 차례 · 머지 시간과, 사람이 멈춰 둔 시간이 섞여 있을 수 있습니다', { size: 12, fill: C.muted });
		out(dir + 'wait-time.svg', svg(W, H, '로컬 CI 대기 시간', '빌드 · 테스트를 실행한 CI 요청 241건. 제출부터 첫 번째 빌드 · 테스트 시작까지 중앙값 37초, p90 2,968초. 첫 번째 빌드 · 테스트 실행은 중앙값 79초, p90 351초.', b));
	}

	// 36. 티켓 시스템
	{
		const H = 340;
		let b = `<defs>${marker('t-b', BLUE)}${marker('t-g', GREEN)}${marker('t-x', GRAY)}</defs>`;
		b += text(16, 30, '티켓 시스템 — 요청은 기록하고, 받는 세션에 알립니다', { size: 17, fill: C.text, weight: 700 });
		b += node(16, 70, 150, 58, '#eaf2fc', BLUE, '세션 A', '티켓 열기 · 완료');
		b += node(225, 70, 150, 58, '#e8f5ef', GREEN, '쓰기를 전담하는 프로세스', '명령을 차례로 처리');
		b += node(434, 70, 150, 58, '#eaf2fc', BLUE, '세션 B', '백그라운드로 구독');
		b += node(120, 210, 165, 58, '#f3f4f6', GRAY, '이벤트 로그', '순서대로 번호를 붙임');
		b += node(315, 210, 165, 58, '#f3f4f6', GRAY, '세션 목록', '누가 받을지 확인');
		b += arrow(166, 99, 223, 99, BLUE, 't-b') + text(195, 88, '명령', { size: 12, anchor: 'middle', fill: BLUE });
		b += arrow(375, 99, 432, 99, GREEN, 't-g') + text(404, 88, '알림', { size: 12, anchor: 'middle', fill: GREEN });
		b += arrow(265, 128, 215, 208, GRAY, 't-x');
		b += arrow(335, 128, 385, 208, GRAY, 't-x');
		b += text(16, H - 36, '구독 명령은 이벤트를 받으면 끝나고, 명령이 끝났다는 알림을 받은 세션이 다시 시작합니다', { size: 12 });
		b += text(16, H - 16, '구독하지 않던 세션이 받을 이벤트는 쌓여 있다가 다시 구독할 때 전달됩니다', { size: 12 });
		out(dir + 'ticket-system.svg', svg(W, H, '티켓 시스템 구조', '세션 A 의 명령을 쓰기를 전담하는 프로세스 하나가 차례로 처리해 이벤트 로그에 쌓고, 세션 목록에서 받는 세션을 찾아 구독 중인 세션 B 에 알림을 보낸다. 구독하지 않던 세션이 받을 이벤트는 쌓여 있다가 다시 구독할 때 전달된다.', b));
	}

	// 37. 로컬 CI
	{
		const H = 400;
		let b = `<defs>${marker('c-g', GREEN)}${marker('c-o', ORANGE)}${marker('c-b', BLUE)}</defs>`;
		b += text(16, 30, '로컬 CI — 머지와 빌드를 차례로 처리합니다', { size: 17, fill: C.text, weight: 700 });
		b += node(16, 64, 165, 58, '#eaf2fc', BLUE, '작업 세션', '브랜치를 제출');
		b += node(217, 64, 165, 58, '#f3f4f6', GRAY, '큐', '차례로 꺼냄');
		b += node(418, 64, 166, 58, '#f3f4f6', GRAY, '임시 머지', '통합 브랜치 위에서');
		b += node(418, 190, 166, 58, '#e8f5ef', GREEN, '빌드 · 테스트 · 규칙 검사', '동시에 기본 2개까지');
		b += node(217, 190, 165, 58, '#e8f5ef', GREEN, '통합 브랜치에 반영', '통과했을 때만');
		b += node(16, 190, 165, 58, '#e8f5ef', GREEN, '실행 · 설치', '로컬 서버 · 기기');
		b += node(318, 305, 266, 58, '#fdf0e8', ORANGE, '제출한 세션에 알림', '통합 브랜치는 그대로 둠');
		b += arrow(181, 93, 215, 93, BLUE, 'c-b') + arrow(382, 93, 416, 93, BLUE, 'c-b');
		b += arrow(501, 122, 501, 188, BLUE, 'c-b');
		b += arrow(418, 219, 384, 219, GREEN, 'c-g') + arrow(217, 219, 183, 219, GREEN, 'c-g');
		b += text(401, 182, '통과', { size: 12, anchor: 'middle', fill: GREEN });
		b += arrow(501, 248, 501, 303, ORANGE, 'c-o') + text(510, 280, '실패', { size: 12, fill: ORANGE });
		b += text(16, H - 12, '임시 머지에서 충돌한 CI 요청은 빼서 제출한 세션에 알리고, 나머지는 계속 진행합니다', { size: 12 });
		out(dir + 'local-ci.svg', svg(W, H, '로컬 CI 구조', '작업 세션이 브랜치를 제출하면 큐에 쌓이고, 통합 브랜치 위에 임시로 머지해 빌드 · 테스트 · 규칙 검사를 한다(노트북 한 대에서 동시에 기본 2개까지). 통과하면 통합 브랜치에 반영하고 로컬 서버를 실행하거나 기기에 설치한다. 실패하거나 충돌하면 통합 브랜치는 그대로 두고 제출한 세션에 알린다.', b));
	}
}

// ── where-to-cut — 통찰이 필요한 자리 (일반 예시 · 숫자 없음) ─────────
{
	const BLUE = C.s2, GREEN = C.s1, ORANGE = C.s3, GRAY = '#9ca3af';
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
	const arrow = (x1, y1, x2, y2, color, id) =>
		`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.5" marker-end="url(#${id})"/>`;
	const node = (x, y, w, h, fill, stroke, name, sub, dash = '') =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` +
		text(x + w / 2, y + 23, name, { size: 13, anchor: 'middle', fill: C.text, weight: 700 }) +
		(sub ? text(x + w / 2, y + 42, sub, { size: 12, anchor: 'middle', fill: C.muted }) : '');
	const dir = 'src/content/blog/where-to-cut/';

	// 40. 주문에도 재고에도 들어갈 수 있는 로직 — 어디에 넣어도 말이 됨 · 양쪽에 따로 생김 · 한쪽만 고치면 어긋남
	{
		const PH = 170;
		const P3 = PH + 22;
		const H = 64 + (PH + 12) * 2 + P3 + 16;
		let b = `<defs>${marker('w-s', GRAY)}</defs>`;
		b += text(16, 30, '주문에도 재고에도 들어갈 수 있는 로직', { size: 17, fill: C.text, weight: 700 });
		b += text(16, 50, '설명을 위한 예시 · 위에서 아래로 시간이 지납니다 · 초록 상자는 같은 로직입니다', { size: 12, fill: C.subtle });
		const panel = (y, title, h = PH) =>
			`<rect x="12" y="${y}" width="576" height="${h}" rx="10" fill="#ffffff" stroke="#e5e7eb" stroke-width="1"/>` +
			text(28, y + 24, title, { size: 13, fill: C.text, weight: 700 });
		// 경계 — 이름표가 붙은 큰 테두리 (세 단계 내내 같은 색 · 실선)
		const OX = 28, SX = 392, FW = 180, FH = 112;
		const frame = (x, y, label, color) =>
			`<rect x="${x}" y="${y}" width="${FW}" height="${FH}" rx="8" fill="none" stroke="${color}" stroke-width="1.8"/>` +
			text(x + 12, y + 19, label, { size: 13, fill: color, weight: 700 });
		const ORDER = ['#eaf2fc', BLUE], STOCK = ['#fdf1e6', ORANGE], HOLD = ['#e8f5ef', GREEN];
		const box = (x, y, w, lines, [fill, stroke], sub) => {
			const h = lines.length > 1 ? 44 : 28;
			let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
			s += text(x + w / 2, y + 19, lines[0], { size: 12, anchor: 'middle', fill: C.text, weight: lines.length > 1 ? 700 : 400 });
			if (lines[1]) s += text(x + w / 2, y + 36, lines[1], { size: 12, anchor: 'middle', fill: sub || C.text, weight: sub ? 700 : 400 });
			return s;
		};
		const BW = 156, bx = (fx) => fx + (FW - BW) / 2;
		// ① 어디에 넣어도 말이 됩니다
		{
			const y = 64, f = y + 40;
			b += panel(y, '① 어디에 넣어도 말이 됩니다');
			b += frame(OX, f, '주문', BLUE) + frame(SX, f, '재고', ORANGE);
			b += box(bx(OX), f + 30, BW, ['주문 받기'], ORDER) + box(bx(SX), f + 30, BW, ['남은 수량'], STOCK);
			b += box(238, f + 34, 124, ['물건 잡아 두기', '결제 전까지 10분'], HOLD);
			// 양쪽 어디로든 갈 수 있다 — 점선 화살표 하나씩
			const dash = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#w-s)"/>`;
			// 수평 · 머리 끝이 테두리(두께 1.8) 바깥 4px 앞에서 멈춤 — 머리는 선 끝에서 약 1px 더 나감
			b += dash(233, f + 56, OX + FW + 6, f + 56) + dash(367, f + 56, SX - 6, f + 56);
		}
		// ② 정하지 않으면 양쪽에 따로 생깁니다
		{
			const y = 64 + PH + 12, f = y + 40;
			b += panel(y, '② 정하지 않으면 양쪽에 따로 생깁니다');
			b += frame(OX, f, '주문', BLUE) + frame(SX, f, '재고', ORANGE);
			b += box(bx(OX), f + 28, BW, ['주문 받기'], ORDER) + box(bx(OX), f + 64, BW, ['물건 잡아 두기 · 10분'], HOLD);
			b += box(bx(SX), f + 28, BW, ['남은 수량'], STOCK) + box(bx(SX), f + 64, BW, ['물건 잡아 두기 · 10분'], HOLD);
		}
		// ③ 한쪽만 고치면 어긋납니다
		{
			const y = 64 + (PH + 12) * 2, f = y + 40;
			b += panel(y, '③ 한쪽만 고치면 어긋납니다', P3);
			b += frame(OX, f, '주문', BLUE) + frame(SX, f, '재고', ORANGE);
			b += box(bx(OX), f + 28, BW, ['주문 받기'], ORDER) + box(bx(OX), f + 62, BW, ['물건 잡아 두기', '30분으로 고침'], HOLD, GREEN);
			b += box(bx(SX), f + 28, BW, ['남은 수량'], STOCK) + box(bx(SX), f + 62, BW, ['물건 잡아 두기', '아직 10분'], HOLD, C.critical);
			b += text(300, f + 92, '≠', { size: 22, anchor: 'middle', fill: C.critical, weight: 700 });
			b += text(28, f + FH + 24, '10분 뒤 재고가 물건을 풀어, 손님이 결제하는 사이 다른 손님이 사 갑니다', { size: 12, fill: C.critical, weight: 700 });
		}
		out(dir + 'scattered.svg', svg(W, H, '주문에도 재고에도 들어갈 수 있는 로직', '설명을 위한 예시. 결제 전까지 10분 동안 물건이 다른 사람에게 팔리지 않게 잡아 두는 로직은 주문 쪽에 넣어도, 재고 쪽에 넣어도 말이 된다. 어디에 둘지 정하지 않으면 주문과 재고 양쪽에 같은 로직이 따로 생긴다. 그중 주문 쪽만 30분으로 고치면 재고 쪽은 아직 10분이라, 10분 뒤 재고가 물건을 풀어 손님이 결제하는 사이 다른 손님이 사 간다.', b));
	}

	// 38. 문구 하나를 넣을 수 있는 자리 — 장면 · 끊는 자리 · 갈림
	{
		const H = 560;
		const RED = C.critical;
		let b = `<defs>${marker('w-x', GRAY)}</defs>`;
		b += text(16, 30, '«생각하는 중» 문구 하나, 어디에 둘까', { size: 17, fill: C.text, weight: 700 });
		b += text(16, 50, '설명을 위한 예시 · 답이 만들어지는 동안 앱 화면에 이 문구가 보입니다', { size: 12, fill: C.subtle });
		// 말풍선 — 앱 화면에 보이는 문구
		b += `<rect x="22" y="66" width="120" height="28" rx="14" fill="#ffffff" stroke="${C.text}" stroke-width="1.2"/>`;
		b += `<path d="M58,94 L66,104 L72,94" fill="#ffffff" stroke="${C.text}" stroke-width="1.2"/>`;
		b += `<line x1="59" y1="94" x2="71" y2="94" stroke="#ffffff" stroke-width="2"/>`;
		b += text(82, 85, '생각하는 중…', { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		// 앱 · 서버 묶음
		b += `<rect x="12" y="112" width="330" height="104" rx="10" fill="none" stroke="${BLUE}" stroke-width="1"/>`;
		b += text(24, 130, '앱', { size: 13, fill: BLUE, weight: 700 });
		b += `<rect x="358" y="112" width="230" height="104" rx="10" fill="none" stroke="${ORANGE}" stroke-width="1"/>`;
		b += text(370, 130, '서버', { size: 13, fill: ORANGE, weight: 700 });
		// 칸 폭 86 · 칸 사이 28 — 화살표(머리 10.5px)가 칸 사이에 통째로 들어간다. 서버 첫 칸은 묶음 테두리(358)와 사이에도 머리 자리를 둔다
		const BW = 86, BX = [20, 134, 248, 376, 490];
		const box = (x, name, l1, l2, pick) => {
			const y = 140, w = BW, h = 66;
			b += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${pick ? '#e8f5ef' : '#ffffff'}" stroke="${pick ? GREEN : GRAY}" stroke-width="1.5"${pick ? '' : ' stroke-dasharray="5 4"'}/>`;
			b += text(x + w / 2, y + 22, name, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
			b += text(x + w / 2, y + 41, l1, { size: 12, anchor: 'middle', fill: C.muted });
			b += text(x + w / 2, y + 57, l2, { size: 12, anchor: 'middle', fill: C.muted });
		};
		box(BX[0], '화면', '코드에', '문구를 적는다');
		box(BX[1], '화면 상태', '«기다리는 중»', '상태를 본다', true);
		box(BX[2], '서버 통신', '받은 문구를', '그대로 쓴다');
		box(BX[3], '대화 흐름', '단계마다', '문구를 보낸다', true);
		box(BX[4], '모델 호출', '응답에', '문구를 끼운다');
		for (let i = 1; i < BX.length; i++) b += arrow(BX[i - 1] + BW + 3, 173, BX[i] - 4, 173, GRAY, 'w-x');
		// 끊는 자리 — 앱과 서버 사이 굵은 선
		b += `<line x1="350" y1="100" x2="350" y2="228" stroke="${GREEN}" stroke-width="4"/>`;
		b += text(350, 92, '끊는 자리의 예', { size: 12, anchor: 'middle', fill: GREEN, weight: 700 });
		b += text(16, 244, '앱은 «기다리는 중» 이라는 상태를 알고,', { size: 13, fill: GREEN, weight: 700 });
		b += text(358, 244, '서버는 그때 보여 줄 문구를 정합니다', { size: 13, fill: GREEN, weight: 700 });
		b += text(16, 262, '점선은 문구를 넣을 수 있는 다른 후보입니다. 어디에 넣어도 지금은 동작합니다.', { size: 12, fill: C.subtle });
		// 갈림 — 다음에 바꿀 때 드러나는 차이
		b += text(16, 298, '차이는 다음에 바꿀 때 드러납니다', { size: 14, fill: C.text, weight: 700 });
		const cx = [16, 170, 370];
		b += `<rect x="12" y="308" width="576" height="26" rx="4" fill="#f3f4f6"/>`;
		b += text(cx[0] + 4, 326, '문구를 넣은 자리', { size: 12, fill: C.muted, weight: 700 });
		b += text(cx[1], 326, '장점', { size: 12, fill: GREEN, weight: 700 });
		b += text(cx[2], 326, '단점', { size: 12, fill: RED, weight: 700 });
		const row = (y, place, good, bad) => {
			b += text(cx[0] + 4, y, place[0], { size: 13, fill: C.text, weight: 700 });
			if (place[1]) b += text(cx[0] + 4, y + 18, place[1], { size: 12, fill: C.muted });
			good.forEach((t, i) => { b += text(cx[1], y + i * 18, t, { size: 12, fill: C.text }); });
			bad.forEach((t, i) => { b += text(cx[2], y + i * 18, t, { size: 12, fill: C.text }); });
			b += `<line x1="12" y1="${y + 32}" x2="588" y2="${y + 32}" stroke="#e5e7eb" stroke-width="1"/>`;
		};
		row(356, ['화면 코드에 바로', '(앱 · 화면)'], ['지금은 가장 빠르다'], ['다른 화면에서 쓰려면', '복사해야 한다']);
		row(408, ['서버가 문구를 보내면', '(서버)'], ['앱 업데이트 없이', '문구를 바꿀 수 있다'], ['앱이 «기다리는 중» 상태까지', '서버 응답에 의존한다']);
		// 다음에 올 수 있는 변경
		b += `<rect x="12" y="462" width="576" height="74" rx="8" fill="#eaf2fc" stroke="${BLUE}" stroke-width="1"/>`;
		b += text(28, 484, '다음에 올 수 있는 변경', { size: 13, fill: BLUE, weight: 700 });
		b += text(28, 504, '답의 단계마다 다른 문구 · 다른 화면에서도 같은 문구 · 앱 업데이트 없이 문구만 바꾸기', { size: 12, fill: C.text });
		b += text(28, 524, '어떤 변경이 올지에 따라 맞는 자리가 다릅니다', { size: 12, fill: C.text, weight: 700 });
		out(dir + 'cut-point.svg', svg(W, H, '«생각하는 중» 문구 하나를 넣을 수 있는 자리', '설명을 위한 예시. 사용자가 말을 걸면 서버가 AI 모델을 불러 답을 만들고, 그동안 앱 화면에 «생각하는 중» 문구가 보인다. 문구를 넣을 수 있는 후보는 앱의 화면 · 화면 상태 · 서버 통신, 서버의 대화 흐름 · 모델 호출이다. 끊는 자리의 예로, 앱과 서버 사이에서 끊어 «기다리는 중» 이라는 상태는 앱이 알고 그때 보여 줄 문구는 서버가 정한다. 화면 코드에 바로 적으면 지금은 가장 빠르지만 다른 화면에서 쓰려면 복사해야 한다. 서버가 문구를 보내면 앱 업데이트 없이 바꿀 수 있지만 앱이 «기다리는 중» 상태까지 서버 응답에 의존한다. 답의 단계마다 다른 문구, 다른 화면에서도 같은 문구, 앱 업데이트 없이 문구만 바꾸기처럼 어떤 변경이 올지에 따라 맞는 자리가 다르다.', b));
	}

	// 39. 세 가지가 맡는 일
	{
		const H = 396;
		let b = `<defs>${marker('w-g', GREEN)}</defs>`;
		b += text(16, 30, '맡는 일은 저마다 다릅니다', { size: 17, fill: C.text, weight: 700 });
		b += node(16, 56, 180, 76, '#eaf2fc', BLUE, '컨텍스트 엔지니어링', '지금 이 일에 필요한 것을');
		b += text(106, 120, '컨텍스트 창에 넣습니다', { size: 12, anchor: 'middle', fill: C.muted });
		b += node(210, 56, 180, 76, '#eaf2fc', BLUE, '세컨드 브레인', '문서의 자리 · 이름으로');
		b += text(300, 120, '역할을 알 수 있게 둡니다', { size: 12, anchor: 'middle', fill: C.muted });
		b += node(404, 56, 180, 76, '#eaf2fc', BLUE, '하네스 엔지니어링', '언제 넣을지 · 쓸 도구를');
		b += text(494, 120, '정합니다', { size: 12, anchor: 'middle', fill: C.muted });
		b += node(110, 196, 380, 58, '#f3f4f6', GRAY, '기준 — 코드와 기준 문서', '이력을 함께 쌓고 서로 대조합니다');
		b += node(110, 302, 380, 58, '#e8f5ef', GREEN, '사람 — 통찰이 필요한 판단', '어디서 끊을지 — 다음에 올 변경을 보고 내립니다');
		b += arrow(300, 302, 300, 258, GREEN, 'w-g');
		// 기준 상자 윗변 가운데에서 줄기가 올라가, 두 단 사이 가운데 높이에서 갈라져 세 상자로 들어간다
		b += `<path d="M300,196 V164 M106,164 H494" fill="none" stroke="${GREEN}" stroke-width="1.5"/>`;
		b += arrow(106, 164, 106, 136, GREEN, 'w-g') + arrow(300, 164, 300, 136, GREEN, 'w-g') + arrow(494, 164, 494, 136, GREEN, 'w-g');
		b += text(16, H - 12, '어느 하나만으로는 끝나지 않습니다', { size: 12 });
		out(dir + 'three-roles.svg', svg(W, H, '각각 맡는 일', '컨텍스트 엔지니어링은 지금 이 일에 필요한 것을 컨텍스트 창에, 세컨드 브레인은 문서의 자리와 이름을, 하네스 엔지니어링은 언제 넣을지와 쓸 도구를 맡는다. 그 아래에는 코드와 기준 문서라는 기준이 있고, 맨 아래에서 사람이 코드를 어디서 끊을지처럼 통찰이 필요한 판단을 내린다.', b));
	}
}

// ── ai-and-seniority — Remote Labor Index 최고 자동화율 (remotelabor.ai · 논문 2510.26787 · 2026-12-31 확인) ─────────
{
	// [표시, 2025-10-01 부터 지난 날수, %]
	const data = [
		['25.10', 29, 2.5],
		['25.11', 54, 3.8],
		['26.4', 204, 6.3],
		['26.6', 251, 15.8],
		['26.9', 356, 21.3],
		['26.11', 404, 41.3],
		['26.12', 446, 52.9],
	];
	const H = 340, L = 48, R = 28, T = 76, B = 64;
	const pw = W - L - R, ph = H - T - B, max = 60, days = 460;
	const y = (v) => T + ph - (v / max) * ph;
	const x = (d) => L + (d / days) * pw;
	let b = text(16, 28, '외주 프로젝트를 AI 가 끝까지 해낸 비율', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, 'Remote Labor Index · 그때 가장 잘한 모델 기준', { size: 12, fill: C.subtle });
	for (const g of [0, 20, 40, 60]) {
		b += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="${C.grid}" stroke-width="1"/>`;
		b += text(L - 6, y(g) + 4, `${g} %`, { size: 12, anchor: 'end', fill: C.subtle });
	}
	b += `<polyline points="${data.map(([, d, v]) => `${x(d).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${C.s1}" stroke-width="2" stroke-linejoin="round"/>`;
	data.forEach(([m, d, v], i) => {
		const cx = x(d).toFixed(1);
		b += `<circle cx="${cx}" cy="${y(v).toFixed(1)}" r="4.5" fill="${C.s1}" stroke="${C.surface}" stroke-width="2"/>`;
		// 앞의 두 점은 25일 차이라 값과 날짜를 양쪽으로 벌린다
		const dx = i === 0 ? -14 : i === 1 ? 14 : 0;
		b += text((x(d) + dx).toFixed(1), (y(v) - 12).toFixed(1), v, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		b += text((x(d) + dx).toFixed(1), H - B + 20, m, { size: 12, anchor: 'middle', fill: C.subtle });
	});
	b += text(16, H - 12, '연.월 · 게임 · 디자인 · 데이터 분석 등. 백엔드 개발은 빠져 있습니다', { size: 12, fill: C.subtle });
	out(
		'src/content/blog/ai-and-seniority/rli-trend.svg',
		svg(W, H, '외주 프로젝트를 AI 가 끝까지 해낸 비율', 'Remote Labor Index 최고 자동화율 꺾은선 그래프. 2025년 10월 2.5 %, 11월 3.8 %, 2026년 4월 6.3 %, 6월 15.8 %, 9월 21.3 %, 11월 41.3 %, 12월 52.9 %. 백엔드 개발은 빠져 있다.', b),
	);
}

// ── ai-harness — 지운 하네스의 구조와 한 턴의 흐름 (2026-04-28 흐름 문서 · 지우기 직전 코드 기준 · 빠져나간 곳은 2-25 · 6-05 기록) ─────────
{
	const H = 560, ORANGE = C.s3, RED = C.critical;
	const box = (x, y, w, h, o = {}) =>
		`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${o.fill ?? C.surface}" stroke="${o.stroke ?? '#9ca3af'}" stroke-width="${o.sw ?? 1.5}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
	const line = (d, color = C.muted, dash = false) =>
		`<path d="${d}" fill="none" stroke="${color}" stroke-width="1.5" marker-end="url(#h-${color === RED ? 'r' : 'm'})"${dash ? ' stroke-dasharray="4 3"' : ''}/>`;
	const marker = (id, color) =>
		`<marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${color}"/></marker>`;
	let b = `<defs>${marker('h-m', C.muted)}${marker('h-r', RED)}</defs>`;
	b += text(16, 28, '지운 하네스의 구조와 한 턴의 흐름', { size: 17, fill: C.text, weight: 700 });
	b += text(16, 48, '순서는 모두 코드가 정했습니다 · 주황 = AI 가 코드를 고치는 단계 · 점선 상자 = 빠져나간 곳', { size: 12, fill: C.subtle });
	// 구조: 사람 → 반복 실행기 → 한 턴 실행기 → 흐름 제어기
	const top = [
		[16, 96, '사람', ['«진행해줘»']],
		[140, 140, '반복 실행기', ['계속 · 재시도 · 멈춤']],
		[308, 128, '한 턴 실행기', ['실행하고 기록']],
		[464, 120, '상태 파일', ['지금 단계 · 파일']],
	];
	top.forEach(([x, w, t, sub], i) => {
		b += box(x, 68, w, 58, i === 3 ? { fill: '#f3f4f6' } : {});
		b += text(x + w / 2, 92, t, { size: 14, anchor: 'middle', fill: C.text, weight: 700 });
		b += text(x + w / 2, 112, sub[0], { size: 12, anchor: 'middle' });
	});
	b += line('M112,97 H138') + line('M280,97 H306') + line('M436,90 H462') + line('M464,105 H438');
	// 한 턴
	b += box(16, 158, 568, 346, { fill: '#fafafa', stroke: C.grid });
	b += text(30, 182, '한 턴', { size: 13, fill: C.text, weight: 700 });
	b += line('M372,126 V156') + line('M210,158 V128');
	b += text(220, 147, '끝나면 다음 턴', { size: 12 });
	const steps = [
		['1. 상태 파일에서 할 파일을 읽음', '다른 파일은 금지'],
		['2. 작업 지시서를 만듦', '규칙과 예시를 붙임'],
		['3. 코덱스가 파일을 고침', '시킨 파일 하나만'],
		['4. 빌드와 가드로 검사', '통과해야 다음으로'],
		['5. 완료로 적고 턴을 끝냄', '상태 파일을 고침'],
	];
	const X = 46, BW = 252, Y0 = 194, BH = 46, GAP = 14;
	steps.forEach(([t, sub], i) => {
		const y = Y0 + i * (BH + GAP), ai = i === 2;
		b += box(X, y, BW, BH, ai ? { fill: '#fff4ee', stroke: ORANGE, sw: 2 } : {});
		b += text(X + BW / 2, y + 20, t, { size: 13, anchor: 'middle', fill: C.text, weight: 700 });
		b += text(X + BW / 2, y + 37, sub, { size: 12, anchor: 'middle' });
		if (i < 4) b += line(`M${X + BW / 2},${y + BH} V${y + BH + GAP - 1}`);
	});
	const mid = (i) => Y0 + i * (BH + GAP) + BH / 2;
	// 빠져나간 곳
	const holes = [
		[0, '계획 문서를 다시 만들어', '다른 작업으로 옮겨 감'],
		[2, '코드는 한 번 고치고', '문서는 열두 번 고침'],
		[3, '«이미 끝난 파일» 로 처리해', '실패한 빌드를 지나침'],
	];
	for (const [i, a, c] of holes) {
		b += line(`M${X + BW},${mid(i)} H346`, RED, true);
		b += box(348, mid(i) - 23, 222, 46, { stroke: RED, dash: true });
		b += text(459, mid(i) - 4, a, { size: 12, anchor: 'middle', fill: RED, weight: 700 });
		b += text(459, mid(i) + 13, c, { size: 12, anchor: 'middle', fill: RED, weight: 700 });
	}
	b += text(16, 528, '구멍이 보일 때마다 가드를 하나 더했습니다', { size: 12 });
	b += text(16, 546, '이름과 단계는 줄여서 적었습니다. 실제 한 턴은 아홉 단계였습니다', { size: 12, fill: C.subtle });
	out(
		'src/content/blog/ai-harness/harness-flow.svg',
		svg(W, H, '지운 하네스의 구조와 한 턴의 흐름', '사람이 진행해줘 라고 하면 반복 실행기가 한 턴 실행기를 되풀이해 부르고, 지금 단계와 파일은 상태 파일에 적는다. 한 턴은 상태 파일에서 할 파일 읽기, 작업 지시서 만들기, 코덱스가 고치기, 빌드와 가드로 검사, 완료로 적고 턴을 끝내기 순서다. 순서는 모두 코드가 정한다. 빠져나간 곳은 계획 문서를 다시 만들어 다른 작업으로 옮겨 가기, 코드는 한 번 고치고 문서는 열두 번 고치기, 이미 끝난 파일로 처리해 실패한 빌드를 지나치기다.', b),
	);
}
