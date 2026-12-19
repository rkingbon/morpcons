/** @mc-source  Visitor: expected ↔ arrived — a person wearing a lanyard badge steps across into the doorway. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const head = (x) => circle(x, 8, 2.6);
const body = (x) => `M ${x - 4} 21 L ${x - 4} 18 A 4 4 0 0 1 ${x + 4} 18 L ${x + 4} 21`;
const cord = (x) => poly([x - 1.6, 14.3], [x, 16.6], [x + 1.6, 14.3]);
const badge = (x) => rect(x - 1.2, 16.8, 2.4, 2.6, 0.5);
const A = 5.5;
const B = 15.5;

export default registerMorpCon(defineMorpCon({
  name: 'visitor',
  title: 'Visitor',
  category: 'people',
  tier: 'paid',
  tags: ['visitor', 'guest', 'reception', 'check in', 'front desk', 'arrival'],
  states: ['expected', 'arrived'],
  duration: 700,
  parts: {
    door: { d: poly([10, 21], [10, 3], [21, 3], [21, 21]) },
    head: { d: head(A), arrived: { d: head(B) } },
    body: { d: body(A), arrived: { d: body(B) } },
    cord: { d: cord(A), arrived: { d: cord(B) } },
    badge: { d: badge(A), fill: 1, arrived: { d: badge(B) } },
  },
  timing: {
    head: { delay: 0.05, span: 0.8, ease: 'inOut', hop: -1.2 },
    body: { span: 0.8, ease: 'inOut' },
    cord: { span: 0.8, ease: 'inOut' },
    badge: { span: 0.8, ease: 'inOut' },
    door: { delay: 0.6, span: 0.4, pop: 0.12 },
  },
}));
