/** @mc-source  Access Badge: idle → tapped — the lanyard badge swings toward the reader and contactless arcs flash out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const PIVOT = [12, 5.5];
const swing = { x: -3, rotate: -10 };
const arcs = { draw: 0, opacity: 0, tapped: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'access-badge',
  title: 'Access Badge',
  category: 'identity',
  tier: 'paid',
  tags: ['access badge', 'keycard', 'lanyard', 'employee', 'door access', 'nfc'],
  states: ['idle', 'tapped'],
  revert: { tapped: 1600 },
  duration: 560,
  parts: {
    strap: { d: line(8.5, 2, 10.5, 6.5) + ' ' + line(15.5, 2, 13.5, 6.5), origin: PIVOT, tapped: swing },
    card: { d: rect(6.5, 7.5, 11, 14, 2), origin: PIVOT, tapped: swing },
    photo: { d: circle(12, 12, 2), origin: PIVOT, tapped: swing },
    name: { d: 'M 9 18.5 A 3 3 0 0 1 15 18.5', origin: PIVOT, tapped: swing },
    near: { d: arc(14.5, 12, 4, -40, 40), ...arcs },
    far: { d: arc(14.5, 12, 7, -35, 35), ...arcs },
  },
  transitions: {
    'idle>tapped': {
      strap: { span: 0.55, ease: 'outBack' },
      card: { span: 0.55, ease: 'outBack' },
      photo: { span: 0.55, ease: 'outBack' },
      name: { span: 0.55, ease: 'outBack' },
      near: { delay: 0.4, span: 0.4, ease: 'out' },
      far: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'tapped>idle': {
      far: { span: 0.35 },
      near: { span: 0.35 },
      strap: { delay: 0.25, span: 0.75, ease: 'spring' },
      card: { delay: 0.25, span: 0.75, ease: 'spring' },
      photo: { delay: 0.25, span: 0.75, ease: 'spring' },
      name: { delay: 0.25, span: 0.75, ease: 'spring' },
    },
  },
}));
