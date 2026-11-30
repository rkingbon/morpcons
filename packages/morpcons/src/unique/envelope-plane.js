/** @mc-source  Envelope → Paper Plane — the flap folds down the middle and the envelope's corners pull out into a paper plane. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

// Same four corners in both states (TL, TR, BR, BL), all sharp.
const envelope = [[3, 6, 0], [21, 6, 0], [21, 18, 0], [3, 18, 0]];
const plane = [[3, 9.5, 0], [21, 3, 0], [15, 21, 0], [11, 13, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'envelope-plane',
  title: 'Envelope to Paper Plane',
  category: 'communication',
  tier: 'free',
  tags: ['envelope', 'paper plane', 'send', 'mail', 'email', 'message', 'sent', 'deliver', 'submit'],
  states: ['envelope', 'plane'],
  duration: 640,
  parts: {
    body: { d: blob(envelope), plane: { d: blob(plane) } },
    // The flap's V becomes the plane's centre fold.
    flap: { d: poly([3, 6], [12, 13], [21, 6]), plane: { d: poly([11, 13], [16, 8], [21, 3]) } },
    trail1: { d: line(7.5, 15.5, 4, 19), draw: 0, plane: { draw: 1 } },
    trail2: { d: line(10.5, 19.5, 8.5, 21.5), draw: 0, plane: { draw: 1 } },
  },
  transitions: {
    'envelope>plane': {
      flap: { span: 0.55, ease: 'inOut' },
      body: { delay: 0.12, span: 0.75, ease: 'spring' },
      trail1: { delay: 0.62, span: 0.38, ease: 'out' },
      trail2: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'plane>envelope': {
      trail1: { span: 0.25 },
      trail2: { span: 0.25 },
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      flap: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
  },
  loops: {
    plane: (t) => {
      const y = Math.sin(t / 420) * 0.6;
      const x = Math.sin(t / 420 + 1) * 0.3;
      return { body: { x, y }, flap: { x, y } };
    },
  },
}));
