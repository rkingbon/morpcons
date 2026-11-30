#!/usr/bin/env node
/**
 * Validate icons and render a contact sheet PNG for visual review.
 *
 *   node scripts/icon-sheet.mjs copy menu heart        # specific icons
 *   node scripts/icon-sheet.mjs --all                  # every icon file
 *   node scripts/icon-sheet.mjs --out tmp/sheets/x.png copy
 *   node scripts/icon-sheet.mjs --pack unique --all     # the Unique pack (src/unique)
 *
 * For each icon the sheet shows: every state (static, 48px), every state at
 * 20px (legibility), then each transition in the cycle (and back) as frames.
 * The faint square marks the 24×24 box; the inner square marks the 2px safe
 * padding. Problems (bad paths, NaN, not landing on the target) are printed
 * and make the script exit with code 1.
 */
import { existsSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// --pack unique reads packages/morpcons/src/unique instead of src/icons.
const packArg = process.argv.indexOf('--pack');
const pack = packArg > 0 ? process.argv[packArg + 1] : 'icons';
const iconDir = join(root, 'packages/morpcons/src', pack);
const fileFor = (name) => [iconDir, join(root, 'packages/morpcons/src/icons'), join(root, 'packages/morpcons/src/unique')].map((d) => join(d, `${name}.js`)).find((p) => existsSync(p)) ?? join(iconDir, `${name}.js`);
const core = await import(pathToFileURL(join(root, 'packages/morpcons/src/core.js')).href);
const { createMorpCon, toSVG } = core;

/* ---------- args ---------- */
const args = process.argv.slice(2);
let out = null;
let gridMode = false;
const names = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = args[++i];
  else if (args[i] === '--pack') i++;
  else if (args[i] === '--grid') gridMode = true;
  else if (args[i] === '--category') {
    const cat = args[++i];
    for (const f of readdirSync(iconDir).filter((f) => f.endsWith('.js') && f !== 'index.js')) {
      const d = (await import(pathToFileURL(join(iconDir, f)).href)).default;
      if (d?.category === cat) names.push(f.slice(0, -3));
    }
  }
  else if (args[i] === '--all') names.push(...readdirSync(iconDir).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3)));
  else names.push(args[i]);
}
if (!names.length) {
  console.error('Usage: node scripts/icon-sheet.mjs [--out file.png] <icon names…> | --all');
  process.exit(2);
}
out = resolve(root, out ?? `tmp/sheets/${names.length === 1 ? names[0] : 'sheet'}.png`);

