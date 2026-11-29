#!/usr/bin/env node
/**
 * Validate loaders and render a contact sheet PNG for visual review.
 *
 *   node scripts/loader-sheet.mjs ring dots-bounce
 *   node scripts/loader-sheet.mjs --all [--grid]
 *   node scripts/loader-sheet.mjs --out tmp/sheets/x.png ring
 *
 * Each row: the still frame at 48px and 20px, then 10 frames across one cycle
 * (p = 0, 0.1 … 0.9). Checks: definition errors, invalid values, a visible
 * jump where the cycle wraps (p → 1 vs p = 0), and sudden jumps between
 * neighbouring frames (pops). Exit code 1 on problems.
 * --grid renders only the still frame + 4 phases per loader, 3 loaders per row.
 */
import { readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'packages/morpcons/src/loaders');
const { loaderSVG } = await import(pathToFileURL(join(root, 'packages/morpcons/src/loader.js')).href);

const args = process.argv.slice(2);
let out = null;
let grid = false;
const names = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = args[++i];
  else if (args[i] === '--grid') grid = true;
  else if (args[i] === '--all') names.push(...readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3)));
  else names.push(args[i]);
}
if (!names.length) {
  console.error('Usage: node scripts/loader-sheet.mjs [--out file.png] [--grid] <loader names…> | --all');
  process.exit(2);
}
out = resolve(root, out ?? `tmp/sheets/loader-${names.length === 1 ? names[0] : 'sheet'}.png`);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const problems = [];

/* ---------- numeric sampling for seam / pop checks ---------- */
const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
function sample(def, p) {
  const f = def.frame(((p % 1) + 1) % 1) || {};
  const v = {};
  for (const [n, part] of Object.entries(def.parts)) {
    const o = { opacity: part.opacity ?? 1, draw: part.draw ?? 1, offset: part.offset ?? 0, rotate: part.rotate ?? 0, scale: part.scale ?? 1, x: part.x ?? 0, y: part.y ?? 0, fill: part.fill ?? 0, d: part.d, ...(f[n] || {}) };
    v[n] = o;
  }
  return v;
}
function distance(a, b) {
  let worst = 0;
  let what = '';
  for (const n of Object.keys(a)) {
    const A = a[n];
    const B = b[n];
    const vis = Math.max(Math.min(1, A.opacity), Math.min(1, B.opacity)) > 0.05 && Math.max(A.draw, B.draw) > 0.01;
    if (!vis) continue;
    const da = String(A.d).match(NUM)?.map(Number) || [];
    const db = String(B.d).match(NUM)?.map(Number) || [];
    if (da.length !== db.length) { worst = Infinity; what = `${n}.d changes structure`; continue; }
    const items = [
      ['d', Math.max(0, ...da.map((x, i) => Math.abs(x - db[i])))],
      ['x/y', Math.hypot(A.x - B.x, A.y - B.y)],
      ['rotate', (() => { const r = Math.abs(((A.rotate - B.rotate) % 360 + 540) % 360 - 180); return (r / 180) * Math.PI * 9; })()],
      ['scale', Math.abs(A.scale - B.scale) * 10],
      ['opacity', Math.abs(A.opacity - B.opacity) * 8],
      ['draw', Math.abs(A.draw - B.draw) * 50],
      ['offset', (() => { const o = Math.abs(((A.offset - B.offset) % 1 + 1.5) % 1 - 0.5); return o * 50; })()],
      ['fill', Math.abs(A.fill - B.fill) * 8],
    ];
    for (const [k, val] of items) if (val > worst) { worst = val; what = `${n}.${k}`; }
  }
  return { worst, what };
}

