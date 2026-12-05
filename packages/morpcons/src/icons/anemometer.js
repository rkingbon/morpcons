/** @mc-source  Anemometer: still ↔ spinning — a swirl draws under the cross-bar and the cups start whirling round the post. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Front view: two cups on a bar. While spinning they orbit the post, seen edge-on: x = 12 ± 7·cos(θ).
const Y = 7;
export default registerMorpCon(defineMorpCon({
  name: 'anemometer',
  title: 'Anemometer',
  category: 'sky',
  tier: 'paid',
  tags: ['anemometer', 'wind', 'speed', 'gauge', 'station'],
  states: ['still', 'spinning'],
  duration: 600,
  parts: {
    post: { d: line(12, Y, 12, 21.5) },
    base: { d: line(8.5, 21.5, 15.5, 21.5) },
    bar: { d: line(6.5, Y, 17.5, Y) },
    cupL: { d: circle(4.5, Y, 2) },
    cupR: { d: circle(19.5, Y, 2) },
    swirl: { d: 'M 5 12 C 7 14.2 17 14.2 19 12', draw: 0, spinning: { draw: 1 } },
  },
  transitions: {
    'still>spinning': { swirl: { delay: 0.2, span: 0.8, ease: 'out' } },
    'spinning>still': { swirl: { span: 0.5 } },
  },
  loops: {
    spinning: (t) => {
      const c = 7.5 * (1 - Math.cos(t / 160));
      return { cupL: { x: c }, cupR: { x: -c } };
    },
  },
}));
