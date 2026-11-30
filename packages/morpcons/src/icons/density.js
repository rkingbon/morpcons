/** @mc-source  Density: comfortable ↔ compact — the rows squeeze together and a fourth row slides in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const row = (y) => line(4, y, 20, y);

export default registerMorpCon(defineMorpCon({
  name: 'density',
  title: 'Density',
  category: 'layout',
  tier: 'paid',
  tags: ['density', 'spacing', 'compact', 'comfortable', 'rows', 'list', 'layout', 'line height'],
  states: ['comfortable', 'compact'],
  duration: 480,
  parts: {
    r1: { d: row(6) },
    r2: { d: row(12), compact: { d: row(10) } },
    r3: { d: row(15), origin: [12, 15], scale: 0, opacity: 0, compact: { d: row(14), scale: 1, opacity: 1 } },
    r4: { d: row(18) },
  },
  timing: { r2: { ease: 'inOut' } },
  transitions: {
    'comfortable>compact': { r2: { span: 0.6 }, r3: { delay: 0.3, span: 0.7, ease: 'outBack' }, r1: { pop: 0.04 }, r4: { pop: 0.04 } },
    'compact>comfortable': { r3: { span: 0.45, ease: 'in' }, r2: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));
