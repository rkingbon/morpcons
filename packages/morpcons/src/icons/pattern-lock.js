/** @mc-source  Pattern Lock: idle → drawn — an L-shaped swipe draws through the dot grid, each dot it reaches pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const P = [5, 12, 19];
// order in which the swipe reaches the dots (fraction of the path), null = not on the path
const hit = { '5,5': 0, '5,12': 0.25, '5,19': 0.5, '12,19': 0.75, '19,19': 1 };

const dots = {};
const toDrawn = {};
const toIdle = {};
for (const y of P) {
  for (const x of P) {
    const k = `${x},${y}`;
    const name = `d${x}_${y}`;
    const on = k in hit;
    dots[name] = { d: circle(x, y, 1), fill: 1, origin: [x, y], ...(on ? { drawn: { scale: 1.3 } } : { drawn: { opacity: 0.45 } }) };
    if (on) {
      toDrawn[name] = { delay: hit[k] * 0.7, span: 0.3, ease: 'out', pop: 0.3 };
      toIdle[name] = { delay: (1 - hit[k]) * 0.4, span: 0.4 };
    } else {
      toDrawn[name] = { delay: 0.2, span: 0.6 };
      toIdle[name] = { span: 0.6 };
    }
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'pattern-lock',
  title: 'Pattern Lock',
  category: 'identity',
  tier: 'paid',
  tags: ['pattern lock', 'unlock', 'android', 'gesture', 'dots', 'swipe'],
  states: ['idle', 'drawn'],
  duration: 620,
  parts: {
    swipe: { d: poly([5, 5], [5, 12], [5, 19], [12, 19], [19, 19]), draw: 0, drawn: { draw: 1 } },
    ...dots,
  },
  transitions: {
    'idle>drawn': { swipe: { span: 0.85, ease: 'linear' }, ...toDrawn },
    'drawn>idle': { swipe: { span: 0.6, ease: 'in' }, ...toIdle },
  },
}));
