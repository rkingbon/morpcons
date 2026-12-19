/** @mc-source  Allow / Block List: allowed ↔ blocked — each row's leading check flips, one by one, into a block cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const YS = [5, 12, 19];
const rows = {};
YS.forEach((y, i) => {
  const o = [5, y];
  rows[`c${i}`] = { d: poly([2.8, y + 0.2], [4.4, y + 1.8], [7.4, y - 1.6]), origin: o, blocked: { draw: 0, opacity: 0, scale: 0.6 } };
  rows[`o${i}`] = { d: line(3, y + 2, 7, y - 2), origin: o, opacity: 0, scale: 0.4, blocked: { opacity: 1, scale: 1 } };
  rows[`s${i}`] = { d: line(3, y - 2, 7, y + 2), origin: o, opacity: 0, scale: 0.4, blocked: { opacity: 1, scale: 1 } };
  rows[`t${i}`] = { d: line(11, y, 21, y) };
});

const stagger = (base, span) => {
  const t = {};
  YS.forEach((_, i) => {
    t[`c${i}`] = { delay: base + i * 0.2, span };
    t[`o${i}`] = { delay: base + i * 0.2 + 0.12, span, ease: 'outBack' };
    t[`s${i}`] = { delay: base + i * 0.2 + 0.18, span, ease: 'outBack' };
  });
  return t;
};

export default registerMorpCon(defineMorpCon({
  name: 'access-list',
  title: 'Allow / Block List',
  category: 'privacy',
  tier: 'paid',
  tags: ['allowlist', 'blocklist', 'whitelist', 'blacklist', 'rules', 'filter'],
  states: ['allowed', 'blocked'],
  duration: 900,
  parts: rows,
  timing: stagger(0, 0.4),
}));
