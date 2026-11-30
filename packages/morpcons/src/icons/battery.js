/** @mc-source  Battery: empty → low → full → charging — level bars rise, a bolt cuts through when charging. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const bolt = poly([12, 4.5], [8, 12], [13, 12], [9, 19.5]);
const xs = [6.5, 10.5, 14.5];
const lit = { empty: 0, low: 1, full: 3, charging: 0 };
const states = Object.keys(lit);

const bars = {};
xs.forEach((x, i) => {
  const part = { d: line(x, 13.5, x, 10.5), origin: [x, 12] };
  for (const s of states) part[s] = i < lit[s] ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 };
  bars[`l${i}`] = part;
});
const barKeys = Object.keys(bars);
const stagger = (rev) => Object.fromEntries(barKeys.map((k, i) => [k, { delay: (rev ? 2 - i : i) * 0.13, span: 0.45, ease: rev ? 'in' : 'outBack' }]));

export default registerMorpCon(defineMorpCon({
  name: 'battery',
  title: 'Battery',
  category: 'hardware',
  tier: 'free',
  tags: ['battery', 'power', 'charge', 'charging', 'level', 'low battery', 'energy', 'full'],
  states,
  duration: 500,
  parts: {
    gap: { role: 'mask', d: bolt, maskWidth: 2.6, draw: 0, charging: { draw: 1 } },
    body: { d: rect(2, 6.5, 17, 11, 2.5), mask: 'gap' },
    cap: { d: line(21.5, 10.5, 21.5, 13.5) },
    ...bars,
    bolt: { d: bolt, origin: [10.5, 12], draw: 0, charging: { draw: 1 } },
  },
  timing: stagger(false),
  loops: {
    charging: (t) => ({ bolt: { opacity: 0.7 + 0.3 * Math.cos(t / 260), scale: 1 + 0.05 * Math.cos(t / 260) } }),
  },
  transitions: {
    'full>empty': stagger(true),
    'low>empty': stagger(true),
    'full>low': stagger(true),
    'full>charging': {
      ...stagger(true),
      body: { pop: 0.04 },
      gap: { delay: 0.35, span: 0.65, ease: 'out' },
      bolt: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 },
    },
    'charging>empty': { bolt: { span: 0.5 }, gap: { span: 0.5 } },
  },
}));
