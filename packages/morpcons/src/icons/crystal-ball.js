/** @mc-source  Prediction: idle ↔ predicting — the shine inside the ball swirls round and brightens into a sparkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, sparkle } from '../shapes.js';

const C = [12, 10];

export default registerMorpCon(defineMorpCon({
  name: 'crystal-ball',
  title: 'Prediction',
  category: 'ai',
  tier: 'paid',
  tags: ['prediction', 'forecast', 'predict', 'future', 'insight', 'crystal ball'],
  states: ['idle', 'predicting'],
  duration: 620,
  parts: {
    ball: { d: circle(C[0], C[1], 7.5) },
    stand: { d: poly([7.5, 16.2], [6, 20.5], [18, 20.5], [16.5, 16.2]) },
    shine: { d: arc(C[0], C[1], 4.3, 190, 255), origin: C, predicting: { rotate: 300, scale: 0.3, opacity: 0 } },
    spark: { d: sparkle(C[0], C[1], 3.6, 1.1), origin: C, scale: 0, opacity: 0, rotate: -120, predicting: { scale: 1, opacity: 1, rotate: 0 } },
  },
  timing: {
    shine: { span: 0.6, ease: 'in' },
    spark: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'predicting>idle': { spark: { delay: 0, span: 0.45, ease: 'in' }, shine: { delay: 0.35, span: 0.65, ease: 'out' } },
  },
  loops: {
    predicting: (t) => ({ spark: { scale: 1 + 0.12 * Math.sin((t / 800) * Math.PI * 2), rotate: 8 * Math.sin((t / 1600) * Math.PI * 2) } }),
  },
}));
