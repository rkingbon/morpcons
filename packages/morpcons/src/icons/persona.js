/** @mc-source  Persona: idle ↔ switched — the smiling mask slides away and a second, sly mask slides into its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const face = 'M 4 5 C 8.5 3.2 15.5 3.2 20 5 L 20 11 C 20 16.6 16.4 20.5 12 20.5 C 7.6 20.5 4 16.6 4 11 Z';
const out = { x: -6, opacity: 0 };
const inn = { x: 6, opacity: 0 };
const show = { x: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'persona',
  title: 'Persona',
  category: 'ai',
  tier: 'paid',
  tags: ['persona', 'role', 'character', 'mask', 'voice', 'style'],
  states: ['idle', 'switched'],
  duration: 620,
  parts: {
    // mask A: happy
    faceA: { d: face, switched: out },
    eyeAL: { d: poly([7, 10.5], [8.75, 8.8], [10.5, 10.5]), switched: out },
    eyeAR: { d: poly([13.5, 10.5], [15.25, 8.8], [17, 10.5]), switched: out },
    mouthA: { d: 'M 8.5 14.5 Q 12 18.2 15.5 14.5', switched: out },
    // mask B: sly
    faceB: { d: face, ...inn, switched: show },
    eyeBL: { d: line(7, 9.2, 10.5, 10.3), ...inn, switched: show },
    eyeBR: { d: line(13.5, 10.3, 17, 9.2), ...inn, switched: show },
    mouthB: { d: 'M 9 16 Q 13 16.8 15.5 14', ...inn, switched: show },
  },
  timing: {
    faceA: { span: 0.45, ease: 'in' }, eyeAL: { span: 0.45, ease: 'in' }, eyeAR: { span: 0.45, ease: 'in' }, mouthA: { span: 0.45, ease: 'in' },
    faceB: { delay: 0.45, span: 0.55, ease: 'out' }, eyeBL: { delay: 0.45, span: 0.55, ease: 'out' }, eyeBR: { delay: 0.45, span: 0.55, ease: 'out' }, mouthB: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'switched>idle': {
      faceB: { delay: 0, span: 0.45, ease: 'in' }, eyeBL: { delay: 0, span: 0.45, ease: 'in' }, eyeBR: { delay: 0, span: 0.45, ease: 'in' }, mouthB: { delay: 0, span: 0.45, ease: 'in' },
      faceA: { delay: 0.45, span: 0.55, ease: 'out' }, eyeAL: { delay: 0.45, span: 0.55, ease: 'out' }, eyeAR: { delay: 0.45, span: 0.55, ease: 'out' }, mouthA: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
