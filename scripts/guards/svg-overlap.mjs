#!/usr/bin/env node
// 그림 겹침 가드(WORKFLOW 칸 16 «그림» · ADR-0012) — 그림(SVG)에서 선 · 화살표 머리가 상자 테두리에 닿거나, 상자 테두리끼리 닿으면 막는다.
//   상자 = 테두리를 그리는 <rect>(stroke 가 none 이 아님). 선 = 테두리를 그리는 <line> · <polyline> · <path>(곡선은 잘게 쪼갠다).
//   화살표 머리 = marker-start · marker-end 가 가리키는 <marker> 의 모양을 선 끝 방향으로 놓은 것(markerUnits=strokeWidth).
//   막는 것 넷(check 머리말): 머리가 테두리 가운데 선을 건넘 · 선이 테두리에 RUN px 넘게 나란히 붙어 달림 · 선 · 화살표가 밖에서 잎 상자(글자 칸) 안으로 들어감 · 상자 테두리끼리 GAP 안.
//   못 읽는 꼴(style · transform · <use> · <g> 의 stroke · 작은따옴표 속성)은 exit 2 — 조용히 초록을 내지 않는다.
//   정상: 화살표 끝이 테두리 바깥에 맞닿음 · 선이 묶음 상자(다른 상자를 품은 상자)를 가로지름 · 줄기가 상자 변에서 나감 · 흰 선(테두리 지우개)(셋 다 그림의 뜻이 있는 꼴 — 2026-12-22 42 그림 눈 확인).
//   상자끼리: 떨어졌거나 한쪽이 다른 쪽을 품을 때 테두리 사이 거리를 잰다 · 테두리가 엇갈리면 0.
// 쓰임: svg-overlap.mjs <파일 …>        — 그 그림만 잰다(짝 시험 · 손).
//       svg-overlap.mjs --changed A..B [<저장소>]  — 범위에서 더하거나 바뀐 추적 그림(*.svg)만 잰다(localci). 바뀐 그림 0 = 통과.
//       svg-overlap.mjs --report         — 추적 그림 전체를 재어 표로만 낸다(늘 exit 0 · 대장 · 이미 있던 그림 목록).
// exit 0 = 닿음 0 · 1 = 닿음 있음 · 2 = 파일 · 범위를 못 읽음 / 대상 0(파일 인자)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

