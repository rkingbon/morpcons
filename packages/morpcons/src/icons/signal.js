/** @mc-source  Signal strength: none → low → medium → full — bars light up one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const DIM = 0.25;
const xs = [4.5, 9.5, 14.5, 19.5];
const tops = [16.5, 12.5, 8.5, 4.5];
const lit = { none: 0, low: 1, medium: 2, full: 4 };
const states = Object.keys(lit);

const bars = {};
xs.forEach((x, i) => {
  const part = { d: line(x, 19.5, x, tops[i]), origin: [x, 19.5] };
  for (const s of states) part[s] = { opacity: i < lit[s] ? 1 : DIM };
  bars[`b${i}`] = part;
});

const keys = Object.keys(bars);
const transitions = {};
for (const a of states) {
  for (const b of states) {
    if (a === b) continue;
    const up = lit[b] > lit[a];
    transitions[`${a}>${b}`] = Object.fromEntries(
      keys.map((k, i) => {
        const order = up ? i : keys.length - 1 - i;
        return [k, { delay: order * 0.14, span: 0.5, ease: 'out', ...(up ? { pop: 0.12 } : {}) }];
      }),
    );
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'signal',
  title: 'Signal',
  category: 'networks',
  tier: 'paid',
  tags: ['signal', 'cellular', 'bars', 'reception', 'strength', 'network', 'mobile', 'coverage'],
  states,
  duration: 520,
  parts: bars,
  transitions,
}));
