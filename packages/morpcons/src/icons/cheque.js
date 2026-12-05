/** @mc-source  Cheque: blank ↔ signed — a signature scribbles across the bottom line and the cheque gives a small nod. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cheque',
  title: 'Cheque',
  category: 'money',
  tier: 'paid',
  tags: ['cheque', 'check', 'payment', 'sign', 'bank'],
  states: ['blank', 'signed'],
  duration: 640,
  parts: {
    paper: { d: rect(2, 5, 20, 14, 2.5), origin: [12, 19] },
    payee: { d: line(5.5, 9, 12, 9) },
    amount: { d: line(15.5, 9, 18.5, 9) },
    base: { d: line(12, 15.5, 18.5, 15.5) },
    sig: {
      d: 'M 5.5 15.5 C 6.2 13.4 7.4 11.8 8 12.6 C 8.6 13.4 7.4 15.6 8.4 15.4 C 9.3 15.2 9.6 13.2 10.4 13.4 C 11.2 13.6 10.6 15.2 11.4 15.1 C 12.4 15 13.2 13.4 14.6 13.2',
      draw: 0, signed: { draw: 1 },
    },
  },
  transitions: {
    'blank>signed': { sig: { span: 0.8, ease: 'inOut' }, paper: { delay: 0.75, span: 0.25, pop: 0.03 } },
    'signed>blank': { sig: { span: 0.45 } },
  },
}));
