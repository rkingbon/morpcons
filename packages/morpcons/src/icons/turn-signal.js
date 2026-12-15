/** @mc-source  Turn Signal: off → left → right — the arrow on the chosen side fills and blinks; the other stays an outline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const left = polygon([2.5, 12], [7, 7.5], [7, 10], [10.5, 10], [10.5, 14], [7, 14], [7, 16.5]);
const right = polygon([21.5, 12], [17, 7.5], [17, 10], [13.5, 10], [13.5, 14], [17, 14], [17, 16.5]);
const blink = (t) => (Math.floor(t / 380) % 2 ? 0.25 : 1);

export default registerMorpCon(defineMorpCon({
  name: 'turn-signal',
  title: 'Turn Signal',
  category: 'vehicles',
  tier: 'paid',
  tags: ['turn', 'signal', 'indicator', 'blinker', 'direction'],
  states: ['off', 'left', 'right'],
  duration: 360,
  parts: {
    left: { d: left, origin: [6.5, 12], left: { fill: 1 } },
    right: { d: right, origin: [17.5, 12], right: { fill: 1 } },
  },
  loops: {
    left: (t) => ({ left: { opacity: blink(t) } }),
    right: (t) => ({ right: { opacity: blink(t) } }),
  },
  transitions: {
    'off>left': { left: { pop: 0.12 } },
    'left>right': { right: { pop: 0.12 } },
  },
}));