/* ---------- build rows ---------- */
const rows = [];
for (const name of names) {
  let def;
  try {
    def = (await import(pathToFileURL(join(dir, `${name}.js`)).href)).default;
  } catch (err) {
    problems.push(`${name}: ${err.message}`);
    continue;
  }
  if (!def || def.kind !== 'loader') { problems.push(`${name}: default export is not a defineLoader() loader`); continue; }
  if (def.name !== name) problems.push(`${name}: file name and loader name ("${def.name}") differ`);
  for (const k of ['title', 'category', 'tier']) if (!def[k]) problems.push(`${name}: missing ${k}`);
  if (!['free', 'paid'].includes(def.tier)) problems.push(`${name}: tier must be "free" or "paid"`);
  if (!def.tags?.length) problems.push(`${name}: add search tags`);

  // invalid values over a fine sweep
  const N = 240;
  let prev = null;
  let worstPop = { worst: 0, what: '', p: 0 };
  for (let i = 0; i <= N; i++) {
    const p = i / N;
    let svg;
    try { svg = loaderSVG(def, { progress: p === 1 ? 0.99999 : p }); } catch (err) { problems.push(`${name}: frame(${p}) throws: ${err.message}`); break; }
    if (/NaN|undefined|Infinity/.test(svg)) { problems.push(`${name}: invalid values at p=${p.toFixed(3)}`); break; }
    const s = sample(def, p === 1 ? 0.99999 : p);
    if (prev) {
      const dd = distance(prev, s);
      if (dd.worst > worstPop.worst) worstPop = { ...dd, p };
    }
    prev = s;
  }
  // per 1/240 of a cycle, more than ~1.2px of movement reads as a jump
  if (worstPop.worst > 1.2) problems.push(`${name}: sudden jump (${worstPop.what}, ${worstPop.worst === Infinity ? 'structure' : worstPop.worst.toFixed(2)}) near p=${worstPop.p.toFixed(3)}${worstPop.p > 0.99 ? ' — the loop seam (p=1 should match p=0)' : ''}`);

  const frames = (grid ? [0, 0.25, 0.5, 0.75] : Array.from({ length: 10 }, (_, i) => i / 10)).map((p) => ({ svg: loaderSVG(def, { progress: p, size: 48 }), label: `p ${p}` }));
  const head = [{ svg: loaderSVG(def, { size: 48 }), label: 'still' }];
  if (!grid) head.push({ svg: loaderSVG(def, { size: 20 }), label: '20px', small: true });
  rows.push({ title: `${def.name} · ${def.tier} · ${def.category} · ${def.duration}ms`, cells: [...head, ...frames] });
}

