/** @mc-source  Attendance: absent ↔ present — the dash beside the student on the roll sheet bends into a check and the student nods. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'attendance',
  title: 'Attendance',
  category: 'learning',
  tier: 'paid',
  tags: ['attendance', 'roll call', 'present', 'register', 'check in'],
  states: ['absent', 'present'],
  duration: 500,
  parts: {
    sheet: { d: rect(3, 2.5, 18, 19, 2) },
    head: { d: circle(9, 8, 2.2), origin: [9, 8] },
    body: { d: 'M 5.5 16.5 A 3.5 3.5 0 0 1 12.5 16.5' },
    mark: {
      d: poly([14.5, 12], [16.5, 12], [18, 12]),
      present: { d: poly([14, 12], [15.8, 13.8], [18.5, 10]) },
    },
  },
  transitions: {
    'absent>present': {
      mark: { span: 0.7, ease: 'outBack' },
      head: { delay: 0.35, span: 0.65, hop: 1.2 },
    },
    'present>absent': { mark: { span: 0.7 } },
  },
}));
