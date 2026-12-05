/** @mc-source  Garage Door: closed ↔ open — the panel lines roll up one after another into a single band at the top of the opening. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const panel = (y, fade) => ({ d: line(7, y, 17, y), open: { d: line(7, 14.3, 17, 14.3), opacity: fade ? 0 : 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'garage-door',
  title: 'Garage Door',
  category: 'household',
  tier: 'paid',
  tags: ['garage', 'door', 'opener', 'car', 'home'],
  states: ['closed', 'open'],
  duration: 640,
  parts: {
    roof: { d: poly([2.5, 10], [12, 3.5], [21.5, 10]) },
    walls: { d: 'M 4.5 9 L 4.5 21 M 19.5 9 L 19.5 21' },
    opening: { d: poly([7, 21], [7, 12], [17, 12], [17, 21]) },
    p1: panel(14.6, false),
    p2: panel(17.6, true),
    p3: panel(20.6, true),
  },
  transitions: {
    'closed>open': {
      p1: { delay: 0.3, span: 0.7, ease: 'out' },
      p2: { delay: 0.15, span: 0.75, ease: 'inOut' },
      p3: { span: 0.85, ease: 'inOut' },
    },
    'open>closed': {
      p1: { span: 0.6, ease: 'inOut' },
      p2: { delay: 0.1, span: 0.75, ease: 'inOut' },
      p3: { delay: 0.15, span: 0.85, ease: 'out' },
    },
  },
}));
