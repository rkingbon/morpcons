/** @mc-source  Record Call: idle ↔ recording — the record button beside the handset fills to a dot and a timer ring sweeps around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'call-record',
  title: 'Record Call',
  category: 'messaging',
  tier: 'paid',
  tags: ['record call', 'call recording', 'voice record', 'phone', 'compliance', 'record'],
  states: ['idle', 'recording'],
  duration: 560,
  parts: {
    handset: { d: handset },
    dot: { d: circle(17.5, 6.5, 3.5), origin: [17.5, 6.5], recording: { d: circle(17.5, 6.5, 1.6), fill: 1 } },
    ring: { d: arc(17.5, 6.5, 4.5, -90, 270), origin: [17.5, 6.5], draw: 0, recording: { draw: 1 } },
  },
  transitions: {
    'idle>recording': { dot: { span: 0.5, ease: 'outBack' }, ring: { delay: 0.3, span: 0.7, ease: 'inOut' } },
    'recording>idle': { ring: { span: 0.45 }, dot: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
  loops: {
    recording: (t) => ({ dot: { opacity: 0.6 + 0.4 * Math.cos(t / 260) } }),
  },
}));
