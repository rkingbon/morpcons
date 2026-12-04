/** @mc-source  Appointment: idle ↔ booked — the medical cross slides aside and a check ticks onto the calendar page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'appointment',
  title: 'Appointment',
  category: 'health',
  tier: 'free',
  tags: ['appointment', 'booking', 'doctor', 'visit', 'schedule'],
  states: ['idle', 'booked'],
  duration: 520,
  revert: { booked: 2000 },
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5), origin: [12, 21] },
    header: { d: line(3, 9.5, 21, 9.5), origin: [12, 21] },
    ringL: { d: line(8, 2.5, 8, 6.5), origin: [12, 21] },
    ringR: { d: line(16, 2.5, 16, 6.5), origin: [12, 21] },
    crossV: { d: line(12, 12.5, 12, 18.5), booked: { d: line(7.5, 13, 7.5, 18) } },
    crossH: { d: line(9, 15.5, 15, 15.5), booked: { d: line(5, 15.5, 10, 15.5) } },
    check: { d: poly([12.8, 15.6], [14.8, 17.6], [18.6, 13.4]), draw: 0, booked: { draw: 1 } },
  },
  timing: { crossV: { ease: 'outBack' }, crossH: { ease: 'outBack' } },
  transitions: {
    'idle>booked': {
      crossV: { span: 0.6 }, crossH: { span: 0.6 },
      check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.12 },
      ringL: { delay: 0.35, span: 0.5, hop: 1 }, ringR: { delay: 0.4, span: 0.5, hop: 1 },
    },
    'booked>idle': { check: { span: 0.35 }, crossV: { delay: 0.2, span: 0.8 }, crossH: { delay: 0.2, span: 0.8 } },
  },
}));
