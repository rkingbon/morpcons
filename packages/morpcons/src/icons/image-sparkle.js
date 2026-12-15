/** @mc-source  AI Image: idle → generating → done — the mountain dissolves into twinkling noise dots while the sparkle spins, then draws back in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect, sparkle } from '../shapes.js';

const S = [8.5, 8.5];
const ridge = poly([21, 15], [16, 10], [5, 21]);
const noise = [[11, 16.5], [15.5, 13], [17.5, 17.5], [13.5, 19.5]];

const parts = {
  frame: { d: rect(3, 3, 18, 18, 2) },
  ridge: { d: ridge, generating: { draw: 0 } },
  spark: { d: sparkle(S[0], S[1], 3.2, 0.95), origin: S },
};
const inT = {}, outT = {}, loopKeys = [];
noise.forEach(([x, y], i) => {
  const k = `n${i}`;
  loopKeys.push(k);
  parts[k] = { d: circle(x, y, 0.5), fill: 1, origin: [x, y], scale: 0, opacity: 0, generating: { scale: 1, opacity: 1 } };
  inT[k] = { delay: 0.2 + i * 0.1, span: 0.4, ease: 'outBack' };
  outT[k] = { delay: i * 0.08, span: 0.4 };
});

export default registerMorpCon(defineMorpCon({
  name: 'image-sparkle',
  title: 'AI Image',
  category: 'ai',
  tier: 'free',
  tags: ['ai image', 'generate', 'picture', 'art', 'create', 'image'],
  states: ['idle', 'generating', 'done'],
  revert: { done: 1800 },
  duration: 560,
  parts,
  loops: {
    generating: (t) => {
      const out = { spark: { rotate: t * 0.18 } };
      loopKeys.forEach((k, i) => {
        out[k] = { opacity: 0.25 + 0.75 * (0.5 + 0.5 * Math.sin((t / 260) + i * 1.9)) };
      });
      return out;
    },
  },
  transitions: {
    'idle>generating': { ridge: { span: 0.5, ease: 'in' }, ...inT },
    'generating>done': { ...outT, ridge: { delay: 0.25, span: 0.75, ease: 'out' }, spark: { span: 0.8, ease: 'outBack', pop: 0.3 } },
    'done>idle': { spark: { span: 0.5 } },
  },
}));
