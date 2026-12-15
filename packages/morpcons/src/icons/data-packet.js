/** @mc-source  Data Packet: idle → sent — the packet rides along the link from one node and lands on the other, which lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const HOP = 11;

export default registerMorpCon(defineMorpCon({
  name: 'data-packet',
  title: 'Data Packet',
  category: 'networks',
  tier: 'paid',
  tags: ['packet', 'data', 'send', 'transmit', 'payload', 'network'],
  states: ['idle', 'sent'],
  duration: 620,
  revert: { sent: 1600 },
  parts: {
    from: { d: circle(4.5, 19, 2), origin: [4.5, 19], fill: 1, sent: { fill: 0 } },
    track: { d: line(8.5, 19, 15.5, 19) },
    to: { d: circle(19.5, 19, 2), origin: [19.5, 19], sent: { fill: 1 } },
    box: { d: rect(2.5, 4, 9, 9, 2), sent: { x: HOP } },
    dot: { d: circle(7, 8.5, 1), fill: 1, sent: { x: HOP } },
  },
  transitions: {
    'idle>sent': {
      from: { span: 0.4 },
      box: { span: 0.75, ease: 'inOut', hop: 1.5 },
      dot: { span: 0.75, ease: 'inOut', hop: 1.5 },
      to: { delay: 0.65, span: 0.35, ease: 'out', pop: 0.4 },
    },
    'sent>idle': {
      to: { span: 0.4 },
      box: { delay: 0.15, span: 0.75 }, dot: { delay: 0.15, span: 0.75 },
      from: { delay: 0.6, span: 0.4 },
    },
  },
}));
