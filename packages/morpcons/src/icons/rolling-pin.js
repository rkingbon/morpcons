/** @mc-source  Rolling Pin: idle ↔ rolling — the pin comes down and rolls across while the dough mound under it flattens and widens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const pin = { rolling: { y: 4 } };
const mound = [[6.5, 20, 0], [8, 17.5], [12, 15.5], [16, 17.5], [17.5, 20, 0], [12, 20, 0]];
const flat = [[3, 20, 0], [4, 16.8], [12, 16.5], [20, 16.8], [21, 20, 0], [12, 20, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'rolling-pin',
  title: 'Rolling Pin',
  category: 'food',
  tier: 'paid',
  tags: ['rolling', 'pin', 'dough', 'baking', 'pastry'],
  states: ['idle', 'rolling'],
  duration: 620,
  parts: {
    barrel: { d: rect(6.5, 5, 11, 4.5, 2.25), ...pin },
    handleL: { d: line(2.5, 7.25, 6.5, 7.25), ...pin },
    handleR: { d: line(17.5, 7.25, 21.5, 7.25), ...pin },
    dough: { d: blob(mound), rolling: { d: blob(flat) } },
  },
  loops: {
    rolling: (t) => {
      const x = Math.sin(t / 260) * 1.2;
      return { barrel: { x }, handleL: { x }, handleR: { x } };
    },
  },
  transitions: {
    'idle>rolling': {
      barrel: { span: 0.6, ease: 'in' },
      handleL: { span: 0.6, ease: 'in' },
      handleR: { span: 0.6, ease: 'in' },
      dough: { delay: 0.3, span: 0.7, ease: 'spring' },
    },
    'rolling>idle': {
      barrel: { span: 0.6, ease: 'outBack' },
      handleL: { span: 0.6, ease: 'outBack' },
      handleR: { span: 0.6, ease: 'outBack' },
      dough: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
