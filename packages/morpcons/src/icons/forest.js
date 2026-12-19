/** @mc-source  Forest: standing ↔ cleared — the trees topple one by one, leaving short stumps on the ground. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const TREES = [
  { x: 5.5, top: 9, base: 17, hw: 3.2 },
  { x: 12, top: 3, base: 15, hw: 3.8 },
  { x: 18.5, top: 8, base: 17, hw: 3.2 },
];
const STUMP = 19;
const parts = { ground: { d: line(2, 21, 22, 21) } };
const fall = {};
const rise = {};
TREES.forEach(({ x, top, base, hw }, i) => {
  parts[`t${i}`] = {
    d: `${polygon([x, top], [x + hw, base], [x - hw, base])} M ${x} ${base} L ${x} ${STUMP}`,
    origin: [x, STUMP],
    cleared: { rotate: 75, opacity: 0 },
  };
  parts[`s${i}`] = { d: line(x, 21, x, STUMP) };
  fall[`t${i}`] = { delay: i * 0.18, span: 0.55, ease: 'in' };
  rise[`t${i}`] = { delay: (2 - i) * 0.15, span: 0.6, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'forest',
  title: 'Forest',
  category: 'ecology',
  tier: 'paid',
  tags: ['forest', 'deforestation', 'trees', 'logging', 'woods'],
  states: ['standing', 'cleared'],
  duration: 800,
  parts,
  transitions: { 'standing>cleared': fall, 'cleared>standing': rise },
}));
