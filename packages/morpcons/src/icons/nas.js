/** @mc-source  Network Storage: idle ↔ syncing — the two drive lights come on and blink in turn while data moves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const DIM = 0.3;

export default registerMorpCon(defineMorpCon({
  name: 'nas',
  title: 'Network Storage',
  category: 'networks',
  tier: 'paid',
  tags: ['nas', 'storage', 'network drive', 'backup', 'file server', 'share'],
  states: ['idle', 'syncing'],
  duration: 520,
  parts: {
    box: { d: rect(3, 3, 18, 13, 2.5) },
    divider: { d: line(3, 9.5, 21, 9.5) },
    slot1: { d: line(6.5, 6.25, 11, 6.25) },
    slot2: { d: line(6.5, 12.75, 11, 12.75) },
    led1: { d: circle(17, 6.25, 0.9), fill: 1, origin: [17, 6.25], opacity: DIM, syncing: { opacity: 1 } },
    led2: { d: circle(17, 12.75, 0.9), fill: 1, origin: [17, 12.75], opacity: DIM, syncing: { opacity: 1 } },
    stem: { d: line(12, 16, 12, 20) },
    link: { d: line(4, 20, 20, 20) },
  },
  loops: {
    syncing: (t) => {
      const p = (t / 1100) % 1;
      const blink = (ph) => 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.cos((p + ph) * Math.PI * 2), 2);
      return {
        led1: { opacity: blink(0) },
        led2: { opacity: blink(0.5) },
      };
    },
  },
  transitions: {
    'idle>syncing': { led1: { span: 0.4, pop: 0.5 }, led2: { delay: 0.2, span: 0.4, pop: 0.5 } },
    'syncing>idle': { led1: { span: 0.4 }, led2: { span: 0.4 } },
  },
}));
