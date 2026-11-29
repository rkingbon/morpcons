/** @mc-source  Gift: closed ↔ open — the lid lifts and tilts, the bow pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const lidOpen = { y: -3, rotate: -10 };
const hinge = [3.5, 12];

export default registerMorpCon(defineMorpCon({
  name: 'gift',
  title: 'Gift',
  category: 'commerce',
  tier: 'paid',
  tags: ['gift', 'present', 'reward', 'surprise', 'birthday', 'bonus', 'open', 'box'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    body: { d: 'M 19 13.5 L 19 19 A 2 2 0 0 1 17 21 L 7 21 A 2 2 0 0 1 5 19 L 5 13.5' },
    ribbon: { d: line(12, 13.5, 12, 21) },
    lid: { d: rect(3.5, 10, 17, 3.5, 1), origin: hinge, open: lidOpen },
    lidRibbon: { d: line(12, 10, 12, 13.5), origin: hinge, open: lidOpen },
    bowL: { d: 'M 12 10 C 10.5 6.5 7.2 6.6 7.7 8.5 C 8 9.6 10.2 10 12 10', origin: hinge, open: lidOpen },
    bowR: { d: 'M 12 10 C 13.5 6.5 16.8 6.6 16.3 8.5 C 16 9.6 13.8 10 12 10', origin: hinge, open: lidOpen },
  },
  timing: { lid: { ease: 'outBack' }, lidRibbon: { ease: 'outBack' }, bowL: { ease: 'outBack' }, bowR: { ease: 'outBack' } },
  transitions: {
    'closed>open': { bowL: { pop: 0.25, ease: 'outBack' }, bowR: { pop: 0.25, ease: 'outBack' } },
    'open>closed': { lid: { ease: 'out' }, lidRibbon: { ease: 'out' }, bowL: { ease: 'out' }, bowR: { ease: 'out' }, body: { delay: 0.6, span: 0.4, pop: 0.04 } },
  },
}));