/* ---------- compose ---------- */
const CELL = 64;
let cellId = 0;
const prepare = (svg) => {
  const p = `c${++cellId}_`;
  return svg.replace(/ id="([^"]+)"/g, ` id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`);
};
// librsvg ignores pathLength; rescale dash arrays to the real path length.
function pathLength(d) {
  const tok = d.match(/[MLCAZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, len = 0;
  const n = () => parseFloat(tok[i++]);
  const dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
  while (i < tok.length) {
    if (/[MLCAZ]/i.test(tok[i])) cmd = tok[i++].toUpperCase();
    if (cmd === 'M') { x = sx = n(); y = sy = n(); cmd = 'L'; }
    else if (cmd === 'L') { const nx = n(), ny = n(); len += dist(x, y, nx, ny); x = nx; y = ny; }
    else if (cmd === 'Z') { len += dist(x, y, sx, sy); x = sx; y = sy; }
    else if (cmd === 'C') {
      const p = [x, y, n(), n(), n(), n(), n(), n()];
      let px = x, py = y;
      for (let k = 1; k <= 24; k++) {
        const t = k / 24, u = 1 - t;
        const qx = u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6];
        const qy = u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7];
        len += dist(px, py, qx, qy); px = qx; py = qy;
      }
      x = p[6]; y = p[7];
    } else if (cmd === 'A') {
      let rx = Math.abs(n()), ry = Math.abs(n());
      const phi = (n() * Math.PI) / 180, fa = n(), fs = n(), x2 = n(), y2 = n();
      if (!rx || !ry) { len += dist(x, y, x2, y2); x = x2; y = y2; continue; }
      const cp = Math.cos(phi), sp = Math.sin(phi);
      const x1p = (cp * (x - x2)) / 2 + (sp * (y - y2)) / 2, y1p = (-sp * (x - x2)) / 2 + (cp * (y - y2)) / 2;
      const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
      if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
      const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
      const co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num / (rx * rx * y1p * y1p + ry * ry * x1p * x1p)));
      const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
      const cx = cp * cxp - sp * cyp + (x + x2) / 2, cy = sp * cxp + cp * cyp + (y + y2) / 2;
      const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
      const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
      let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
      if (!fs && dt > 0) dt -= 2 * Math.PI;
      if (fs && dt < 0) dt += 2 * Math.PI;
      let px = x, py = y;
      for (let k = 1; k <= 32; k++) {
        const t = t1 + (dt * k) / 32;
        const qx = cx + rx * Math.cos(t) * cp - ry * Math.sin(t) * sp, qy = cy + rx * Math.cos(t) * sp + ry * Math.sin(t) * cp;
        len += dist(px, py, qx, qy); px = qx; py = qy;
      }
      x = x2; y = y2;
    } else i++;
  }
  return len;
}
const fixDash = (svg) =>
  svg.replace(/<path([^>]*?)\/>/g, (m, attrs) => {
    if (!/ pathLength="1"/.test(attrs)) return m;
    const d = attrs.match(/ d="([^"]+)"/)?.[1] ?? '';
    const L = pathLength(d) || 1;
    let a = attrs.replace(/ pathLength="1"/, '');
    a = a.replace(/ stroke-dasharray="([\d.]+) ([\d.]+)"/, (_, x, y) => ` stroke-dasharray="${(parseFloat(x) * L).toFixed(3)} ${(parseFloat(y) * L).toFixed(3)}"`);
    a = a.replace(/ stroke-dashoffset="(-?[\d.]+)"/, (_, o) => ` stroke-dashoffset="${(parseFloat(o) * L).toFixed(3)}"`);
    return `<path${a}/>`;
  });

const perRow = grid ? 3 : 1;
const rowW = (r) => r.cells.length * (CELL + 8);
const blockW = Math.max(...rows.map(rowW), CELL) + 24;
const W = 12 + perRow * blockW;
let y = 12;
let body = '';
for (let i = 0; i < rows.length; i += perRow) {
  rows.slice(i, i + perRow).forEach((r, bi) => {
    const bx = 12 + bi * blockW;
    body += `<text x="${bx}" y="${y + 12}" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#000">${esc(r.title)}</text>`;
    r.cells.forEach((c, ci) => {
      const x = bx + ci * (CELL + 8);
      const s = c.small ? 20 : 48;
      const ox = x + (CELL - s) / 2;
      const oy = y + 18 + (CELL - s) / 2;
      body += `<rect x="${x}" y="${y + 18}" width="${CELL}" height="${CELL}" rx="8" fill="#f4f3ef"/>`;
      body += `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="none" stroke="#e2dfd6" stroke-width="1"/>`;
      body += fixDash(prepare(c.svg))
        .replace('<svg', `<svg x="${ox}" y="${oy}" color="#111"`)
        .replace(/ width="\d+(\.\d+)?" height="\d+(\.\d+)?"/, ` width="${s}" height="${s}"`);
      body += `<text x="${x + CELL / 2}" y="${y + 18 + CELL + 11}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#888">${esc(c.label)}</text>`;
    });
  });
  y += 18 + CELL + 24;
}
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
mkdirSync(dirname(out), { recursive: true });
await sharp(Buffer.from(sheet), { density: 96 }).png().toFile(out);
if (problems.length) console.log(`Problems (${problems.length}):\n- ${problems.join('\n- ')}`);
console.log(`Sheet: ${out}`);
process.exit(problems.length ? 1 : 0);
