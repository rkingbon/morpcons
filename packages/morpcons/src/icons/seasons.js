/** @mc-source  Seasons: spring → summer → autumn → winter — the quartered ring turns a quarter each step to bring the next season to the top while the symbol inside morphs from sprout to sun to leaf to snowflake. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const C = [12, 12];
const R = 9.5;
const STATES = ['spring', 'summer', 'autumn', 'winter'];
// quarter q starts at the top (225°–315°) and the others follow clockwise; the ring turns -90° per season
const quarters = {};
STATES.forEach((_, q) => {
  const a0 = 225 + q * 90 + 9, a1 = 315 + q * 90 - 9;
  const part = { d: arc(C[0], C[1], R, a0, a1), origin: C, opacity: 0.35 };
  STATES.forEach((s, i) => { part[s] = { rotate: -90 * i, opacity: i === q ? 1 : 0.35 }; });
  quarters[`q${q}`] = part;
});

// symbols: each set is shown only in its own season
const show = (season, d, extra = {}) => {
  const p = { d, origin: C, ...extra };
  STATES.forEach((s) => { p[s] = s === season ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }; });
  return p;
};
const sunRay = (a) => { const [x1, y1] = polar(12, 12, 3.9, a); const [x2, y2] = polar(12, 12, 5.3, a); return line(x1, y1, x2, y2); };
const flake = (a) => { const [x1, y1] = polar(12, 12, 5, a); const [x2, y2] = polar(12, 12, 5, a + 180); return line(x1, y1, x2, y2); };

const symbols = {
  stem: show('spring', line(12, 16.5, 12, 11)),
  budL: show('spring', 'M 12 13 C 9.4 13 8 11.6 8 9.4 C 10.6 9.4 12 10.8 12 13'),
  budR: show('spring', 'M 12 11.5 C 12 9.3 13.4 7.9 16 7.9 C 16 10.1 14.6 11.5 12 11.5'),
  sun: show('summer', circle(12, 12, 2.2)),
  ...Object.fromEntries([0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => [`ray${i}`, show('summer', sunRay(a))])),
  leaf: show('autumn', 'M 8 16 C 7.5 10.5 10.5 7.5 16.5 7.5 C 16.5 13.5 13.5 16.5 8 16 Z'),
  vein: show('autumn', line(7.3, 16.7, 13, 11)),
  ...Object.fromEntries([90, 30, 150].map((a, i) => [`flake${i}`, show('winter', flake(a))])),
};
const symKeys = Object.keys(symbols);

const tr = {};
STATES.forEach((s, i) => {
  const n = STATES[(i + 1) % 4];
  tr[`${s}>${n}`] = Object.fromEntries(symKeys.map((k) => [k, symbols[k][n].opacity ? { delay: 0.35, span: 0.65, ease: 'outBack' } : { span: 0.4, ease: 'in' }]));
});

export default registerMorpCon(defineMorpCon({
  name: 'seasons',
  title: 'Seasons',
  category: 'sky',
  tier: 'paid',
  tags: ['seasons', 'spring', 'summer', 'autumn', 'winter'],
  states: STATES,
  duration: 700,
  parts: { ...quarters, ...symbols },
  timing: Object.fromEntries(Object.keys(quarters).map((k) => [k, { span: 0.8, ease: 'inOut' }])),
  transitions: tr,
}));
