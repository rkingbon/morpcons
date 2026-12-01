/** @mc-source  Windmill: still ↔ turning — the four sails spin up around the hub on the tapered tower and keep turning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

const HUB = [12, 9.5];
const sail = (a) => {
  const [x1, y1] = polar(HUB[0], HUB[1], 2.6, a);
  const [x2, y2] = polar(HUB[0], HUB[1], 7.2, a);
  const [nx, ny] = polar(0, 0, 2, a + 90);
  return { d: polygon([x1, y1], [x2, y2], [x2 + nx, y2 + ny], [x1 + nx * 0.6 + (x2 - x1) * 0.15, y1 + ny * 0.6 + (y2 - y1) * 0.15]), origin: HUB, turning: { rotate: 90 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'windmill',
  title: 'Windmill',
  category: 'architecture',
  tier: 'paid',
  tags: ['windmill', 'mill', 'farm', 'rural', 'sails'],
  states: ['still', 'turning'],
  duration: 650,
  parts: {
    tower: { d: 'M 7.5 21 L 9.5 12.5 M 14.5 12.5 L 16.5 21' },
    ground: { d: 'M 5 21 L 19 21' },
    door: { d: 'M 11 21 L 11 18.5 A 1 1 0 0 1 13 18.5 L 13 21' },
    s0: sail(-135),
    s1: sail(-45),
    s2: sail(45),
    s3: sail(135),
    hub: { d: circle(12, 9.5, 1), fill: 1 },
  },
  loops: {
    turning: (t) => {
      const r = t * 0.3;
      return { s0: { rotate: r }, s1: { rotate: r }, s2: { rotate: r }, s3: { rotate: r } };
    },
  },
  timing: {
    s0: { ease: 'in' },
    s1: { ease: 'in' },
    s2: { ease: 'in' },
    s3: { ease: 'in' },
  },
  transitions: {
    'turning>still': { s0: { ease: 'out' }, s1: { ease: 'out' }, s2: { ease: 'out' }, s3: { ease: 'out' } },
  },
}));
