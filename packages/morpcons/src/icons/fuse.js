/** @mc-source  Fuse: ok ↔ blown — a spark flashes in the glass cartridge and the wire snaps into two bent ends. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect, sparkle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'fuse',
  title: 'Fuse',
  category: 'workshop',
  tier: 'paid',
  tags: ['fuse', 'electric', 'circuit', 'blown'],
  states: ['ok', 'blown'],
  duration: 520,
  parts: {
    capL: { d: rect(3, 7.5, 3.5, 9, 1) },
    capR: { d: rect(17.5, 7.5, 3.5, 9, 1) },
    glassT: { d: line(6.5, 8.5, 17.5, 8.5) },
    glassB: { d: line(6.5, 15.5, 17.5, 15.5) },
    wireL: { d: poly([6.5, 12], [9.5, 12], [12, 12]), blown: { d: poly([6.5, 12], [9.5, 12], [10.5, 13]) } },
    wireR: { d: poly([17.5, 12], [14.5, 12], [12, 12]), blown: { d: poly([17.5, 12], [14.5, 12], [13.5, 11]) } },
    spark: { d: sparkle(12, 12, 3.2, 0.9), fill: 1, opacity: 0, scale: 0.3, origin: [12, 12] },
  },
  transitions: {
    'ok>blown': {
      spark: { span: 0.7, flash: 1, pop: 1.8 },
      wireL: { delay: 0.15, span: 0.6, ease: 'outBack' },
      wireR: { delay: 0.15, span: 0.6, ease: 'outBack' },
    },
    'blown>ok': { wireL: { span: 0.6 }, wireR: { span: 0.6 } },
  },
}));