export const GAP = 1; // 상자끼리 여유(px) — 42 그림의 가장 좁은 상자 간격 4.4px · 근거: docs/gates/LEDGER.md G-SVG-OVERLAP
let repo = decodeURI(new URL('../..', import.meta.url).pathname);
const git = (...a) => execFileSync('git', ['-C', repo, '-c', 'core.quotepath=false', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const stop = (rc, msg) => { console.log(`svg-overlap: ${msg}`); process.exit(rc); };

const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((m) => [m[1], m[2]]));
const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
const stroked = (a) => a.stroke && a.stroke !== 'none' && num(a['stroke-width'], 1) > 0 && a['stroke-opacity'] !== '0';

/** path d → 점 목록들(하위 경로마다) — M L H V C S Q T Z(대소문자) · A 는 끝점으로 곧게 */
export function pathPoints(d) {
  const toks = [...d.matchAll(/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?)/g)].map((m) => m[1] ?? Number(m[2]));
  const subs = []; let pts = []; let cx = 0; let cy = 0; let sx = 0; let sy = 0; let cmd = ''; let i = 0; let pc = null;
  const take = (n) => { const r = toks.slice(i, i + n); i += n; return r; };
  const curve = (p0, c1, c2, p1) => { for (let k = 1; k <= 16; k++) { const t = k / 16; const u = 1 - t; pts.push([u ** 3 * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * p1[0], u ** 3 * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * p1[1]]); } };
  while (i < toks.length) {
    if (typeof toks[i] === 'string') cmd = toks[i++];
    const rel = cmd === cmd.toLowerCase(); const C = cmd.toUpperCase(); const ox = rel ? cx : 0; const oy = rel ? cy : 0;
    if (C === 'Z') { pts.push([sx, sy]); cx = sx; cy = sy; pc = null; continue; }
    if (C === 'M') { const [x, y] = take(2); if (pts.length) subs.push(pts); cx = ox + x; cy = oy + y; sx = cx; sy = cy; pts = [[cx, cy]]; cmd = rel ? 'l' : 'L'; pc = null; continue; }
    if (C === 'L') { const [x, y] = take(2); cx = ox + x; cy = oy + y; pts.push([cx, cy]); pc = null; continue; }
    if (C === 'H') { const [x] = take(1); cx = ox + x; pts.push([cx, cy]); pc = null; continue; }
    if (C === 'V') { const [y] = take(1); cy = oy + y; pts.push([cx, cy]); pc = null; continue; }
    if (C === 'C' || C === 'S') {
      const v = take(C === 'C' ? 6 : 4); const p0 = [cx, cy];
      const c1 = C === 'C' ? [ox + v[0], oy + v[1]] : pc ? [2 * cx - pc[0], 2 * cy - pc[1]] : p0;
      const c2 = C === 'C' ? [ox + v[2], oy + v[3]] : [ox + v[0], oy + v[1]];
      const p1 = C === 'C' ? [ox + v[4], oy + v[5]] : [ox + v[2], oy + v[3]];
      curve(p0, c1, c2, p1); pc = c2; [cx, cy] = p1; continue;
    }
    if (C === 'Q' || C === 'T') {
      const v = take(C === 'Q' ? 4 : 2); const p0 = [cx, cy];
      const q = C === 'Q' ? [ox + v[0], oy + v[1]] : pc ? [2 * cx - pc[0], 2 * cy - pc[1]] : p0;
      const p1 = C === 'Q' ? [ox + v[2], oy + v[3]] : [ox + v[0], oy + v[1]];
      curve(p0, [p0[0] + (2 / 3) * (q[0] - p0[0]), p0[1] + (2 / 3) * (q[1] - p0[1])], [p1[0] + (2 / 3) * (q[0] - p1[0]), p1[1] + (2 / 3) * (q[1] - p1[1])], p1); pc = q; [cx, cy] = p1; continue;
    }
    if (C === 'A') { const v = take(7); cx = ox + v[5]; cy = oy + v[6]; pts.push([cx, cy]); pc = null; continue; }
    i++; // 모르는 토큰
  }
  if (pts.length) subs.push(pts);
  return subs;
}

