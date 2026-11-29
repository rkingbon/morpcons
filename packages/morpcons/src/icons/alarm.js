/** @mc-source  Alarm: off ↔ ringing — the slash clears and the clock rattles with motion lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const o = { origin: [12, 13.5], mask: 'gap' };
const rattle = (t) => ({ rotate: 7 * Math.sin(t / 32) * (0.6 + 0.4 * Math.sin(t / 260)) });
const buzz = (t, ph) => ({ opacity: 0.5 + 0.5 * Math.sin(t / 90 + ph) });

export default registerMorpCon(defineMorpCon({
  name: 'alarm',
  title: 'Alarm',
  category: 'data',
  tier: 'paid',
  tags: ['alarm', 'alarm clock', 'wake up', 'reminder', 'ringing', 'snooze', 'off', 'time'],
  states: ['off', 'ringing'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, ringing: { draw: 0 } },
    face: { d: circle(12, 13.5, 7), ...o },
    hands: { d: poly([12, 10.5], [12, 13.5], [14, 15]), ...o },
    bellL: { d: line(5, 3.5, 2.5, 6), ...o },
    bellR: { d: line(19, 3.5, 21.5, 6), ...o },
    legL: { d: line(7.2, 19, 5.5, 21), ...o },
    legR: { d: line(16.8, 19, 18.5, 21), ...o },
    waveL: { d: line(2.5, 11.5, 2.5, 15.5), draw: 0, ringing: { draw: 1 } },
    waveR: { d: line(21.5, 11.5, 21.5, 15.5), draw: 0, ringing: { draw: 1 } },
    slash: { d: slash, draw: 1, ringing: { draw: 0 } },
  },
  loops: {
    ringing: (t) => {
      const r = rattle(t);
      return { face: r, hands: r, bellL: r, bellR: r, legL: r, legR: r, waveL: buzz(t, 0), waveR: buzz(t, Math.PI) };
    },
  },
  transitions: {
    'off>ringing': {
      slash: { span: 0.4 }, gap: { span: 0.4 },
      face: { wiggle: 12 }, hands: { wiggle: 12 }, bellL: { wiggle: 12 }, bellR: { wiggle: 12 }, legL: { wiggle: 12 }, legR: { wiggle: 12 },
      waveL: { delay: 0.3, span: 0.5, ease: 'out' }, waveR: { delay: 0.3, span: 0.5, ease: 'out' },
    },
    'ringing>off': { waveL: { span: 0.3 }, waveR: { span: 0.3 }, slash: { delay: 0.2, span: 0.7, ease: 'out' }, gap: { delay: 0.2, span: 0.7, ease: 'out' } },
  },
}));
