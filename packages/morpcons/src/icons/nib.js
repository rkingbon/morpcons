/** @mc-source  Nib: idle ↔ writing — the nib tilts onto its point and ink flows out into a looping curl. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const TIP = [9, 19.5];
const tilt = (d) => ({ d, origin: TIP, writing: { rotate: -18 } });

export default registerMorpCon(defineMorpCon({
  name: 'nib',
  title: 'Nib',
  category: 'creative',
  tier: 'paid',
  tags: ['nib', 'fountain', 'pen', 'calligraphy'],
  states: ['idle', 'writing'],
  duration: 680,
  parts: {
    nib: tilt(polygon(TIP, [4, 11.5], [6.5, 3.5], [11.5, 3.5], [14, 11.5])),
    slit: tilt(line(9, 19.5, 9, 13)),
    hole: tilt(circle(9, 11, 1.3)),
    ink: { d: 'M 9 19.5 C 12 21.5 18 21 19.5 17.5 C 20.5 15 17.5 14 16.8 16.5', draw: 0, writing: { draw: 1 } },
  },
  timing: {
    nib: { span: 0.45, ease: 'outBack' },
    slit: { span: 0.45, ease: 'outBack' },
    hole: { span: 0.45, ease: 'outBack' },
    ink: { delay: 0.3, span: 0.7, ease: 'inOut' },
  },
}));
