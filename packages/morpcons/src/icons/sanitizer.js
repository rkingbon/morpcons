/** @mc-source  Hand Sanitizer: idle → pumped — the pump head presses down and a drop squirts from the nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const drop = (x, y) =>
  `M ${x} ${y - 1.9} C ${x} ${y - 1.9} ${x - 1.3} ${y - 0.3} ${x - 1.3} ${y + 0.5} A 1.3 1.3 0 0 0 ${x + 1.3} ${y + 0.5} C ${x + 1.3} ${y - 0.3} ${x} ${y - 1.9} ${x} ${y - 1.9} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'sanitizer',
  title: 'Hand Sanitizer',
  category: 'health',
  tier: 'paid',
  tags: ['sanitizer', 'gel', 'hygiene', 'pump', 'clean'],
  states: ['idle', 'pumped'],
  duration: 520,
  revert: { pumped: 1400 },
  parts: {
    body: { d: rect(4.5, 11, 11, 10, 3) },
    collar: { d: 'M 8 11 L 8 9 L 12 9 L 12 11' },
    stem: { d: line(10, 9, 10, 5), pumped: { d: line(10, 9, 10, 7) } },
    head: { d: poly([7.5, 4], [17.5, 4], [17.5, 5.5]), pumped: { d: poly([7.5, 6], [17.5, 6], [17.5, 7.5]) } },
    crossV: { d: line(10, 14, 10, 18) },
    crossH: { d: line(8, 16, 12, 16) },
    drop: { d: drop(17.5, 8), fill: 1, origin: [17.5, 7], scale: 0, pumped: { d: drop(17.5, 11.5), scale: 1 } },
  },
  timing: { stem: { span: 0.45, ease: 'out' }, head: { span: 0.45, ease: 'out' } },
  transitions: {
    'idle>pumped': { drop: { delay: 0.35, span: 0.65, ease: 'out' } },
    'pumped>idle': { drop: { span: 0.35 }, stem: { delay: 0.2, span: 0.8, ease: 'outBack' }, head: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
