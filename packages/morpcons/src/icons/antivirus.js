/** @mc-source  Antivirus: idle ↔ scanning ↔ clean — a scan line sweeps the shield, the bug inside fades out and a check draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const shield =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
const gone = { origin: [12, 12.5], clean: { opacity: 0, scale: 0.4 } };

export default registerMorpCon(defineMorpCon({
  name: 'antivirus',
  title: 'Antivirus',
  category: 'privacy',
  tier: 'paid',
  tags: ['antivirus', 'malware', 'scan', 'virus', 'protection', 'security'],
  states: ['idle', 'scanning', 'clean'],
  duration: 560,
  parts: {
    shield: { d: shield },
    bug: { d: rect(10, 9.5, 4, 6.5, 2), ...gone },
    legs: { d: `${line(7.5, 11, 10, 12)} ${line(7.5, 15, 10, 14)} ${line(16.5, 11, 14, 12)} ${line(16.5, 15, 14, 14)}`, ...gone },
    scan: { d: line(7, 8, 17, 8), opacity: 0, scanning: { opacity: 1 } },
    check: { d: poly([8.5, 12], [11, 14.5], [15.5, 10]), draw: 0, clean: { draw: 1 } },
  },
  loops: {
    scanning: (t) => ({ scan: { y: 4.5 - 4.5 * Math.cos((t / 1400) * Math.PI * 2) } }),
  },
  transitions: {
    'scanning>clean': { bug: { span: 0.5 }, legs: { span: 0.5 }, scan: { span: 0.4 }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
    'idle>clean': { bug: { span: 0.5 }, legs: { span: 0.5 }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
  },
}));
