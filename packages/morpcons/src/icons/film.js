/** @mc-source  Film reel: idle ↔ playing — the reel winds up a quarter turn, then keeps spinning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 11];
const spin = { origin: C, playing: { rotate: 90 } };

const holes = {};
for (let i = 0; i < 4; i++) {
  const [x, y] = polar(C[0], C[1], 4.2, -90 + i * 90);
  holes[`h${i}`] = { d: circle(x, y, 1.2), fill: 1, ...spin };
}

export default registerMorpCon(defineMorpCon({
  name: 'film',
  title: 'Film Reel',
  category: 'audio-video',
  tier: 'paid',
  tags: ['film', 'reel', 'movie', 'cinema', 'video', 'playing', 'reel to reel', 'footage'],
  states: ['idle', 'playing'],
  duration: 600,
  parts: {
    reel: { d: circle(C[0], C[1], 8) },
    tail: { d: line(12, 19, 21, 19), origin: [12, 19] },
    hub: { d: circle(C[0], C[1], 0.6), fill: 1, ...spin },
    ...holes,
  },
  timing: Object.fromEntries(['hub', ...Object.keys(holes)].map((k) => [k, { ease: 'inOut' }])),
  transitions: {
    'idle>playing': { tail: { shake: 0.8 } },
  },
  loops: {
    playing: (t) => Object.fromEntries(['hub', ...Object.keys(holes)].map((k) => [k, { rotate: t * 0.3 }])),
  },
}));
