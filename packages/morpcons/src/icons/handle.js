/** @mc-source  Username: available ↔ taken — the check beside the @ swings into an x with a shake. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const B = [18, 18];

export default registerMorpCon(defineMorpCon({
  name: 'handle',
  title: 'Username',
  category: 'identity',
  tier: 'paid',
  tags: ['username', 'handle', 'at', 'available', 'taken', 'profile name'],
  states: ['available', 'taken'],
  duration: 500,
  parts: {
    room: { role: 'mask', d: circle(18, 18, 3.6), fill: 1, maskWidth: 1 },
    inner: { d: circle(11, 11, 3.5), mask: 'room' },
    outer: { d: 'M 14.5 7.5 L 14.5 12.5 A 2.5 2.5 0 0 0 19.5 12.5 L 19.5 11 A 8.5 8.5 0 1 0 15.5 18.2', mask: 'room' },
    m1: { d: poly([15.2, 18], [17, 19.8], [20.8, 16]), origin: B, taken: { d: poly([16, 16], [18, 18], [20, 20]) } },
    m2: { d: line(20, 16, 16, 20), origin: B, draw: 0, taken: { draw: 1 } },
  },
  transitions: {
    'available>taken': { m1: { span: 0.6, ease: 'inOut', shake: 1 }, m2: { delay: 0.35, span: 0.55, ease: 'out', shake: 1 } },
    'taken>available': { m2: { span: 0.35 }, m1: { delay: 0.2, span: 0.8, ease: 'outBack', pop: 0.15 } },
  },
}));