/* ---------- fake DOM with a manual clock ---------- */
class Node {
  constructor(tag) { this.tagName = tag; this.attributes = {}; this.children = []; this.style = {}; this._text = ''; this.listeners = {}; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  removeAttribute(k) { delete this.attributes[k]; }
  appendChild(c) { this.children.push(c); return c; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text; }
  addEventListener(t, fn) { (this.listeners[t] ||= new Set()).add(fn); }
  removeEventListener(t, fn) { this.listeners[t]?.delete(fn); }
  dispatchEvent() { return true; }
}
globalThis.CustomEvent ??= class { constructor(type, init) { this.type = type; this.detail = init?.detail; } };
function env() {
  let now = 0;
  let queue = [];
  const win = {
    performance: { now: () => now },
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: (cb) => { queue.push(cb); return queue.length; },
    cancelAnimationFrame: () => { queue = []; },
  };
  const host = new Node('span');
  host.ownerDocument = { defaultView: win, createElementNS: (_, t) => new Node(t) };
  const step = (ms = 16) => { now += ms; const q = queue; queue = []; q.forEach((cb) => cb(now)); };
  return { host, step };
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ser = (n) => {
  const attrs = Object.entries(n.attributes).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
  const inner = n._text ? esc(n._text) : n.children.map(ser).join('');
  return `<${n.tagName}${attrs}>${inner}</${n.tagName}>`;
};
const bad = (s) => /NaN|undefined|Infinity/.test(s);

/* ---------- build ---------- */
const CELL = 64;
const ICON = 48;
const LABEL = 14;
const problems = [];
const rows = []; // { title, cells: [{ svg, label }] }

for (const name of names) {
  let def;
  try {
    def = (await import(pathToFileURL(fileFor(name)).href)).default;
  } catch (err) {
    problems.push(`${name}: ${err.message}`);
    continue;
  }
  if (!def?._parts) { problems.push(`${name}: default export is not a defineMorpCon() icon`); continue; }
  if (def.name !== name) problems.push(`${name}: file name and icon name ("${def.name}") differ`);
  for (const k of ['title', 'category', 'tier']) if (!def[k]) problems.push(`${name}: missing ${k}`);
  if (!['free', 'paid'].includes(def.tier)) problems.push(`${name}: tier must be "free" or "paid"`);
  if (!def.tags?.length) problems.push(`${name}: add search tags`);

  const statics = def.states.map((s) => {
    const svg = toSVG(def, { state: s, size: ICON });
    if (bad(svg)) problems.push(`${name}: state "${s}" renders invalid values`);
    return { svg, label: s };
  });
  const small = def.states.map((s) => ({ svg: toSVG(def, { state: s, size: 20 }), label: `${s} @20`, small: true }));
  rows.push({ title: `${def.name} · ${def.tier} · ${def.category}`, cells: [...statics, ...small] });

  const cyc = def.cycle;
  const pairs = cyc.map((s, i) => [s, cyc[(i + 1) % cyc.length]]);
  if (cyc.length === 2) pairs.length = 2; // a>b and b>a
  for (const [from, to] of pairs) {
    const { host, step } = env();
    const ctrl = createMorpCon(host, { icon: def, size: ICON });
    ctrl.setState(from, { animate: false });
    ctrl.setState(to);
    const dur = def.transitions?.[`${from}>${to}`]?.duration ?? def.duration;
    const marks = [0.12, 0.25, 0.4, 0.55, 0.7, 0.85].map((f) => f * dur);
    const cells = [];
    let t = 0;
    for (const m of marks) {
      while (t < m) { step(8); t += 8; }
      const s = ser(host.children[0]);
      if (bad(s)) problems.push(`${name}: ${from}>${to} has invalid values at ${Math.round(t)}ms`);
      cells.push({ svg: s, label: `${Math.round((t / dur) * 100)}%` });
    }
    for (let i = 0; i < 160; i++) step(16);
    const end = ser(host.children[0]);
    cells.push({ svg: end, label: 'end' });
    // landing check: every path matches the static target
    const expected = toSVG(def, { state: to });
    for (const d of [...end.matchAll(/ d="([^"]+)"/g)].map((m) => m[1])) {
      if (!expected.includes(`d="${d}"`)) { problems.push(`${name}: ${from}>${to} does not land on the "${to}" shape`); break; }
    }
    rows.push({ title: `  ${from} → ${to}`, cells, sub: true });
    ctrl.destroy();
  }
}

/* ---------- path length (librsvg ignores pathLength, so dashes are rescaled) ---------- */
function pathLength(d) {
  const tok = d.match(/[MLCAZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
  let i = 0;
  let cmd = '';
  let x = 0, y = 0, sx = 0, sy = 0, len = 0;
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
let cellId = 0;
function prepare(svg) {
  const p = `c${++cellId}_`;
  return svg
    .replace(/ id="([^"]+)"/g, ` id="${p}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`)
    .replace(/<path([^>]*?) pathLength="1"([^>]*?) stroke-dasharray="([\d.]+) 2"/g, (m, a, b, dash) => {
      const d = (a + b).match(/ d="([^"]+)"/)?.[1] ?? '';
      const L = pathLength(d) || 1;
      return `<path${a}${b} stroke-dasharray="${(parseFloat(dash) * L).toFixed(3)} ${(L * 2).toFixed(3)}"`;
    });
}

/* ---------- compose ---------- */
if (gridMode) {
  // Compact overview: every icon's static states only, 4 icons per row.
  const kept = rows.filter((r) => !r.sub).map((r) => ({ title: r.title.split(' · ')[0], cells: r.cells.filter((c) => !c.small) }));
  const PER = 4;
  const blockW = 4 * (CELL + 6) + 16;
  rows.length = 0;
  const lines = [];
  for (let i = 0; i < kept.length; i += PER) lines.push(kept.slice(i, i + PER));
  const W2 = 12 + PER * blockW;
  let y2 = 12;
  let b2 = '';
  for (const line of lines) {
    line.forEach((r, bi) => {
      const bx = 12 + bi * blockW;
      b2 += `<text x="${bx}" y="${y2 + 12}" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#000">${esc(r.title)}</text>`;
      r.cells.forEach((c, ci) => {
        const x = bx + ci * (CELL + 6);
        const oy = y2 + 18 + (CELL - ICON) / 2;
        const ox = x + (CELL - ICON) / 2;
        b2 += `<rect x="${x}" y="${y2 + 18}" width="${CELL}" height="${CELL}" rx="8" fill="#f4f3ef"/>`;
        b2 += prepare(c.svg).replace('<svg', `<svg x="${ox}" y="${oy}" color="#111"`);
        b2 += `<text x="${x + CELL / 2}" y="${y2 + 18 + CELL + 11}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#888">${esc(c.label)}</text>`;
      });
    });
    y2 += 18 + CELL + 22;
  }
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W2}" height="${y2}" viewBox="0 0 ${W2} ${y2}"><rect width="100%" height="100%" fill="#fff"/>${b2}</svg>`;
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(sheet), { density: 96 }).png().toFile(out);
  if (problems.length) console.log(`Problems (${problems.length}):\n- ${problems.join('\n- ')}`);
  console.log(`Sheet: ${out}`);
  process.exit(problems.length ? 1 : 0);
}
const maxCells = Math.max(1, ...rows.map((r) => r.cells.length));
const W = 24 + maxCells * (CELL + 8);
let y = 12;
let body = '';
for (const r of rows) {
  body += `<text x="12" y="${y + 12}" font-family="Arial, sans-serif" font-size="12" fill="${r.sub ? '#666' : '#000'}" font-weight="${r.sub ? 400 : 700}">${esc(r.title)}</text>`;
  y += 18;
  r.cells.forEach((c, i) => {
    const x = 12 + i * (CELL + 8);
    const s = c.small ? 20 : ICON;
    const ox = x + (CELL - s) / 2;
    const oy = y + (CELL - s) / 2;
    const k = s / 24;
    body += `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="8" fill="#f4f3ef"/>`;
    body += `<rect x="${ox}" y="${oy}" width="${s}" height="${s}" fill="none" stroke="#dedbd2" stroke-width="1"/>`;
    if (!c.small) body += `<rect x="${ox + 2 * k}" y="${oy + 2 * k}" width="${20 * k}" height="${20 * k}" fill="none" stroke="#ebe8e0" stroke-width="1" stroke-dasharray="2 2"/>`;
    body += prepare(c.svg).replace('<svg', `<svg x="${ox}" y="${oy}" color="#111"`).replace(/ width="\d+(\.\d+)?" height="\d+(\.\d+)?"/, ` width="${s}" height="${s}"`);
    body += `<text x="${x + CELL / 2}" y="${y + CELL + 11}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#888">${esc(c.label)}</text>`;
  });
  y += CELL + LABEL + 10;
}
const H = y + 8;
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
mkdirSync(dirname(out), { recursive: true });
await sharp(Buffer.from(sheet), { density: 96 }).png().toFile(out);

if (problems.length) {
  console.log(`Problems (${problems.length}):\n- ${problems.join('\n- ')}`);
}
console.log(`Sheet: ${out}`);
process.exit(problems.length ? 1 : 0);
