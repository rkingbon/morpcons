/** @mc-source  Agent Handoff: idle ↔ handed-off — a bead rides the arc from the left node to the right one, which lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, polar } from '../shapes.js';

const O = [12, 17.5];
const RAD = 8;
const A0 = 215;
const A1 = 325;
const [bx, by] = polar(O[0], O[1], RAD, A0);

export default registerMorpCon(defineMorpCon({
  name: 'handoff',
  title: 'Agent Handoff',
  category: 'ai',
  tier: 'paid',
  tags: ['handoff', 'agent', 'transfer', 'escalate', 'relay', 'pass'],
  states: ['idle', 'handed-off'],
  duration: 600,
  parts: {
    path: { d: arc(O[0], O[1], RAD, A0, A1) },
    nodeL: { d: circle(5, 18.5, 2.8), origin: [5, 18.5], fill: 1, 'handed-off': { fill: 0 } },
    nodeR: { d: circle(19, 18.5, 2.8), origin: [19, 18.5], 'handed-off': { fill: 1 } },
    bead: { d: circle(bx, by, 1.3), fill: 1, origin: O, 'handed-off': { rotate: A1 - A0 } },
  },
  timing: {
    bead: { span: 0.7, ease: 'inOut' },
    nodeL: { span: 0.4 },
    nodeR: { delay: 0.6, span: 0.4 },
  },
  transitions: {
    'idle>handed-off': { nodeR: { delay: 0.6, span: 0.4, pop: 0.2 } },
    'handed-off>idle': { nodeL: { delay: 0.6, span: 0.4, pop: 0.2 }, nodeR: { span: 0.4 } },
  },
}));
