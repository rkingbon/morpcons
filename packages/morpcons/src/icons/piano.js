/** @mc-source  Piano: idle ↔ playing — white keys press down one after another, lighting up as they're played. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X0 = 2.5, W = 19 / 4, DIV = [1, 2, 3].map((i) => X0 + i * W);
const black = DIV.map((x) => rect(x - 1.25, 5, 2.5, 7.5, 0.6)).join(' ');
const key = (i) => ({ d: rect(X0 + i * W + 1.3, 14.2, W - 2.6, 3.6, 0.6), fill: 1, opacity: 0, scale: 0.4, origin: [X0 + i * W + W / 2, 16], playing: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'piano',
  title: 'Piano',
  category: 'audio-video',
  tier: 'paid',
  tags: ['piano', 'keys', 'keyboard', 'music'],
  states: ['idle', 'playing'],
  duration: 640,
  parts: {
    frame: { d: rect(2.5, 5, 19, 14, 2) },
    black: { d: black, fill: 1 },
    dividers: { d: DIV.map((x) => line(x, 12.5, x, 19)).join(' ') },
    k0: key(0),
    k2: key(2),
  },
  timing: { k0: { span: 0.5, ease: 'outBack' }, k2: { delay: 0.4, span: 0.5, ease: 'outBack' } },
  loops: {
    playing: (t) => ({ k0: { opacity: 0.6 + 0.4 * Math.cos(t / 180) }, k2: { opacity: 0.6 - 0.4 * Math.cos(t / 180) } }),
  },
}));
