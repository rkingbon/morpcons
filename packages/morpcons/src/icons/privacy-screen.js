/** @mc-source  Privacy Screen: off ↔ on — the slats bunched at the monitor's sides slide in across the screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const slat = (x) => line(x, 6.5, x, 12.5);
const S = (from, to) => ({ d: slat(from), on: { d: slat(to) } });

export default registerMorpCon(defineMorpCon({
  name: 'privacy-screen',
  title: 'Privacy Screen',
  category: 'privacy',
  tier: 'paid',
  tags: ['privacy screen', 'privacy filter', 'monitor', 'shoulder surfing', 'display', 'office'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    screen: { d: rect(2, 3, 20, 13, 2) },
    stand: { d: `${line(12, 16, 12, 20.5)} ${line(8, 20.5, 16, 20.5)}` },
    s1: S(5.5, 6),
    s2: S(5.5, 10),
    s3: S(18.5, 14),
    s4: S(18.5, 18),
  },
  timing: { s1: { span: 0.6 }, s4: { span: 0.6 }, s2: { delay: 0.1, span: 0.9, ease: 'out' }, s3: { delay: 0.1, span: 0.9, ease: 'out' } },
}));