/** 그림 하나를 읽어 상자 · 선 · 머리 모양 */
export function parse(svg) {
  const body = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/<(defs|title|desc|style)\b[\s\S]*?<\/\1>/g, '').replace(/<text\b[^>]*\/>/g, '').replace(/<text\b[\s\S]*?<\/text>/g, '');
  // 이 가드가 못 읽는 꼴은 조용히 넘기지 않고 멈춘다(지금 그림 42 개에는 없음 — 레드팀 2026-12-22)
  const odd = body.match(/<(?:use)\b|\stransform\s*=|<(?:rect|line|polyline|polygon|path)\b[^>]*\sstyle\s*=|<g\b[^>]*\s(?:stroke|marker-(?:start|end))\s*=|<(?:rect|line|polyline|polygon|path)\b[^>]*=\s*'/);
  if (odd) return { boxes: [], strokes: [], odd: odd[0].slice(0, 60) };
  const markers = {};
  for (const m of svg.matchAll(/<marker\b([^>]*)>([\s\S]*?)<\/marker>/g)) {
    const a = attrs(m[1]); const vb = (a.viewBox ?? '0 0 3 3').split(/[\s,]+/).map(Number);
    const shape = [...m[2].matchAll(/<path\b([^>]*?)\/?>/g)].flatMap((p) => pathPoints(attrs(p[1]).d ?? '').flat());
    markers[a.id] = { refX: num(a.refX), refY: num(a.refY), sx: num(a.markerWidth, 3) / vb[2], sy: num(a.markerHeight, 3) / vb[3], units: a.markerUnits ?? 'strokeWidth', shape };
  }
  const boxes = []; const strokes = [];
  for (const m of body.matchAll(/<(rect|line|polyline|polygon|path)\b([^>]*?)\/?>/g)) {
    const a = attrs(m[2]); if (!stroked(a)) continue; const w = num(a['stroke-width'], 1); const src = m[0].slice(0, 160);
    if (m[1] === 'rect') { const width = num(a.width); const height = num(a.height); if (width > 0 && height > 0) boxes.push({ x: num(a.x), y: num(a.y), w: width, h: height, sw: w, src }); continue; }
    let subs = [];
    if (m[1] === 'line') subs = [[[num(a.x1), num(a.y1)], [num(a.x2), num(a.y2)]]];
    else if (m[1] === 'path') subs = pathPoints(a.d ?? '');
    else { const n = (a.points ?? '').trim().split(/[\s,]+/).map(Number); const p = []; for (let k = 0; k + 1 < n.length; k += 2) p.push([n[k], n[k + 1]]); if (m[1] === 'polygon' && p.length) p.push(p[0]); subs = [p]; }
    const mk = (k) => { const id = (a[k] ?? '').match(/url\(#([^)]+)\)/)?.[1]; return id ? markers[id] ?? { missing: id } : null; };
    const white = /^(#fff|#ffffff|white)$/i.test(a.stroke); // 배경색 선 = 테두리를 지우는 장치(말풍선 꼬리) — 선으로 세지 않는다
    // 0 길이 마디를 걷는다(머리 방향이 (0,0) 이 되지 않게)
    subs = subs.map((p) => p.filter((q, k) => !k || Math.hypot(q[0] - p[k - 1][0], q[1] - p[k - 1][1]) > 1e-6));
    if (!white) subs.filter((p) => p.length >= 2).forEach((p, j, all) => strokes.push({ pts: p, sw: w, start: j === 0 ? mk('marker-start') : null, end: j === all.length - 1 ? mk('marker-end') : null, src }));
  }
  // 잎 상자 = 다른 상자를 품지 않은 상자(글자가 든 칸) — 묶음 상자와 달리 선이 밖에서 들어오면 안 된다
  const holds = (o, n) => o !== n && n.x >= o.x && n.y >= o.y && n.x + n.w <= o.x + o.w && n.y + n.h <= o.y + o.h;
  for (const b of boxes) b.leaf = !boxes.some((n) => holds(b, n));
  return { boxes, strokes };
}

/** 머리 모양을 선 끝(at) · 방향(ux,uy)에 놓은 점들(모양 변을 잘게) */
function headPoints(mk, at, ux, uy, sw) {
  const s = mk.units === 'userSpaceOnUse' ? 1 : sw; const out = [];
  const place = ([x, y]) => { const lx = (x - mk.refX) * mk.sx * s; const ly = (y - mk.refY) * mk.sy * s; return [at[0] + lx * ux - ly * uy, at[1] + lx * uy + ly * ux]; };
  const P = mk.shape.map(place);
  for (let k = 0; k < P.length; k++) { const a = P[k]; const b = P[(k + 1) % P.length]; for (let t = 0; t <= 8; t++) out.push([a[0] + ((b[0] - a[0]) * t) / 8, a[1] + ((b[1] - a[1]) * t) / 8]); }
  return out;
}
/** 점 → 상자 테두리(가운데 선)까지 거리 */
const toBorder = ([px, py], b) => {
  const inside = px > b.x && px < b.x + b.w && py > b.y && py < b.y + b.h;
  if (inside) return Math.min(px - b.x, b.x + b.w - px, py - b.y, b.y + b.h - py);
  return Math.hypot(Math.max(b.x - px, 0, px - (b.x + b.w)), Math.max(b.y - py, 0, py - (b.y + b.h)));
};
/** 선을 1px 안쪽 간격으로 쪼갠 점 + 앞 끝에서 잰 길이 */
function sample(pts) {
  const out = [[...pts[0], 0]]; let run = 0;
  for (let k = 1; k < pts.length; k++) {
    const [a, b] = [pts[k - 1], pts[k]]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.ceil(len / 0.5));
    for (let t = 1; t <= n; t++) out.push([a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n, run + (len * t) / n]);
    run += len;
  }
  return out;
}
const r1 = (v) => Math.round(v * 10) / 10;

/** 선분 ab · cd 가 만나는가 */
const cross = (a, b, c, d) => {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) * o(a, b, d) <= 0 && o(c, d, a) * o(c, d, b) <= 0 && !(o(a, b, c) === 0 && o(a, b, d) === 0);
};
const sides = (b) => { const c = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]]; return c.map((p, k) => [p, c[(k + 1) % 4]]); };

