/** @mc-source  Bomb: idle → lit → boom — a spark burns down the fuse, then the round body bursts into a spiky blast. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, polar, polygon, sparkle } from '../shapes.js';

const N = 24;
// Bomb body and blast share one 24-point polygon: round, then spiky.
const ring = (cx, cy, r) => polygon(...Array.from({ length: N }, (_, i) => polar(cx, cy, r, -90 + (i * 360) / N)));
const star = polygon(...Array.from({ length: N }, (_, i) => polar(12, 12, i % 2 ? 5.6 : 10, -90 + (i * 360) / N)));
const fuse = 'M 16.2 8.3 C 17.4 5.4 20.4 7 20 3.4';
// Spark sits at the fuse end when lit begins, then partway down it.
const fuseAt = (t) => {
  const P = [[16.2, 8.3], [17.4, 5.4], [20.4, 7], [20, 3.4]], u = 1 - t;
  return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
};
const [sx, sy] = fuseAt(0.55);

export default registerMorpCon(defineMorpCon({
  name: 'bomb',
  title: 'Bomb',
  category: 'games',
  tier: 'paid',
  tags: ['bomb', 'explosive', 'fuse', 'blast'],
  states: ['idle', 'lit', 'boom'],
  revert: { boom: 1600 },
  duration: 520,
  parts: {
    body: { d: ring(10, 14, 7), boom: { d: star } },
    cap: { d: polygon([13.4, 8.9], [15.1, 7.2], [17.3, 9.4], [15.6, 11.1]), boom: { opacity: 0 } },
    shine: { d: arc(10, 14, 4.2, 195, 245), boom: { opacity: 0 } },
    fuse: { d: fuse, lit: { draw: 0.55 }, boom: { draw: 0 } },
    spark: { d: sparkle(20, 3.4, 2.2, 0.75), origin: [sx, sy], fill: 1, opacity: 0, scale: 0.3, lit: { d: sparkle(sx, sy, 2.2, 0.75), opacity: 1, scale: 1 }, boom: { d: sparkle(sx, sy, 2.2, 0.75), opacity: 0, scale: 0.3 } },
    core: { d: sparkle(12, 12, 3, 1.1), origin: [12, 12], fill: 1, opacity: 0, scale: 0.2, boom: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>lit': { spark: { span: 0.5, ease: 'outBack' }, fuse: { delay: 0.1, span: 0.9, ease: 'linear' } },
    'lit>boom': {
      fuse: { span: 0.3, ease: 'linear' }, spark: { span: 0.3 }, cap: { span: 0.3 }, shine: { span: 0.3 },
      body: { delay: 0.25, span: 0.75, ease: 'outBack' }, core: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'boom>idle': { core: { span: 0.4 }, body: { delay: 0.1, span: 0.7 }, cap: { delay: 0.5, span: 0.5 }, shine: { delay: 0.5, span: 0.5 }, fuse: { delay: 0.5, span: 0.5 } },
  },
  loops: {
    lit: (t) => ({ spark: { scale: 0.8 + 0.25 * Math.abs(Math.sin(t / 90)), rotate: t * 0.2 } }),
  },
}));
