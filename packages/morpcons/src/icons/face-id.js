/** @mc-source  Face ID: idle → scanning → verified — the frame pulses in while scanning, then the smile turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const corners = {
  tl: { d: 'M 3 8 L 3 5 A 2 2 0 0 1 5 3 L 8 3', dir: [1, 1] },
  tr: { d: 'M 16 3 L 19 3 A 2 2 0 0 1 21 5 L 21 8', dir: [-1, 1] },
  br: { d: 'M 21 16 L 21 19 A 2 2 0 0 1 19 21 L 16 21', dir: [-1, -1] },
  bl: { d: 'M 8 21 L 5 21 A 2 2 0 0 1 3 19 L 3 16', dir: [1, -1] },
};
const cornerParts = Object.fromEntries(Object.entries(corners).map(([k, c]) => [k, { d: c.d }]));
const feature = { origin: [12, 11], verified: { opacity: 0, scale: 0.6 } };

export default registerMorpCon(defineMorpCon({
  name: 'face-id',
  title: 'Face ID',
  category: 'identity',
  tier: 'paid',
  tags: ['face id', 'face', 'biometric', 'scan', 'recognition', 'identity', 'auth', 'verified'],
  states: ['idle', 'scanning', 'verified'],
  revert: { verified: 1600 },
  duration: 500,
  parts: {
    ...cornerParts,
    eyeL: { d: line(8.5, 8.5, 8.5, 10), ...feature },
    eyeR: { d: line(15.5, 8.5, 15.5, 10), ...feature },
    nose: { d: poly([12, 9], [12, 13], [11, 13]), ...feature },
    smile: {
      d: 'M 8.5 15.5 Q 10 17 12 17 Q 14 17 15.5 15.5',
      verified: { d: 'M 7.5 12.5 Q 9 14 10.5 15.5 Q 13.5 12.5 16.5 9.5' },
    },
  },
  loops: {
    scanning: (t) => {
      const k = 0.9 * (0.5 - 0.5 * Math.cos(t / 190));
      const out = {};
      for (const [name, c] of Object.entries(corners)) out[name] = { x: c.dir[0] * k, y: c.dir[1] * k };
      out.eyeL = { opacity: 0.6 + 0.4 * Math.cos(t / 190) };
      out.eyeR = { opacity: 0.6 + 0.4 * Math.cos(t / 190) };
      return out;
    },
  },
  transitions: {
    'scanning>verified': {
      eyeL: { span: 0.4 },
      eyeR: { span: 0.4 },
      nose: { span: 0.4 },
      smile: { delay: 0.2, span: 0.8, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(corners).map((k) => [k, { delay: 0.4, span: 0.6, pop: 0.06 }])),
    },
    'verified>idle': {
      smile: { span: 0.6 },
      eyeL: { delay: 0.35, span: 0.65, ease: 'outBack' },
      eyeR: { delay: 0.35, span: 0.65, ease: 'outBack' },
      nose: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
