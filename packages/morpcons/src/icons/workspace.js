/** @mc-source  Workspace: first ↔ second — the desktop slides off to the left as the next desktop slides in and the page dot moves along. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const FRAME = rect(3, 3, 18, 13.5, 2);
const desk1 = `${FRAME} ${rect(6, 6, 6, 4.5, 1)}`;
const desk2 = `${FRAME} ${rect(12, 9, 6, 4.5, 1)}`;
const out = (x) => ({ x, opacity: 0, scale: 0.8 });

export default registerMorpCon(defineMorpCon({
  name: 'workspace',
  title: 'Workspace',
  category: 'layout',
  tier: 'paid',
  tags: ['workspace', 'desktop', 'switch', 'spaces', 'virtual desktop', 'project'],
  states: ['first', 'second'],
  duration: 600,
  parts: {
    d1: { d: desk1, origin: [12, 9.75], second: out(-7) },
    d2: { d: desk2, origin: [12, 9.75], ...out(7), second: { x: 0, opacity: 1, scale: 1 } },
    dots: { d: `${circle(9.5, 20, 0.01)} ${circle(14.5, 20, 0.01)}`, opacity: 0.4 },
    active: { d: circle(9.5, 20, 1.2), fill: 1, second: { d: circle(14.5, 20, 1.2) } },
  },
  timing: { active: { ease: 'outBack' } },
  transitions: {
    'first>second': { d1: { span: 0.6, ease: 'in' }, d2: { delay: 0.3, span: 0.7, ease: 'out' } },
    'second>first': { d2: { span: 0.6, ease: 'in' }, d1: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));
