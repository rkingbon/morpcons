/** @mc-source  Mail Merge: template ↔ merged — a template page and a list of rows collapse into three personalized envelopes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const parts = {
  page: { d: rect(2, 3, 10, 18, 1.5), origin: [12, 12], merged: { scale: 0.4, opacity: 0, x: 3 } },
  p0: { d: line(5, 8, 9, 8), origin: [12, 12], merged: { scale: 0.4, opacity: 0, x: 3 } },
  p1: { d: line(5, 12, 9, 12), origin: [12, 12], merged: { scale: 0.4, opacity: 0, x: 3 } },
  p2: { d: line(5, 16, 7.5, 16), origin: [12, 12], merged: { scale: 0.4, opacity: 0, x: 3 } },
};
[0, 1, 2].forEach((i) => {
  const y = 2.6 + i * 7;
  parts[`e${i}`] = { d: rect(15, 3 + i * 7, 7, 4, 1), merged: { d: rect(3, y, 18, 4.6, 1) } };
  parts[`f${i}`] = {
    d: poly([3, y + 0.3], [12, y + 2.6], [21, y + 0.3]),
    opacity: 0,
    merged: { opacity: 1 },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'mail-merge',
  title: 'Mail Merge',
  category: 'inbox',
  tier: 'paid',
  tags: ['mail merge', 'personalize', 'bulk', 'template', 'variables', 'campaign'],
  states: ['template', 'merged'],
  duration: 680,
  parts,
  timing: {
    page: { span: 0.5, ease: 'in' }, p0: { span: 0.5, ease: 'in' }, p1: { span: 0.5, ease: 'in' }, p2: { span: 0.5, ease: 'in' },
    ...Object.fromEntries([0, 1, 2].flatMap((i) => [
      [`e${i}`, { delay: 0.15 + i * 0.08, span: 0.65, ease: 'outBack' }],
      [`f${i}`, { delay: 0.5 + i * 0.08, span: 0.34, ease: 'out' }],
    ])),
  },
  transitions: {
    'merged>template': Object.fromEntries([0, 1, 2].flatMap((i) => [
      ['f' + i, { delay: 0, span: 0.2, ease: 'out' }],
      ['e' + i, { delay: i * 0.08, span: 0.7, ease: 'inOut' }],
    ])),
  },
}));
