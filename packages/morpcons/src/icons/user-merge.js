/** @mc-source  Merge Contacts: two ↔ merged — two overlapping people slide together into one figure whose head fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const head = (cx) => circle(cx, 7, 3.6);
const body = (cx) => `M ${cx - 6} 21 L ${cx - 6} 19 A 4 4 0 0 1 ${cx - 2} 15 L ${cx + 2} 15 A 4 4 0 0 1 ${cx + 6} 19 L ${cx + 6} 21`;
const mask = (cx) => `${head(cx)} ${body(cx)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'user-merge',
  title: 'Merge Contacts',
  category: 'people',
  tier: 'paid',
  tags: ['merge', 'duplicate', 'contacts', 'deduplicate', 'combine', 'crm'],
  states: ['two', 'merged'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: mask(9), fill: 1, maskWidth: 2.6, merged: { d: mask(12) } },
    headB: { d: head(15), mask: 'm', merged: { d: head(12) } },
    bodyB: { d: body(15), mask: 'm', merged: { d: body(12) } },
    headA: { d: head(9), merged: { d: head(12), fill: 1 } },
    bodyA: { d: body(9), merged: { d: body(12) } },
  },
  timing: {
    headB: { span: 0.7, ease: 'inOut' }, bodyB: { span: 0.7, ease: 'inOut' }, m: { span: 0.7, ease: 'inOut' },
    headA: { delay: 0.1, span: 0.7, ease: 'inOut' }, bodyA: { delay: 0.1, span: 0.7, ease: 'inOut' },
  },
}));
