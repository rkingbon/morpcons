/** @mc-source  Seismograph: calm ↔ quake — the flat trace turns into tall jagged spikes while the paper shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const trace = (a, b, c, d) =>
  poly([5.5, 12], [8, 12 - a], [10, 12 + b], [12, 12 - c], [14, 12 + d], [16, 12 - a], [18.5, 12]);

export default registerMorpCon(defineMorpCon({
  name: 'seismograph',
  title: 'Seismograph',
  category: 'lab',
  tier: 'paid',
  tags: ['seismograph', 'earthquake', 'seismic', 'tremor', 'geology'],
  states: ['calm', 'quake'],
  duration: 520,
  parts: {
    paper: { d: rect(2.5, 3, 19, 18, 3) },
    trace: { d: trace(0, 0, 0, 0), quake: { d: trace(4, 6, 6, 4) } },
  },
  transitions: {
    'calm>quake': { trace: { span: 0.7, ease: 'outBack' }, paper: { shake: 0.5, delay: 0.3, span: 0.7 } },
    'quake>calm': { trace: { span: 0.7, ease: 'inOut' } },
  },
}));
