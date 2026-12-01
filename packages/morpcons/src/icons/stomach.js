/** @mc-source  Stomach: calm ↔ upset — the stomach wobbles into a queasier shape and swirl lines churn inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar } from '../shapes.js';

// A small spiral, winding in from the outside.
const spiral = blob(Array.from({ length: 7 }, (_, i) => polar(13.8, 14.6, 3.3 - i * 0.3, 180 + i * 60)), { closed: false });

// Open outline: down the esophagus, round the body, back up to the esophagus.
const shape = (w) =>
  blob(
    [
      [8, 2.5, 0],
      [8, 6.5],
      [6.2 - w, 10.5],
      [6.5, 15.5 + w],
      [10 + w, 20],
      [15.5, 20.8 - w],
      [19.6 + w * 0.5, 17],
      [20 - w * 0.5, 11.5],
      [17, 7.5 + w],
      [13.8, 8.2],
      [11.8, 6.8],
      [11.8, 2.5, 0],
    ],
    { closed: false },
  );

export default registerMorpCon(defineMorpCon({
  name: 'stomach',
  title: 'Stomach',
  category: 'health',
  tier: 'paid',
  tags: ['stomach', 'digestion', 'nausea', 'gut', 'belly'],
  states: ['calm', 'upset'],
  duration: 600,
  parts: {
    body: { d: shape(0), origin: [13, 14], upset: { d: shape(0.8) } },
    swirl: { d: spiral, origin: [13.8, 14.6], draw: 0, rotate: -120, upset: { draw: 1, rotate: 0 } },
  },
  loops: {
    upset: (t) => ({
      swirl: { rotate: (t / 1600) * 360 },
      body: { rotate: 2 * Math.sin((t / 700) * Math.PI * 2) },
    }),
  },
  transitions: {
    'calm>upset': {
      body: { span: 0.8, wiggle: 6 },
      swirl: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'upset>calm': { swirl: { span: 0.4 }, body: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
