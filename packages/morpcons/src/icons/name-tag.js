/** @mc-source  Name Tag: blank ↔ filled — a handwritten name scribbles itself across the empty band of the sticker. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const name = blob(
  [[6, 15.5], [7.6, 12.6], [8.6, 15.4], [10.2, 13], [11.4, 15.3], [13, 13.2], [14.2, 15.2], [16, 13.6], [18, 14.4]],
  { closed: false },
);

export default registerMorpCon(defineMorpCon({
  name: 'name-tag',
  title: 'Name Tag',
  category: 'identity',
  tier: 'paid',
  tags: ['name tag', 'hello', 'badge', 'event', 'attendee', 'label'],
  states: ['blank', 'filled'],
  duration: 620,
  parts: {
    tag: { d: rect(2, 5, 20, 14, 2.5) },
    hello: { role: 'mask', d: line(8.5, 7.25, 15.5, 7.25), maskWidth: 0.6 },
    header: { mask: 'hello', d: 'M 2 9.5 L 2 7.5 A 2.5 2.5 0 0 1 4.5 5 L 19.5 5 A 2.5 2.5 0 0 1 22 7.5 L 22 9.5 Z', fill: 1 },
    name: { d: name, draw: 0, filled: { draw: 1 } },
  },
  transitions: {
    'blank>filled': { name: { span: 0.9, ease: 'inOut' } },
    'filled>blank': { name: { span: 0.5, ease: 'in' } },
  },
}));
