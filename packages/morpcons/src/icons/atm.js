/** @mc-source  ATM: idle ↔ dispensing — a banknote slides down out of the machine's slot, the screen line blinking as it pays out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const cut = { mask: 'slot' };

export default registerMorpCon(defineMorpCon({
  name: 'atm',
  title: 'ATM',
  category: 'money',
  tier: 'paid',
  tags: ['atm', 'cash machine', 'withdraw', 'cashpoint', 'bank'],
  states: ['idle', 'dispensing'],
  duration: 620,
  parts: {
    // The machine hides the note until it comes out below the slot.
    slot: { role: 'mask', d: rect(2.5, 3, 19, 9.5, 2.5), fill: 1 },
    body: { d: rect(2.5, 3, 19, 9.5, 2.5) },
    screen: { d: line(7, 7.75, 17, 7.75), dispensing: { d: line(7, 7.75, 12, 7.75) } },
    note: { d: rect(7, 2, 10, 10, 1.5), ...cut, dispensing: { d: rect(7, 11, 10, 10, 1.5) } },
    mark: { d: circle(12, 7, 1.6), ...cut, dispensing: { d: circle(12, 16.5, 1.6) } },
  },
  transitions: {
    'idle>dispensing': { screen: { span: 0.35 }, note: { delay: 0.2, span: 0.8, ease: 'out' }, mark: { delay: 0.2, span: 0.8, ease: 'out' } },
    'dispensing>idle': { note: { span: 0.6, ease: 'in' }, mark: { span: 0.6, ease: 'in' }, screen: { delay: 0.5, span: 0.5 } },
  },
}));
