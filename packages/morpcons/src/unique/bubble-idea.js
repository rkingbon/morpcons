/** @mc-source  Speech Bubble → Lightbulb — the bubble's tail tucks in and its outline pinches into a bulb that lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, polar } from '../shapes.js';

// Bulb: circle (12, 9) r6 whose bottom becomes a neck. 16 points clockwise from the top.
const bulb = ellipsePts(12, 9, 6, 6, 16);
bulb[6] = [15.4, 13.6, 0.6];
bulb[7] = [14.5, 15.8, 0];
bulb[8] = [12, 15.8, 0];
bulb[9] = [9.5, 15.8, 0];
bulb[10] = [8.6, 13.6, 0.6];

// Bubble: a wide oval with a tail at the bottom left, same 16 points.
const bubbleRaw = ellipsePts(12, 10, 9, 6.6, 16);
bubbleRaw[9] = [8.8, 16.3, 0.2];
bubbleRaw[10] = [4.6, 20.2, 0];
bubbleRaw[11] = [5.4, 14.6, 0.2];
const bubble = align(bubbleRaw, bulb);

const ray = (deg) => {
  const [x1, y1] = polar(12, 9, 8.4, deg);
  const [x2, y2] = polar(12, 9, 10.2, deg);
  return line(x1, y1, x2, y2);
};
const rays = Object.fromEntries([180, -140, -40, 0].map((deg, i) => [`ray${i}`, { d: ray(deg), draw: 0, idea: { draw: 1 } }]));
const dots = Object.fromEntries([8, 12, 16].map((x, i) => [`dot${i}`, { d: circle(x, 10, 0.9), fill: 1, origin: [x, 10], idea: { scale: 0, y: -1 } }]));

export default registerMorpCon(defineMorpCon({
  name: 'bubble-idea',
  title: 'Chat to Idea',
  category: 'communication',
  tier: 'paid',
  tags: ['chat', 'speech bubble', 'lightbulb', 'idea', 'brainstorm', 'suggestion', 'tip', 'insight'],
  states: ['chat', 'idea'],
  duration: 660,
  parts: {
    body: { d: blob(bubble), idea: { d: blob(bulb) } },
    base1: { d: line(9.5, 18.4, 14.5, 18.4), draw: 0, idea: { draw: 1 } },
    base2: { d: line(10.8, 20.8, 13.2, 20.8), draw: 0, idea: { draw: 1 } },
    ...dots,
    ...rays,
  },
  transitions: {
    'chat>idea': {
      dot0: { span: 0.3 },
      dot1: { delay: 0.05, span: 0.3 },
      dot2: { delay: 0.1, span: 0.3 },
      body: { delay: 0.12, span: 0.7, ease: 'spring' },
      base1: { delay: 0.5, span: 0.3 },
      base2: { delay: 0.6, span: 0.3 },
      ray0: { delay: 0.7, span: 0.3, ease: 'out', flash: 1 },
      ray1: { delay: 0.65, span: 0.3, ease: 'out', flash: 1 },
      ray2: { delay: 0.65, span: 0.3, ease: 'out', flash: 1 },
      ray3: { delay: 0.7, span: 0.3, ease: 'out', flash: 1 },
    },
    'idea>chat': {
      ray0: { span: 0.25 }, ray1: { span: 0.25 }, ray2: { span: 0.25 }, ray3: { span: 0.25 },
      base1: { span: 0.3 },
      base2: { span: 0.25 },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      dot0: { delay: 0.6, span: 0.35, ease: 'outBack' },
      dot1: { delay: 0.65, span: 0.35, ease: 'outBack' },
      dot2: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
  loops: {
    chat: (t) => Object.fromEntries([0, 1, 2].map((i) => [`dot${i}`, { y: -Math.max(0, Math.sin(t / 220 - i * 0.9)) * 0.9 }])),
  },
}));
