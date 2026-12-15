/** @mc-source  Acknowledge: unread ↔ acknowledged — the ringing bell and swinging clapper fall still and a check lands on its side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly } from '../shapes.js';

const CHECK = poly([14.6, 17.6], [17.1, 20.1], [21.4, 14.8]);
const land = { y: -5, opacity: 0, acknowledged: { y: 0, opacity: 1 } };
const wave = (a0, a1) => ({ d: arc(11, 10.5, 9.5, a0, a1), acknowledged: { opacity: 0, draw: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'acknowledge',
  title: 'Acknowledge',
  category: 'alerts',
  tier: 'paid',
  tags: ['acknowledge', 'ack', 'seen', 'confirm', 'alert', 'read'],
  states: ['unread', 'acknowledged'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: CHECK, maskWidth: 2.4, ...land },
    bell: { d: 'M 5 16.5 L 5 11 A 6 6 0 0 1 17 11 L 17 16.5 L 18.5 18 L 3.5 18 Z', origin: [11, 4], mask: 'm' },
    clapper: { d: 'M 9.2 21 A 2 2 0 0 0 12.8 21', origin: [11, 18], mask: 'm' },
    waveL: wave(200, 235),
    waveR: wave(305, 340),
    check: { d: CHECK, ...land },
  },
  loops: {
    unread: (t) => {
      const s = Math.sin(t / 110);
      return { bell: { rotate: s * 6 }, clapper: { rotate: s * 6, x: -s * 1.2 }, waveL: { opacity: 0.5 + 0.5 * Math.max(0, -s) }, waveR: { opacity: 0.5 + 0.5 * Math.max(0, s) } };
    },
  },
  timing: {
    waveL: { span: 0.35, ease: 'in' },
    waveR: { span: 0.35, ease: 'in' },
    m: { delay: 0.35, span: 0.55, ease: 'outBack' },
    check: { delay: 0.35, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'acknowledged>unread': { m: { delay: 0, span: 0.4, ease: 'in' }, check: { delay: 0, span: 0.4, ease: 'in' }, waveL: { delay: 0.4, span: 0.5, ease: 'out' }, waveR: { delay: 0.4, span: 0.5, ease: 'out' } },
  },
}));
