/** @mc-source  App Launcher: closed ↔ open — the three-by-three dot grid spreads out and each dot swells into a small rounded square. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const parts = {};
const timing = {};
[0, 1, 2].forEach((r) => [0, 1, 2].forEach((c) => {
  const k = `t${r}${c}`;
  const dx = 7 + c * 5, dy = 7 + r * 5;
  const ox = 5 + c * 7, oy = 5 + r * 7;
  parts[k] = { d: rect(dx - 0.6, dy - 0.6, 1.2, 1.2, 0.6), fill: 1, open: { d: rect(ox - 1.5, oy - 1.5, 3, 3, 0.8) } };
  timing[k] = { delay: (r + c) * 0.08, span: 0.6, ease: 'outBack' };
}));

export default registerMorpCon(defineMorpCon({
  name: 'app-grid',
  title: 'App Launcher',
  category: 'layout',
  tier: 'paid',
  tags: ['apps', 'launcher', 'grid', 'waffle', 'switcher', 'menu'],
  states: ['closed', 'open'],
  duration: 600,
  parts,
  timing,
}));
