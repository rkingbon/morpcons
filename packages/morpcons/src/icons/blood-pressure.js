/** @mc-source  Blood Pressure: normal ↔ high — the cuff squeezes and the gauge needle swings over into the red zone. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar, rect } from '../shapes.js';

const C = [15, 9];
const needle = (deg) => {
  const [x, y] = polar(C[0], C[1], 3.6, deg);
  return line(C[0], C[1], x, y);
};
const tube = (x) => blob([[x, 17.5], [14, 18.2], [15, 15]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'blood-pressure',
  title: 'Blood Pressure',
  category: 'health',
  tier: 'paid',
  tags: ['blood', 'pressure', 'hypertension', 'cuff', 'monitor'],
  states: ['normal', 'high'],
  duration: 600,
  parts: {
    dial: { d: circle(C[0], C[1], 6) },
    needle: { d: needle(-140), high: { d: needle(-25) } },
    hub: { d: circle(C[0], C[1], 0.6), fill: 1 },
    cuff: { d: rect(2.5, 14, 8, 7, 2), high: { d: rect(3, 14.8, 7, 5.4, 2) } },
    tube: { d: tube(10.5), high: { d: tube(10) } },
  },
  timing: { needle: { ease: 'outBack' } },
  transitions: {
    'normal>high': { cuff: { span: 0.4, ease: 'out' }, tube: { span: 0.4, ease: 'out' }, needle: { delay: 0.25, span: 0.75, ease: 'spring' } },
    'high>normal': { cuff: { span: 0.6, ease: 'outBack' }, tube: { span: 0.6, ease: 'outBack' }, needle: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
