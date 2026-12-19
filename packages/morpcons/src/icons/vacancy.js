/** @mc-source  Vacancy: open ↔ filled — the plus in the empty frame spins away as a head pops in and the faint shoulders fill solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const H = [12, 9.5];
const gone = { rotate: 90, scale: 0.3, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'vacancy',
  title: 'Vacancy',
  category: 'people',
  tier: 'paid',
  tags: ['vacancy', 'hiring', 'open role', 'job', 'recruit', 'position'],
  states: ['open', 'filled'],
  duration: 660,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3) },
    pv: { d: line(12, 6.5, 12, 12.5), origin: H, filled: gone },
    ph: { d: line(9, 9.5, 15, 9.5), origin: H, filled: gone },
    head: { d: circle(H[0], H[1], 3), origin: H, opacity: 0, scale: 0.3, filled: { opacity: 1, scale: 1 } },
    body: { d: 'M 6.5 21 A 5.5 5.5 0 0 1 17.5 21', opacity: 0.35, filled: { opacity: 1 } },
  },
  timing: {
    pv: { span: 0.45, ease: 'in' },
    ph: { span: 0.45, ease: 'in' },
    head: { delay: 0.35, span: 0.65, ease: 'outBack' },
    body: { delay: 0.35, span: 0.5 },
  },
  transitions: {
    'filled>open': {
      head: { delay: 0, span: 0.45, ease: 'in' }, body: { delay: 0, span: 0.45 },
      pv: { delay: 0.35, span: 0.65, ease: 'outBack' }, ph: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
