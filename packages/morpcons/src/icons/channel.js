/** @mc-source  Channel: idle ↔ joined — the # hops up into the top left and its last bar pulls back so a check can land in the freed corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const check = poly([14.5, 18], [17, 20.5], [21.5, 16]);
const shift = { x: -1.5, y: -1 };
const hash = { joined: shift };

export default registerMorpCon(defineMorpCon({
  name: 'channel',
  title: 'Channel',
  category: 'messaging',
  tier: 'paid',
  tags: ['channel', 'room', 'topic', 'slack', 'discord', 'group'],
  states: ['idle', 'joined'],
  duration: 540,
  parts: {
    h1: { d: line(4, 9, 20, 9), ...hash },
    h2: { d: line(4, 15, 20, 15), ...hash },
    v1: { d: line(10, 3, 8, 21), ...hash },
    v2: { d: line(16, 3, 14, 21), joined: { d: line(16, 3, 14.5, 16.5), ...shift } },
    check: { d: check, draw: 0, joined: { draw: 1 } },
  },
  transitions: {
    'idle>joined': {
      h1: { span: 0.5, hop: 0.8 }, h2: { span: 0.5, hop: 0.8 }, v1: { span: 0.5, hop: 0.8 }, v2: { span: 0.5, hop: 0.8 },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'joined>idle': { check: { span: 0.45 }, h1: { delay: 0.3, span: 0.7 }, h2: { delay: 0.3, span: 0.7 }, v1: { delay: 0.3, span: 0.7 }, v2: { delay: 0.3, span: 0.7 } },
  },
}));
