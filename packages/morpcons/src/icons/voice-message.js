/** @mc-source  Voice Message: idle → recording → sent — the waveform inside the bubble swells and dances, then the bubble flies off and a check lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) =>
  `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${x1 + t} ${y2} L ${x1} ${y2 + t} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;

const xs = [6.5, 10.25, 14, 17.5];
const idleH = [1, 3, 2, 1];
const recH = [3, 7, 4.5, 2.5];
const flyOff = { x: 9, y: -9, scale: 0.4, opacity: 0 };
const bars = {};
xs.forEach((x, i) => {
  bars[`w${i}`] = {
    d: line(x, 10 - idleH[i] / 2, x, 10 + idleH[i] / 2),
    origin: [x, 10],
    recording: { d: line(x, 10 - recH[i] / 2, x, 10 + recH[i] / 2) },
    sent: { d: line(x, 10 - recH[i] / 2, x, 10 + recH[i] / 2), ...flyOff },
  };
});
const keys = Object.keys(bars);

export default registerMorpCon(defineMorpCon({
  name: 'voice-message',
  title: 'Voice Message',
  category: 'messaging',
  tier: 'free',
  tags: ['voice message', 'voice note', 'audio message', 'record', 'chat', 'walkie'],
  states: ['idle', 'recording', 'sent'],
  revert: { sent: 1600 },
  duration: 560,
  parts: {
    bubble: { d: bub(3, 3, 21, 17), origin: [12, 10], sent: flyOff },
    ...bars,
    check: { d: poly([5, 12.5], [9.5, 17], [19, 7.5]), draw: 0, sent: { draw: 1 } },
  },
  transitions: {
    'idle>recording': { bubble: { pop: 0.05 }, ...Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.1, span: 0.6, ease: 'outBack' }])) },
    'recording>sent': {
      bubble: { span: 0.55, ease: 'in' },
      ...Object.fromEntries(keys.map((k) => [k, { span: 0.55, ease: 'in' }])),
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.14 },
    },
    'sent>idle': {
      check: { span: 0.35 },
      bubble: { delay: 0.25, span: 0.75, ease: 'outBack' },
      ...Object.fromEntries(keys.map((k) => [k, { delay: 0.3, span: 0.7, ease: 'outBack' }])),
    },
  },
  loops: {
    recording: (t) => Object.fromEntries(keys.map((k, i) => [k, { scale: 0.85 + 0.15 * Math.sin(t / 150 + i * 1.7) }])),
  },
}));
