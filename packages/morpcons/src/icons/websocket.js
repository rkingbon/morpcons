/** @mc-source  WebSocket: closed ↔ open — the two brackets slide apart and two-way arrows stream between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const right = 'M 8 9 L 16 9 M 13.5 6.5 L 16 9 L 13.5 11.5';
const left = 'M 16 15 L 8 15 M 10.5 12.5 L 8 15 L 10.5 17.5';

export default registerMorpCon(defineMorpCon({
  name: 'websocket',
  title: 'WebSocket',
  category: 'networks',
  tier: 'paid',
  tags: ['websocket', 'realtime', 'socket', 'stream', 'connection', 'live'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    bl: { d: poly([10.5, 4], [8, 4], [8, 20], [10.5, 20]), open: { d: poly([6, 4], [3.5, 4], [3.5, 20], [6, 20]) } },
    br: { d: poly([13.5, 4], [16, 4], [16, 20], [13.5, 20]), open: { d: poly([18, 4], [20.5, 4], [20.5, 20], [18, 20]) } },
    out: { d: right, draw: 0, open: { draw: 1 } },
    back: { d: left, draw: 0, open: { draw: 1 } },
  },
  loops: {
    open: (t) => {
      const s = Math.sin((t / 800) * Math.PI * 2) * 0.8;
      return { out: { x: s }, back: { x: -s } };
    },
  },
  transitions: {
    'closed>open': {
      bl: { span: 0.55, ease: 'outBack' }, br: { span: 0.55, ease: 'outBack' },
      out: { delay: 0.4, span: 0.5, ease: 'out' }, back: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'open>closed': {
      out: { span: 0.4 }, back: { span: 0.4 },
      bl: { delay: 0.35, span: 0.65 }, br: { delay: 0.35, span: 0.65 },
    },
  },
}));
