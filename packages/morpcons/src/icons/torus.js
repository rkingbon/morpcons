/** @mc-source  Torus: flat ↔ tilted — the ring tilts back, the outer rim squashing to an ellipse and the inner hole flattening into a narrow eye. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const ell = (cx, cy, rx, ry) =>
  `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`;
// hole edges: a lower "smile" and a shorter upper lid
const lower = (cx, cy, rx, ry) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`;
const upper = (cx, cy, rx, ry) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`;

export default registerMorpCon(defineMorpCon({
  name: 'torus',
  title: 'Torus',
  category: 'geometry',
  tier: 'paid',
  tags: ['torus', 'donut', 'ring', '3d', 'solid'],
  states: ['flat', 'tilted'],
  duration: 700,
  parts: {
    rim: { d: ell(12, 12, 9.5, 9.5), tilted: { d: ell(12, 12, 10, 7.2) } },
    holeLow: { d: lower(12, 12, 3.6, 3.6), tilted: { d: lower(12, 10.8, 6, 3) } },
    holeUp: { d: upper(12, 12, 3.6, 3.6), tilted: { d: upper(12, 13.04, 4, 1.4) } },
  },
  timing: {
    rim: { span: 0.9, ease: 'outBack' },
    holeLow: { delay: 0.08, span: 0.9, ease: 'outBack' },
    holeUp: { delay: 0.08, span: 0.9, ease: 'outBack' },
  },
}));
