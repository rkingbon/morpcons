/** @mc-source  Contract: unsigned ↔ signed — a signature scribbles across the page and the seal beside it stamps solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'contract',
  title: 'Contract',
  category: 'documents',
  tier: 'paid',
  tags: ['contract', 'agreement', 'sign', 'legal', 'terms'],
  states: ['unsigned', 'signed'],
  duration: 640,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    l1: { d: line(8, 8, 10.5, 8) },
    l2: { d: line(8, 11.5, 16, 11.5) },
    sig: { d: poly([8, 17.5], [9.3, 15], [10.3, 17.5], [11.6, 15.2], [12.4, 17.3]), draw: 0, signed: { draw: 1 } },
    seal: { d: circle(15.8, 16.5, 1.6), origin: [15.8, 16.5], signed: { fill: 1 } },
  },
  timing: { sig: { span: 0.6, ease: 'inOut' }, seal: { delay: 0.6, span: 0.4 } },
  transitions: { 'unsigned>signed': { seal: { pop: 0.3, delay: 0.6, span: 0.4 } } },
}));
