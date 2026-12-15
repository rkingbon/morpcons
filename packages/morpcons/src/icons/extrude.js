/** @mc-source  Extrude: flat ↔ extruded — the face slides forward while its back face and depth edges pull out into a box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Extruded: front face 4..16 / 8..20, back face offset (+4, -4).
const back = (fx, fy, d) => poly([fx, fy], [fx + d, fy - d], [fx + 12 + d, fy - d], [fx + 12 + d, fy + 12 - d], [fx + 12, fy + 12]);

export default registerMorpCon(defineMorpCon({
  name: 'extrude',
  title: 'Extrude',
  category: 'creative',
  tier: 'paid',
  tags: ['extrude', '3d', 'depth', 'model'],
  states: ['flat', 'extruded'],
  duration: 600,
  parts: {
    back: { d: back(6, 6, 0), opacity: 0, extruded: { d: back(4, 8, 4), opacity: 1 } },
    edge: { d: line(18, 6, 18, 6), opacity: 0, extruded: { d: line(16, 8, 20, 4), opacity: 1 } },
    face: { d: rect(6, 6, 12, 12, 0.5), extruded: { d: rect(4, 8, 12, 12, 0.5) } },
  },
  timing: {
    face: { span: 0.75, ease: 'outBack' },
    back: { delay: 0.05, span: 0.95, ease: 'outBack' },
    edge: { delay: 0.05, span: 0.95, ease: 'outBack' },
  },
  transitions: {
    'extruded>flat': {
      face: { ease: 'inOut' },
      back: { span: 0.9, ease: 'inOut' },
      edge: { span: 0.9, ease: 'inOut' },
    },
  },
}));
