/** @mc-source  Door Sensor: closed ↔ open — the door swings open, its sensor block parts from the frame block and a pulse fires. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, polygon, rect } from '../shapes.js';

const wave = (r) => ({ d: arc(17, 11, r, -50, 50), opacity: 0, draw: 0, open: { opacity: 1, draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'door-sensor',
  title: 'Door Sensor',
  category: 'privacy',
  tier: 'paid',
  tags: ['door sensor', 'contact sensor', 'open close', 'smart home', 'entry', 'alarm'],
  states: ['closed', 'open'],
  duration: 750,
  parts: {
    frame: { d: poly([3, 21], [3, 3], [14, 3], [14, 21]) },
    door: {
      d: polygon([3, 3], [14, 3], [14, 21], [3, 21]),
      open: { d: polygon([3, 3], [8.5, 5.5], [8.5, 18.5], [3, 21]) },
    },
    near: { d: rect(10.5, 9, 2, 4, 0.6), open: { d: rect(6.5, 9.5, 1, 3.4, 0.4) } },
    fixed: { d: rect(16, 9, 2, 4, 0.6) },
    w1: wave(3.5),
    w2: wave(6),
  },
  transitions: {
    'closed>open': {
      door: { span: 0.6, ease: 'out' },
      near: { span: 0.6, ease: 'out' },
      w1: { delay: 0.45, span: 0.4, ease: 'out' },
      w2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'open>closed': { w1: { span: 0.3 }, w2: { span: 0.3 }, door: { delay: 0.2, span: 0.8 }, near: { delay: 0.2, span: 0.8 } },
  },
}));
