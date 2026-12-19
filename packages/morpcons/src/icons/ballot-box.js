/** @mc-source  Ballot Box: empty ↔ cast — the folded ballot slides down through the slot and a check draws on the box front. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const CHECK = poly([9.3, 15.8], [11.2, 17.7], [14.8, 14.1]);

export default registerMorpCon(defineMorpCon({
  name: 'ballot-box',
  title: 'Ballot Box',
  category: 'community',
  tier: 'paid',
  tags: ['ballot', 'election', 'vote', 'cast vote', 'democracy', 'poll'],
  states: ['empty', 'cast'],
  duration: 800,
  parts: {
    slot: { role: 'mask', d: rect(8.6, 9.5, 6.8, 3), fill: 1, maskWidth: 0.1 },
    body: { d: rect(4, 11, 16, 10, 2), mask: 'slot' },
    ballot: { d: rect(9.5, 2.5, 5, 6.5, 0.8), cast: { d: rect(9.5, 11, 5, 0, 0), opacity: 0 } },
    fold: { d: line(11, 5.75, 13, 5.75), cast: { d: line(11, 11, 13, 11), opacity: 0 } },
    check: { d: CHECK, draw: 0, cast: { draw: 1 } },
  },
  timing: { ballot: { span: 0.55, ease: 'in' }, fold: { span: 0.55, ease: 'in' }, check: { delay: 0.5, span: 0.5, ease: 'out' } },
  transitions: { 'cast>empty': { check: { delay: 0, span: 0.4 }, ballot: { delay: 0.3, span: 0.6, ease: 'out' }, fold: { delay: 0.3, span: 0.6, ease: 'out' } } },
}));
