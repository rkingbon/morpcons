/** @mc-source  Code → Deploy — the `</>` slash swells into a rocket body, the brackets fold in as fins, and it lifts off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly } from '../shapes.js';

// Rocket body: 10 points clockwise from the nose.
const rocket = [
  [12, 2.6, 0.6], [14.4, 5.2], [15.5, 9], [15.4, 13], [14.8, 16.4, 0.3],
  [12, 16.4, 0], [9.2, 16.4, 0.3], [8.6, 13], [8.5, 9], [9.6, 5.2],
];
// The slash of `</>` as a zero-width outline with the same 10 points: down one side, back up the other.
const S0 = [14, 5], S1 = [10, 19];
const at = (t) => [S0[0] + (S1[0] - S0[0]) * t, S0[1] + (S1[1] - S0[1]) * t, 0];
const slash = [at(0), at(0.2), at(0.4), at(0.6), at(0.8), at(1), at(0.8), at(0.6), at(0.4), at(0.2)];

export default registerMorpCon(defineMorpCon({
  name: 'brackets-rocket',
  title: 'Code to Rocket',
  category: 'tech',
  tier: 'paid',
  tags: ['code', 'rocket', 'deploy', 'launch', 'ship', 'release', 'developer', 'brackets', 'build'],
  states: ['code', 'deploy'],
  duration: 680,
  parts: {
    body: { d: blob(slash), deploy: { d: blob(rocket) } },
    finL: { d: poly([8, 7], [3, 12], [8, 17]), deploy: { d: poly([8.5, 11.5], [5.2, 15.6], [8.9, 17.2]) } },
    finR: { d: poly([16, 7], [21, 12], [16, 17]), deploy: { d: poly([15.5, 11.5], [18.8, 15.6], [15.1, 17.2]) } },
    window: { d: circle(12, 9, 1.4), origin: [12, 9], scale: 0, deploy: { scale: 1 } },
    flame: { d: poly([10.7, 19.2], [12, 21.6], [13.3, 19.2]), origin: [12, 19], draw: 0, deploy: { draw: 1 } },
  },
  loops: {
    deploy: (t) => {
      const y = 0.45 * Math.sin(t / 260);
      return {
        body: { y }, finL: { y }, finR: { y }, window: { y },
        flame: { y, scale: 1 + 0.12 * Math.sin(t / 70) },
      };
    },
  },
  transitions: {
    'code>deploy': {
      body: { span: 0.7, ease: 'spring' },
      finL: { delay: 0.1, span: 0.6, ease: 'inOut' },
      finR: { delay: 0.1, span: 0.6, ease: 'inOut' },
      window: { delay: 0.55, span: 0.4, ease: 'outBack' },
      flame: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'deploy>code': {
      flame: { span: 0.2 },
      window: { span: 0.25 },
      body: { delay: 0.15, span: 0.8, ease: 'inOut' },
      finL: { delay: 0.2, span: 0.7, ease: 'inOut' },
      finR: { delay: 0.2, span: 0.7, ease: 'inOut' },
    },
  },
}));