/** 그림 하나의 닿음 목록
 *  ① 머리 · 테두리 — 채운 머리 모양이 상자 테두리의 가운데 선을 건넘(깊이와 상관없이 · 맞닿음은 아님)
 *  ② 선 · 테두리 나란 — 선이 테두리 가까이(두께 반의 합 + PAR)로 RUN px 넘게 나란히 달림(가로지름은 아님)
 *  ③ 상자 · 상자 — 테두리끼리 두께 반의 합 + GAP 안 */
export const PAR = 1; export const RUN = 20; // 근거: 42 그림 나란 길이 — 정상 가로지름 최대 12px(cut-point) · 결함 54 · 95px(telemetry) — LEDGER G-SVG-OVERLAP
export function check(svg, gap = GAP) {
  const { boxes, strokes, odd } = parse(svg); const hits = [];
  if (odd) return [{ kind: '못 읽는 꼴', gap: 0, what: `가드가 재지 못함 — ${odd}`, src: odd, unreadable: true }];
  for (const s of strokes) {
    if (s.start?.missing || s.end?.missing) { hits.push({ kind: '머리 없음', gap: 0, what: `marker #${(s.start ?? s.end).missing} 정의 없음`, src: s.src }); continue; }
    const pts = sample(s.pts); const total = pts.at(-1)[2];
    const dir = (from, to) => { const l = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1; return [(to[0] - from[0]) / l, (to[1] - from[1]) / l]; };
    const heads = [];
    if (s.end) { const [ux, uy] = dir(s.pts.at(-2), s.pts.at(-1)); heads.push(headPoints(s.end, s.pts.at(-1), ux, uy, s.sw)); }
    if (s.start) { const [ux, uy] = dir(s.pts[1], s.pts[0]); heads.push(headPoints(s.start, s.pts[0], ux, uy, s.sw)); }
    for (const b of boxes) {
      for (const h of heads) {
        const hit = sides(b).some(([c, d]) => h.some((p, k) => k && cross(h[k - 1], p, c, d)));
        if (hit) { const deep = Math.max(...h.map((p) => (b.sw / 2) - toBorder(p, b))); hits.push({ kind: '머리 · 테두리', gap: r1(-deep), what: `머리가 상자 ${b.x},${b.y} ${b.w}×${b.h} 테두리 가운데 선을 건넘`, src: s.src }); }
      }
      const near = b.sw / 2 + s.sw / 2 + PAR; let run = 0; let from = null; let best = 0; let at = null;
      for (let k = 0; k < pts.length; k++) {
        const p = pts[k];
        if (toBorder(p, b) < near) { if (from === null) from = p[2]; run = p[2] - from; if (run > best) { best = run; at = p; } } else from = null;
      }
      // ④ 잎 상자에 밖에서 들어감 · 꿰뚫음 — 선 · 화살표 끝이 잎 상자 안 깊이(테두리에서 두께 반의 합 + GAP 넘게) 있고 그 선이 상자 밖에도 있음
      if (b.leaf) {
        const inn = (p) => p[0] > b.x && p[0] < b.x + b.w && p[1] > b.y && p[1] < b.y + b.h;
        const deepIn = pts.filter((p) => inn(p) && toBorder(p, b) > b.sw / 2 + s.sw / 2 + gap);
        const tips = heads.map((h) => h.reduce((m, p) => (inn(p) && toBorder(p, b) > toBorder(m, b) ? p : m), h[0])).filter((p) => inn(p) && toBorder(p, b) > b.sw / 2 + gap);
        // 칸 안에서 나가는 선(단계 원에서 다음 칸으로 — six-steps)은 정상: 끝이 안이거나(들어감) 양 끝이 밖인데 안을 지남(꿰뚫음)만 막는다
        const deep = (p) => inn(p) && toBorder(p, b) > b.sw / 2 + s.sw / 2 + gap;
        const startIn = deep(pts[0]) && !s.start; const endIn = deep(pts.at(-1)) || tips.length > 0;
        if ((deepIn.length || tips.length) && pts.some((p) => !inn(p)) && !(startIn && !endIn)) { const p = deepIn[0] ?? tips[0]; hits.push({ kind: '선 · 상자 안', gap: r1(-toBorder(p, b)), what: `(${r1(p[0])},${r1(p[1])}) · 글자 칸 ${b.x},${b.y} ${b.w}×${b.h} 안으로 들어감`, src: s.src }); }
      }
      if (best > RUN) hits.push({ kind: '선 · 테두리 나란', gap: r1(best), what: `(${r1(at[0])},${r1(at[1])}) 까지 ${r1(best)}px · 상자 ${b.x},${b.y} ${b.w}×${b.h}`, src: s.src });
    }
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, b] = [boxes[i], boxes[j]]; const clear = a.sw / 2 + b.sw / 2 + gap;
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x); const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    const inA = b.x >= a.x && b.y >= a.y && b.x + b.w <= a.x + a.w && b.y + b.h <= a.y + a.h;
    const inB = a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;
    let d;
    if (ox < 0 || oy < 0) d = Math.hypot(Math.max(-ox, 0), Math.max(-oy, 0));
    else if (inA || inB) { const [o, n] = inA ? [a, b] : [b, a]; d = Math.min(n.x - o.x, n.y - o.y, o.x + o.w - n.x - n.w, o.y + o.h - n.y - n.h); }
    else d = 0;
    if (d < clear) hits.push({ kind: '상자 · 상자', gap: r1(d - a.sw / 2 - b.sw / 2), what: `${a.x},${a.y} ${a.w}×${a.h} ↔ ${b.x},${b.y} ${b.w}×${b.h}`, src: a.src });
  }
  return hits;
}

