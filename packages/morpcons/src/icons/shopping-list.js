/** @mc-source  Shopping List: idle ↔ checked — the handwritten items on the spiral note are struck through one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const rows = [[9.5, 16.5], [13.5, 16.5], [17.5, 13.5]];
const parts = {
  note: { d: rect(4, 3.5, 16, 18, 2) },
  r1: { d: line(8, 2, 8, 5) },
  r2: { d: line(12, 2, 12, 5) },
  r3: { d: line(16, 2, 16, 5) },
};
rows.forEach(([y, x1], i) => {
  const n = 4;
  const pts = Array.from({ length: n + 1 }, (_, k) => [7.5 + ((x1 - 7.5) * k) / n, y + (k % 2 ? -0.65 : 0.65)]);
  parts[`w${i}`] = { d: poly(...pts), checked: { opacity: 0.35 } };
  parts[`s${i}`] = { d: line(6.5, y, x1 + 1, y), draw: 0, checked: { draw: 1 } };
});

const stagger = (rev) => Object.fromEntries(rows.flatMap((_, i) => {
  const k = rev ? rows.length - 1 - i : i;
  return [[`s${i}`, { delay: k * 0.25, span: 0.45, ease: 'out' }], [`w${i}`, { delay: k * 0.25, span: 0.45 }]];
}));

export default registerMorpCon(defineMorpCon({
  name: 'shopping-list',
  title: 'Shopping List',
  category: 'retail',
  tier: 'paid',
  tags: ['shopping list', 'grocery list', 'to buy', 'checklist', 'errands'],
  states: ['idle', 'checked'],
  duration: 720,
  parts,
  transitions: { 'idle>checked': stagger(false), 'checked>idle': stagger(true) },
}));
