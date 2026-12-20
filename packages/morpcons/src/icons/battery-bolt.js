/** @mc-source  Battery → Bolt → Full — the empty battery's outline jolts into a lightning bolt, then settles back as a battery filling with bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Battery: rounded body with a terminal nub on the right, 8 points clockwise from top-left.
const battery = [
  [3, 6.5, 0.3], [18, 6.5, 0.3], [18, 9.5, 0], [20.5, 9.5, 0.3],
  [20.5, 14.5, 0.3], [18, 14.5, 0], [18, 17.5, 0.3], [3, 17.5, 0.3],
];
// Lightning bolt: 6 corners plus 2 points on the long diagonals, lined up with the battery.
const bolt = align(
  resample([[13, 2.5, 0.15], [4.5, 13.5, 0.15], [11.5, 13.5, 0.15], [10.5, 21.5, 0.15], [19.5, 10.5, 0.15], [12.5, 10.5, 0.15]], 8),
  battery,
);

const bar = (x) => ({ d: line(x, 10.5, x, 13.5), origin: [x, 12], scale: 0, full: { scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'battery-bolt',
  title: 'Battery to Bolt',
  category: 'tech',
  tier: 'free',
  tags: ['battery', 'bolt', 'charging', 'power', 'energy', 'lightning', 'full', 'charge', 'electric'],
  states: ['empty', 'charging', 'full'],
  duration: 640,
  parts: {
    body: { d: blob(battery), origin: [12, 12], charging: { d: blob(bolt) }, full: { d: blob(battery) } },
    b0: bar(6.5),
    b1: bar(10.25),
    b2: bar(14),
  },
  loops: {
    charging: (t) => ({ body: { scale: 1 + 0.035 * Math.sin(t / 160) } }),
  },
  transitions: {
    'empty>charging': {
      body: { span: 0.8, ease: 'inOut', pop: 0.08 },
    },
    'charging>full': {
      body: { span: 0.6, ease: 'inOut' },
      b0: { delay: 0.5, span: 0.3, ease: 'outBack' },
      b1: { delay: 0.6, span: 0.3, ease: 'outBack' },
      b2: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'full>charging': {
      b2: { span: 0.2 },
      b1: { delay: 0.05, span: 0.2 },
      b0: { delay: 0.1, span: 0.2 },
      body: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
    'charging>empty': {
      body: { span: 0.7, ease: 'inOut' },
    },
    'empty>full': {
      b0: { delay: 0.1, span: 0.35, ease: 'outBack' },
      b1: { delay: 0.3, span: 0.35, ease: 'outBack' },
      b2: { delay: 0.5, span: 0.35, ease: 'outBack' },
      body: { delay: 0.55, span: 0.45, hop: 1.5 },
    },
    'full>empty': {
      b2: { span: 0.35, ease: 'in' },
      b1: { delay: 0.2, span: 0.35, ease: 'in' },
      b0: { delay: 0.4, span: 0.35, ease: 'in' },
    },
  },
}));
