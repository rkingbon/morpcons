/** @mc-source  Connection: connected → disconnected — plug and socket pull apart along the diagonal and spark marks appear in the gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Drawn on a horizontal axis, then turned 45° so it runs bottom-left → top-right.
const f = (n) => String(Math.round(n * 1000) / 1000);
const NUM = /-?\d*\.?\d+/g;
const turn = (d) => {
  const nums = d.match(NUM).map(Number);
  let i = 0;
  return d.replace(NUM, () => {
    const k = i - (i % 2);
    const dx = nums[k] - 12;
    const dy = nums[k + 1] - 12;
    const v = i % 2 === 0 ? 12 + (dx + dy) * Math.SQRT1_2 : 12 + (dy - dx) * Math.SQRT1_2;
    i++;
    return f(v);
  });
};
const L = (x1, y1, x2, y2) => turn(line(x1, y1, x2, y2));
const R = (x, y, w, h, r) => turn(rect(x, y, w, h, r));
const OUT = 1.5;
const moving = ['cableL', 'plug', 'prong1', 'prong2', 'socket', 'cableR'];

export default registerMorpCon(defineMorpCon({
  name: 'connection',
  title: 'Connection',
  category: 'networks',
  tier: 'free',
  tags: ['connection', 'connect', 'disconnect', 'offline', 'online', 'link'],
  states: ['connected', 'disconnected'],
  duration: 480,
  parts: {
    cableL: { d: L(0.5, 12, 4, 12), disconnected: { d: L(0.5, 12, 4 - OUT, 12) } },
    plug: { d: R(4, 8, 6, 8, 2), disconnected: { d: R(4 - OUT, 8, 6, 8, 2) } },
    prong1: { d: L(10, 10, 13.5, 10), disconnected: { d: L(10 - OUT, 10, 13.5 - OUT, 10) } },
    prong2: { d: L(10, 14, 13.5, 14), disconnected: { d: L(10 - OUT, 14, 13.5 - OUT, 14) } },
    socket: { d: R(13.5, 8, 6, 8, 2), disconnected: { d: R(13.5 + OUT, 8, 6, 8, 2) } },
    cableR: { d: L(19.5, 12, 23.5, 12), disconnected: { d: L(19.5 + OUT, 12, 23.5, 12) } },
    spark1: { d: L(13.5, 5.5, 13.5, 5.5), opacity: 0, disconnected: { d: L(13.5, 5.5, 14.5, 3.5), opacity: 1 } },
    spark2: { d: L(13.5, 18.5, 13.5, 18.5), opacity: 0, disconnected: { d: L(13.5, 18.5, 14.5, 20.5), opacity: 1 } },
  },
  transitions: {
    'connected>disconnected': {
      ...Object.fromEntries(moving.map((k) => [k, { span: 0.5, ease: 'out' }])),
      spark1: { delay: 0.35, span: 0.5, ease: 'out', pop: 0.3 },
      spark2: { delay: 0.4, span: 0.5, ease: 'out', pop: 0.3 },
    },
    'disconnected>connected': {
      spark1: { span: 0.35 },
      spark2: { span: 0.35 },
      ...Object.fromEntries(moving.map((k) => [k, { delay: 0.2, span: 0.6, ease: 'in' }])),
    },
  },
}));
