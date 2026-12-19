/** @mc-source  Drum: idle ↔ hit — both sticks swing down onto the head, the drum bounces and vibration arcs pop out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, line } from '../shapes.js';

const HEAD = 'M 4 12 A 8 2.6 0 0 1 20 12 A 8 2.6 0 0 1 4 12';
const SHELL = 'M 4 12 L 4 18.4 A 8 2.6 0 0 0 20 18.4 L 20 12';
const vib = (a0, a1) => ({ d: arcPath(12, 13, 10, a0, a1), origin: [12, 13], opacity: 0, scale: 0.8, hit: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'drum',
  title: 'Drum',
  category: 'audio-video',
  tier: 'paid',
  tags: ['drum', 'beat', 'percussion', 'rhythm'],
  states: ['idle', 'hit'],
  duration: 520,
  parts: {
    head: { d: HEAD },
    shell: { d: SHELL },
    stickL: { d: line(3, 3, 10, 10), origin: [3, 3], rotate: -24, hit: { rotate: 0 } },
    stickR: { d: line(21, 3, 14, 10), origin: [21, 3], rotate: 24, hit: { rotate: 0 } },
    vibL: vib(196, 222),
    vibR: vib(-42, -16),
  },
  timing: { vibL: { delay: 0.45, span: 0.55, ease: 'outBack' }, vibR: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  transitions: {
    'idle>hit': { stickL: { span: 0.45, ease: 'in' }, stickR: { span: 0.45, ease: 'in' }, head: { delay: 0.4, span: 0.6, hop: -0.8 }, shell: { delay: 0.4, span: 0.6, hop: -0.8 } },
    'hit>idle': { vibL: { delay: 0, span: 0.4 }, vibR: { delay: 0, span: 0.4 }, stickL: { span: 0.8, ease: 'outBack' }, stickR: { span: 0.8, ease: 'outBack' } },
  },
}));
