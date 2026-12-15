/** @mc-source  Luggage Scale: ok ↔ overweight — the needle swings past the limit mark and the bag sags lower on the stretched hook. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const C = [12, 7.5];
const [mx0, my0] = polar(12, 7.5, 2.3, -30);
const [mx1, my1] = polar(12, 7.5, 3.5, -30);
const sag = { overweight: { y: 0.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'luggage-scale',
  title: 'Luggage Scale',
  category: 'trips',
  tier: 'paid',
  tags: ['luggage', 'scale', 'weight', 'overweight', 'bag'],
  states: ['ok', 'overweight'],
  duration: 600,
  parts: {
    hanger: { d: line(12, 2.5, 12, 4) },
    dial: { d: circle(12, 7.5, 3.5) },
    limit: { d: line(mx0, my0, mx1, my1) },
    needle: { d: line(12, 7.5, 12, 5.3), origin: C, rotate: -50, overweight: { rotate: 75 } },
    hook: { d: line(12, 11, 12, 13.4), overweight: { d: line(12, 11, 12, 13.9) } },
    handle: { d: 'M 9.5 16 C 9.5 12.6 14.5 12.6 14.5 16', ...sag },
    bag: { d: rect(6, 16, 12, 5.5, 2), ...sag },
  },
  transitions: {
    'ok>overweight': {
      needle: { span: 0.6, ease: 'outBack', wiggle: 8 },
      hook: { delay: 0.3, span: 0.5, ease: 'outBack' },
      handle: { delay: 0.3, span: 0.5, ease: 'outBack' },
      bag: { delay: 0.3, span: 0.5, ease: 'outBack' },
      dial: { delay: 0.5, span: 0.5, shake: 0.5 },
    },
    'overweight>ok': {
      needle: { span: 0.7, ease: 'out' },
      hook: { span: 0.5 }, handle: { span: 0.5 }, bag: { span: 0.5 },
    },
  },
}));
