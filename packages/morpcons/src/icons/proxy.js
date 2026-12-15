/** @mc-source  Proxy: off → on — the arrowhead travels through the box and the line continues out the far side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'proxy',
  title: 'Proxy',
  category: 'networks',
  tier: 'paid',
  tags: ['proxy', 'gateway', 'forward', 'relay', 'tunnel', 'middle'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    box: { d: rect(9, 6.5, 6, 11, 1.5), origin: [12, 12] },
    inLine: { d: line(2.5, 12, 7, 12) },
    outLine: { d: line(17, 12, 21.5, 12), draw: 0, on: { draw: 1 } },
    head: { d: poly([4.5, 9.5], [7, 12], [4.5, 14.5]), on: { d: poly([19, 9.5], [21.5, 12], [19, 14.5]) } },
  },
  transitions: {
    'off>on': {
      head: { span: 0.75, ease: 'inOut' },
      box: { delay: 0.25, span: 0.4, pop: 0.06 },
      outLine: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'on>off': { outLine: { span: 0.5 }, head: { span: 0.8, ease: 'inOut' } },
  },
}));
