/** @mc-source  Medal: idle ↔ awarded — the medal drops on its ribbon, swings, and a shine sweeps the disc with a sparkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, sparkle } from '../shapes.js';

const O = [12, 2];
const MEDAL = ['ribbonL', 'ribbonR', 'disc', 'shine'];

export default registerMorpCon(defineMorpCon({
  name: 'medal',
  title: 'Medal',
  category: 'fitness',
  tier: 'free',
  tags: ['medal', 'award', 'winner', 'achievement', 'gold'],
  states: ['idle', 'awarded'],
  duration: 640,
  parts: {
    ribbonL: { d: poly([7, 2.5], [10.3, 10]), origin: O },
    ribbonR: { d: poly([17, 2.5], [13.7, 10]), origin: O },
    disc: { d: circle(12, 15.5, 5.5), origin: O },
    shine: { d: arc(12, 15.5, 2.6, 190, 260), origin: O, draw: 0, awarded: { draw: 1 } },
    spark: { d: sparkle(19.5, 9.5, 2.4, 0.7), origin: [19.5, 9.5], scale: 0, opacity: 0, awarded: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>awarded': {
      ...Object.fromEntries(MEDAL.map((k) => [k, { span: 1, wiggle: 9 }])),
      shine: { span: 1, ease: 'in', wiggle: 9 },
      spark: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'awarded>idle': { spark: { span: 0.4 }, shine: { span: 0.5 } },
  },
}));
