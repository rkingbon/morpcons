/** @mc-source  Drill: idle ↔ drilling — the trigger pulls in, the bit chatters and motion lines streak past it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// side view, bit to the right, pistol grip down to a battery base
const body =
  'M 5 4.5 L 14.5 4.5 L 14.5 10.5 L 10 10.5 L 11 16.5 L 5.5 16.5 L 6.5 10.5 L 5 10.5 C 3.9 10.5 3 9.6 3 8.5 L 3 6.5 C 3 5.4 3.9 4.5 5 4.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'drill',
  title: 'Drill',
  category: 'workshop',
  tier: 'free',
  tags: ['drill', 'power', 'tool', 'bore'],
  states: ['idle', 'drilling'],
  duration: 460,
  parts: {
    body: { d: body },
    base: { d: rect(4, 16.5, 8.5, 4, 1.5) },
    chuck: { d: line(16.5, 6, 16.5, 9) },
    bit: { d: line(16.5, 7.5, 21, 7.5), origin: [16.5, 7.5] },
    trigger: { d: line(10.5, 12, 12.5, 12), drilling: { d: line(10.5, 12, 11.2, 12) } },
    moveA: { d: line(19, 4, 19, 4), opacity: 0, drilling: { d: line(17.5, 4, 21, 4), opacity: 1 } },
    moveB: { d: line(19, 11, 19, 11), opacity: 0, drilling: { d: line(17.5, 11, 21, 11), opacity: 1 } },
  },
  loops: {
    drilling: (t) => ({
      bit: { y: 0.35 * Math.sin(t / 25) },
      moveA: { x: -0.8 * ((t / 220) % 1), opacity: 1 - 0.6 * ((t / 220) % 1) },
      moveB: { x: -0.8 * (((t / 220) + 0.5) % 1), opacity: 1 - 0.6 * (((t / 220) + 0.5) % 1) },
    }),
  },
  transitions: {
    'idle>drilling': {
      trigger: { span: 0.3 },
      moveA: { delay: 0.3, span: 0.6, ease: 'out' },
      moveB: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'drilling>idle': { moveA: { span: 0.4 }, moveB: { span: 0.4 }, trigger: { delay: 0.3, span: 0.5, ease: 'outBack' } },
  },
}));
