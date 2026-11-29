/** @mc-source  Checkbox: unchecked → checked → indeterminate — the check draws in, then flattens into a dash. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const check = poly([7.5, 12.3], [10.6, 15.4], [16.5, 9.2]);
const dash = poly([8, 12], [12, 12], [16, 12]);

export default registerMorpCon(defineMorpCon({
  name: 'checkbox',
  title: 'Checkbox',
  category: 'actions',
  tier: 'free',
  tags: ['checkbox', 'check', 'tick', 'select', 'checked', 'unchecked', 'indeterminate', 'todo'],
  states: ['unchecked', 'checked', 'indeterminate'],
  duration: 420,
  parts: {
    box: { d: rect(3, 3, 18, 18, 3) },
    mark: { d: check, draw: 0, checked: { draw: 1 }, indeterminate: { d: dash, draw: 1 } },
  },
  transitions: {
    'unchecked>checked': { mark: { ease: 'out', delay: 0.05, span: 0.95 }, box: { pop: 0.08 } },
    'checked>indeterminate': { mark: { ease: 'outBack' } },
    'indeterminate>unchecked': { mark: { span: 0.45, ease: 'in' } },
    'unchecked>indeterminate': { mark: { ease: 'out' }, box: { pop: 0.08 } },
    'indeterminate>checked': { mark: { ease: 'outBack' } },
  },
}));
