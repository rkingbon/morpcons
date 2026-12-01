/** @mc-source  Beaker: idle ↔ mixing — a glass rod dips in and stirs while the liquid line swirls into a wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const body = 'M 4.5 3 L 6 4.5 L 6 19 A 2 2 0 0 0 8 21 L 16 21 A 2 2 0 0 0 18 19 L 18 4.5 L 19.5 3';
const flat = blob([[6, 13], [10, 13], [14, 13], [18, 13]], { closed: false });
const wave = blob([[6, 13], [10, 11.6], [14, 14.4], [18, 13]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'beaker',
  title: 'Beaker',
  category: 'lab',
  tier: 'paid',
  tags: ['beaker', 'mix', 'chemistry', 'solution', 'lab'],
  states: ['idle', 'mixing'],
  duration: 560,
  parts: {
    body: { d: body },
    liquid: { d: flat, mixing: { d: wave } },
    rod: { d: line(11.5, 18.5, 14.5, 2.5), origin: [12, 13], y: -4, opacity: 0, mixing: { y: 0, opacity: 1 } },
  },
  loops: {
    mixing: (t) => ({ rod: { x: 2 * Math.sin(t / 170), y: 0.5 * Math.cos(t / 170), rotate: 4 * Math.cos(t / 170) } }),
  },
  transitions: {
    'idle>mixing': { rod: { span: 0.55, ease: 'out' }, liquid: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'mixing>idle': { liquid: { span: 0.6 }, rod: { delay: 0.3, span: 0.7, ease: 'in' } },
  },
}));
