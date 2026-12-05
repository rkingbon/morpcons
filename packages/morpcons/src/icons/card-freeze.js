/** @mc-source  Freeze Card: active ↔ frozen — the card shrinks back as a snowflake spins onto its corner, cutting a clean gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const C = [17, 16.5];
const cut = { mask: 'gap' };
const arms = {};
[90, 30, -30].forEach((a, i) => {
  const [x1, y1] = polar(...C, 4.5, a);
  const [x2, y2] = polar(...C, 4.5, a + 180);
  arms[`arm${i}`] = { d: line(x1, y1, x2, y2), origin: C, scale: 0, rotate: -120, frozen: { scale: 1, rotate: 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'card-freeze',
  title: 'Freeze Card',
  category: 'money',
  tier: 'paid',
  tags: ['freeze card', 'lock card', 'block', 'lost card', 'security'],
  states: ['active', 'frozen'],
  duration: 620,
  parts: {
    gap: { role: 'mask', d: circle(...C, 0.1), fill: 1, frozen: { d: circle(...C, 6) } },
    card: { d: rect(2, 5, 20, 14, 2.5), ...cut, frozen: { d: rect(2, 4, 16, 11.5, 2.5) } },
    stripe: { d: line(2, 9, 22, 9), ...cut, frozen: { d: line(2, 7.8, 18, 7.8) } },
    ...arms,
  },
  transitions: {
    'active>frozen': {
      card: { span: 0.5 }, stripe: { span: 0.5 }, gap: { delay: 0.2, span: 0.6 },
      ...Object.fromEntries(Object.keys(arms).map((k, i) => [k, { delay: 0.25 + i * 0.05, span: 0.65, ease: 'outBack' }])),
    },
    'frozen>active': {
      ...Object.fromEntries(Object.keys(arms).map((k) => [k, { span: 0.5, ease: 'in' }])),
      gap: { span: 0.5 }, card: { delay: 0.35, span: 0.65 }, stripe: { delay: 0.35, span: 0.65 },
    },
  },
}));