const isMain = import.meta.url === `file://${process.argv[1]}` || decodeURI(import.meta.url).endsWith(process.argv[1]);
if (isMain) {
  const args = process.argv.slice(2); let files; let report = false; let rev = null; // rev = 범위 끝 커밋(그 커밋의 그림을 읽는다)
  if (args[0] === '--report') { report = true; files = git('ls-files', '*.svg').split('\n').filter(Boolean); }
  else if (args[0] === '--changed') {
    const range = args[1] ?? 'HEAD^1..HEAD'; if (args[2]) repo = args[2]; rev = range.includes('..') ? range.split('..').pop() || 'HEAD' : 'HEAD';
    try { files = git('diff', '--name-only', '--diff-filter=AMR', range, '--', ':(icase)*.svg').split('\n').filter(Boolean); }
    catch { stop(2, `범위 못 읽음 (${range})`); }
    if (!files.length) stop(0, `바뀐 그림 0 (${range})`);
  } else { files = args; if (!files.length) stop(2, '대상 0 — 파일 · --changed <범위> · --report'); }
  let bad = 0; const rows = [];
  for (const f of files) {
    let svg; try { svg = rev ? git('show', `${rev}:${f}`) : readFileSync(f.startsWith('/') ? f : `${repo}/${f}`, 'utf8'); } catch { stop(2, `못 읽음 ${rev ? `${rev}:` : ''}${f}`); }
    const hits = check(svg); if (hits[0]?.unreadable) stop(2, `${f}: ${hits[0].what}`); rows.push([f, hits.length]); if (hits.length) bad++;
    for (const h of hits) console.log(`${f}: [${h.kind}] 간격 ${h.gap}px · ${h.what}\n    ${h.src}`);
  }
  if (report) { for (const [f, n] of rows) console.log(`${n ? '걸림' : '맑음'} ${n}\t${f}`); stop(0, `그림 ${files.length} · 걸린 그림 ${bad}(보고만 — 막지 않음) · 기준: 머리가 테두리 가운데 선을 건넘 · 나란 ${RUN}px 넘음 · 잎 상자 안으로 들어감 · 상자 간격 두께 반의 합 + ${GAP}px`); }
  stop(bad ? 1 : 0, `그림 ${files.length} · 걸린 그림 ${bad}${bad ? ' — 선 · 화살표 머리 · 상자를 테두리에서 떼어 다시 그린다' : ''}`);
}
