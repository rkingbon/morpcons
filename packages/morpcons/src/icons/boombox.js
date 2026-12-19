/** @mc-source  Boombox: off ↔ on — the speaker cones thump and sound arcs pulse out of both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, rect } from '../shapes.js';

const C = [12, 14.5];
const wave = { origin: C, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'boombox',
  title: 'Boombox',
  category: 'audio-video',
  tier: 'paid',
  tags: ['boombox', 'stereo', 'radio', 'music'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    body: { d: rect(5, 10, 14, 9, 2) },
    handle: { d: poly([8, 10], [8, 6.5], [16, 6.5], [16, 10]) },
    coneL: { d: circle(8.8, 14.5, 2), origin: [8.8, 14.5] },
    coneR: { d: circle(15.2, 14.5, 2), origin: [15.2, 14.5] },
    waveL: { d: arc(C[0], C[1], 9.6, 160, 200), ...wave },
    waveR: { d: arc(C[0], C[1], 9.6, -20, 20), ...wave },
  },
  timing: { waveL: { delay: 0.3, span: 0.7, ease: 'out' }, waveR: { delay: 0.3, span: 0.7, ease: 'out' } },
  transitions: {
    'off>on': { coneL: { span: 0.5, pop: 0.25 }, coneR: { delay: 0.1, span: 0.5, pop: 0.25 } },
    'on>off': { waveL: { span: 0.5 }, waveR: { span: 0.5 } },
  },
  loops: {
    on: (t) => {
      const beat = Math.max(0, Math.sin(t / 100));
      return {
        coneL: { scale: 1 + 0.14 * beat },
        coneR: { scale: 1 + 0.14 * beat },
        waveL: { opacity: 0.5 + 0.5 * beat },
        waveR: { opacity: 0.5 + 0.5 * beat },
      };
    },
  },
}));
