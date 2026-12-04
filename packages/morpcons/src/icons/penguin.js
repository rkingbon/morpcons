/** @mc-source  Penguin: standing ↔ sliding — the egg-shaped body lies down on its belly and toboggans, speed lines streaking behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly } from '../shapes.js';

// Standing side view facing left; belly patch is the inner curve on the left.
const stand = [
  [11.6, 3], [8, 4.6], [5.8, 8.4], [5.4, 13], [6.6, 17], [10, 19.2], [14.6, 19], [17.6, 15], [17.8, 9.6], [15.4, 5],
];
// Same outline turned onto its belly: head left, belly down, squashed flat.
const slide = stand.map(([x, y]) => [12 + (y - 11.1), 14.2 - (x - 11.6) * 0.58]);
const bellyStand = ellipsePts(10.4, 13.6, 2.3, 4, 8);
const bellySlide = ellipsePts(11.5, 15.6, 4, 0.8, 8);

export default registerMorpCon(defineMorpCon({
  name: 'penguin',
  title: 'Penguin',
  category: 'creatures',
  tier: 'paid',
  tags: ['penguin', 'antarctic', 'bird', 'ice', 'cold'],
  states: ['standing', 'sliding'],
  duration: 600,
  parts: {
    body: { d: blob(stand), sliding: { d: blob(slide) } },
    belly: { d: blob(bellyStand), opacity: 1, sliding: { d: blob(bellySlide), opacity: 0 } },
    flip: { d: line(17.2, 10, 20.2, 15.4), sliding: { d: line(16.5, 11.6, 19.8, 8.8) } },
    eye: { d: circle(8.8, 7, 0.8), fill: 1, sliding: { d: circle(7, 12.8, 0.8) } },
    beak: { d: poly([5.8, 6], [2.8, 7.6], [5.8, 9.4]), sliding: { d: poly([5, 11.6], [2.2, 13.4], [5, 15]) } },
    footA: { d: line(7.4, 21, 10, 21), opacity: 1, sliding: { opacity: 0 } },
    footB: { d: line(12.8, 21, 15.4, 21), opacity: 1, sliding: { opacity: 0 } },
    ground: { d: line(3, 20.4, 18, 20.4), draw: 0, sliding: { draw: 1 } },
    speedA: { d: line(20.4, 13.4, 22.4, 13.4), draw: 0, sliding: { draw: 1 } },
    speedB: { d: line(20.4, 16.6, 22.4, 16.6), draw: 0, sliding: { draw: 1 } },
  },
  transitions: {
    'standing>sliding': {
      body: { span: 0.8, ease: 'outBack' },
      belly: { span: 0.8, ease: 'outBack' },
      flip: { span: 0.8, ease: 'outBack' },
      eye: { span: 0.8, ease: 'outBack' },
      beak: { span: 0.8, ease: 'outBack' },
      footA: { span: 0.4 },
      footB: { span: 0.4 },
      ground: { delay: 0.5, span: 0.4, ease: 'out' },
      speedA: { delay: 0.6, span: 0.4, ease: 'out' },
      speedB: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'sliding>standing': {
      ground: { span: 0.3 },
      speedA: { span: 0.3 },
      speedB: { span: 0.3 },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      belly: { delay: 0.1, span: 0.9, ease: 'inOut' },
      flip: { delay: 0.1, span: 0.9, ease: 'inOut' },
      eye: { delay: 0.1, span: 0.9, ease: 'inOut' },
      beak: { delay: 0.1, span: 0.9, ease: 'inOut' },
      footA: { delay: 0.6, span: 0.4 },
      footB: { delay: 0.6, span: 0.4 },
    },
  },
  loops: {
    sliding: (t) => {
      const k = 0.5 + 0.5 * Math.sin(t / 160);
      return { speedA: { x: -k * 0.8, opacity: 0.6 + 0.4 * k }, speedB: { x: -k * 0.8, opacity: 1.0 - 0.4 * k } };
    },
  },
}));
