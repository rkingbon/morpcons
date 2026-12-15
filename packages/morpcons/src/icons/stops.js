/** @mc-source  Stops: one → two → three — extra stop dots pop onto the route line one at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const P = [[6.4, 16.6], [14, 19.5], [10, 4.5], [17.6, 7.4]];
const at = (t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
};
const route = `M ${P[0].join(' ')} C ${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')}`;
// a stop dot at curve position t (r = 0 hides it at that spot)
const stop = (t, r = 1.4) => { const [x, y] = at(t); return circle(x, y, r); };

export default registerMorpCon(defineMorpCon({
  name: 'stops',
  title: 'Stops',
  category: 'maps',
  tier: 'paid',
  tags: ['stops', 'multi', 'stop', 'route', 'add', 'waypoints'],
  states: ['one', 'two', 'three'],
  duration: 520,
  parts: {
    start: { d: circle(4.6, 18.4, 2.4) },
    end: { d: circle(19.4, 5.6, 2.4) },
    route: { d: route },
    s1: { d: stop(0.5), fill: 1, two: { d: stop(0.3) }, three: { d: stop(0.24) } },
    s2: { d: stop(0.7, 0), fill: 1, two: { d: stop(0.7) }, three: { d: stop(0.5) } },
    s3: { d: stop(0.76, 0), fill: 1, three: { d: stop(0.76) } },
  },
  transitions: {
    'one>two': { s1: { span: 0.6, ease: 'inOut' }, s2: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'two>three': { s1: { span: 0.6, ease: 'inOut' }, s2: { span: 0.6, ease: 'inOut' }, s3: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'three>one': { s3: { span: 0.4, ease: 'in' }, s2: { span: 0.6, ease: 'in' }, s1: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
