/** @mc-source  Idea → Launch: the lightbulb's glass stretches into a rocket hull, its screw base turns into exhaust. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line, poly } from '../shapes.js';

// Lightbulb: round glass narrowing to a neck. 14 points, clockwise from the top.
const bulb = [
  [12, 2.5, 0.6], [15.6, 3.7], [17.8, 6.8], [17.6, 10.4], [16, 13], [14.7, 14.8, 0], [14.6, 16.4, 0],
  [12, 16.4, 0], [9.4, 16.4, 0], [9.3, 14.8, 0], [8, 13], [6.4, 10.4], [6.2, 6.8], [8.4, 3.7],
];
// Rocket: pointed nose, straight hull, two swept fins. Same 14 points, lined up with the bulb.
const rocket = align([
  [12, 2.3, 0.45], [14.5, 5], [15.2, 8.8], [15.2, 12.6, 0], [17.8, 15, 0.4], [17.8, 19, 0], [15.2, 17.2, 0],
  [12, 17.2, 0], [8.8, 17.2, 0], [6.2, 19, 0], [6.2, 15, 0.4], [8.8, 12.6, 0], [8.8, 8.8], [9.5, 5],
], bulb);

export default registerMorpCon(defineMorpCon({
  name: 'bulb-rocket',
  title: 'Bulb to Rocket',
  category: 'work',
  tier: 'free',
  tags: ['idea', 'lightbulb', 'rocket', 'launch', 'startup', 'ship', 'release', 'innovation', 'go live'],
  states: ['idea', 'launch'],
  duration: 680,
  parts: {
    body: { d: blob(bulb), launch: { d: blob(rocket) } },
    filament: { d: blob([[10.2, 10], [10.6, 12.4], [12, 13], [13.4, 12.4], [13.8, 10]], { closed: false }), launch: { draw: 0, opacity: 0 } },
    window: { d: circle(12, 9.2, 1.8), scale: 0, origin: [12, 9.2], launch: { scale: 1 } },
    flame: {
      d: poly([9.8, 19.1], [12, 19.1], [14.2, 19.1]),
      origin: [12, 19.5],
      launch: { d: poly([10.4, 19.3], [12, 21.7], [13.6, 19.3]) },
    },
    base: { d: line(10.8, 21.4, 13.2, 21.4), origin: [12, 21.4], launch: { scale: 0, opacity: 0 } },
  },
  transitions: {
    'idea>launch': {
      filament: { span: 0.3 },
      base: { span: 0.3 },
      body: { delay: 0.12, span: 0.68, ease: 'spring', hop: 1.5 },
      flame: { delay: 0.3, span: 0.5, ease: 'outBack' },
      window: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'launch>idea': {
      window: { span: 0.3 },
      flame: { span: 0.45 },
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      base: { delay: 0.5, span: 0.4 },
      filament: { delay: 0.6, span: 0.4 },
    },
  },
  loops: {
    launch: (t) => {
      const y = Math.sin(t / 260) * 0.35;
      return {
        body: { y },
        window: { y },
        flame: { y, scale: 1 + Math.sin(t / 70) * 0.08 },
      };
    },
  },
}));
