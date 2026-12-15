/** @mc-source  Cylinder: short ↔ tall — the top ellipse rises and the side walls stretch up after it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const RX = 7.5;
const RY = 2.6;
const BOT = 18.5;
const ellipse = (y) =>
  `M ${12 - RX} ${y} A ${RX} ${RY} 0 0 1 ${12 + RX} ${y} A ${RX} ${RY} 0 0 1 ${12 - RX} ${y}`;
const SHORT = 12.5;
const TALL = 5.5;

export default registerMorpCon(defineMorpCon({
  name: 'cylinder',
  title: 'Cylinder',
  category: 'geometry',
  tier: 'paid',
  tags: ['cylinder', '3d', 'tube', 'can', 'solid'],
  states: ['short', 'tall'],
  duration: 680,
  parts: {
    top: { d: ellipse(SHORT), tall: { d: ellipse(TALL) } },
    left: { d: line(12 - RX, SHORT, 12 - RX, BOT), tall: { d: line(12 - RX, TALL, 12 - RX, BOT) } },
    right: { d: line(12 + RX, SHORT, 12 + RX, BOT), tall: { d: line(12 + RX, TALL, 12 + RX, BOT) } },
    base: { d: `M ${12 - RX} ${BOT} A ${RX} ${RY} 0 0 0 ${12 + RX} ${BOT}` },
  },
  timing: {
    top: { span: 0.75, ease: 'outBack' },
    left: { delay: 0.06, span: 0.85, ease: 'outBack' },
    right: { delay: 0.06, span: 0.85, ease: 'outBack' },
  },
}));
