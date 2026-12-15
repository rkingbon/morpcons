/** @mc-source  Embedding: raw ↔ embedded — scattered dots drift together into two tidy clusters on a faint axis cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const raw = [[4.5, 4.5], [16, 3.5], [8.5, 17], [19.5, 9], [4, 9.5], [15, 19.5]];
const done = [[15.5, 6.5], [19.5, 5], [18, 9.5], [4.5, 14.5], [8.5, 15], [6, 19]];

const parts = {
  ax: { d: line(12, 2.5, 12, 21.5), opacity: 0.3 },
  ay: { d: line(2.5, 12, 21.5, 12), opacity: 0.3 },
};
const timing = {};
raw.forEach((p, i) => {
  parts[`d${i}`] = { d: circle(p[0], p[1], 0.6), fill: 1, embedded: { d: circle(done[i][0], done[i][1], 0.6) } };
  timing[`d${i}`] = { delay: (i % 3) * 0.08, span: 0.84, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'embedding',
  title: 'Embedding',
  category: 'ai',
  tier: 'paid',
  tags: ['embedding', 'vector', 'cluster', 'similarity', 'semantic', 'ai'],
  states: ['raw', 'embedded'],
  duration: 620,
  parts,
  timing,
}));
