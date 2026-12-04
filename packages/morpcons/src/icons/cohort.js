/** @mc-source  Cohort Table: idle ↔ filled — the triangular grid of empty cell dashes swells into solid cells row by row, each row one cell shorter. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const P = 5;
const X0 = 3.5;
const Y0 = 3.5;
const S = 2;

const parts = {};
const cells = [];
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4 - r; c++) {
    const x = X0 + c * P;
    const y = Y0 + r * P;
    const name = `c${r}${c}`;
    cells.push([name, r, c]);
    parts[name] = {
      d: rect(x, y + S / 2, S, 0, 0.5),
      filled: { d: rect(x, y, S, S, 0.5), fill: 1 },
    };
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'cohort',
  title: 'Cohort Table',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['cohort', 'retention', 'triangle', 'grid', 'users'],
  states: ['idle', 'filled'],
  duration: 640,
  parts,
  transitions: {
    'idle>filled': Object.fromEntries(cells.map(([n, r, c]) => [n, { delay: r * 0.14 + c * 0.04, span: 0.4, ease: 'outBack' }])),
    'filled>idle': Object.fromEntries(cells.map(([n, r, c]) => [n, { delay: (3 - r) * 0.1 + c * 0.03, span: 0.45, ease: 'inOut' }])),
  },
}));
