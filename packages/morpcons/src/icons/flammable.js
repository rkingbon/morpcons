/** @mc-source  Flammable: idle ↔ warning — the flame inside the hazard diamond flares up and the diamond shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// flame drawn around its base point, scaled by s
const BASE = [12, 16];
const FLAME = [
  ['M', 12, 6.5], ['C', 13.5, 8.5, 15.5, 10.5, 15.5, 12.8], ['A', 3.5, 3.5, 0, 0, 1, 8.5, 12.8],
  ['C', 8.5, 11.4, 9.2, 10.4, 9.9, 9.7], ['C', 10.2, 10.9, 10.8, 11.5, 11.4, 11.5], ['C', 11, 10, 11.2, 8, 12, 6.5],
];
const f = (n) => Math.round(n * 1000) / 1000;
const flame = (s) =>
  FLAME.map(([cmd, ...n]) => {
    if (cmd === 'A') return `A ${f(n[0] * s)} ${f(n[1] * s)} ${n[2]} ${n[3]} ${n[4]} ${f(BASE[0] + (n[5] - BASE[0]) * s)} ${f(BASE[1] + (n[6] - BASE[1]) * s)}`;
    const pts = [];
    for (let i = 0; i < n.length; i += 2) pts.push(`${f(BASE[0] + (n[i] - BASE[0]) * s)} ${f(BASE[1] + (n[i + 1] - BASE[1]) * s)}`);
    return `${cmd} ${pts.join(' ')}`;
  }).join(' ') + ' Z';

export default registerMorpCon(defineMorpCon({
  name: 'flammable',
  title: 'Flammable',
  category: 'lab',
  tier: 'paid',
  tags: ['flammable', 'fire', 'hazard', 'chemical', 'warning'],
  states: ['idle', 'warning'],
  duration: 560,
  parts: {
    diamond: { d: rect(5, 5, 14, 14, 2.5), rotate: 45 },
    flame: { d: flame(0.62), origin: BASE, warning: { d: flame(0.9) } },
  },
  loops: {
    warning: (t) => ({ flame: { scale: 1 + 0.05 * Math.sin(t / 90), rotate: 3 * Math.sin(t / 140) } }),
  },
  transitions: {
    'idle>warning': { flame: { span: 0.7, ease: 'outBack' }, diamond: { shake: 1.2, span: 0.8 } },
    'warning>idle': { flame: { span: 0.6 } },
  },
}));
