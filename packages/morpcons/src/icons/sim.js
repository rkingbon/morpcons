/** @mc-source  SIM Card: missing ↔ inserted — the slash withdraws, the card drops into place and its chip draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
// card with a clipped top-right corner
const card = 'M 8.5 3 L 13.5 3 L 18 7.5 L 18 19 A 2 2 0 0 1 16 21 L 8 21 A 2 2 0 0 1 6 19 L 6 5.5 A 2.5 2.5 0 0 1 8.5 3 Z';

export default registerMorpCon(defineMorpCon({
  name: 'sim',
  title: 'SIM Card',
  category: 'networks',
  tier: 'paid',
  tags: ['sim', 'esim', 'card', 'carrier', 'mobile', 'phone'],
  states: ['missing', 'inserted'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, inserted: { draw: 0 } },
    card: { d: card, mask: 'gap', y: -1, inserted: { y: 0 } },
    chip: { d: rect(9, 11.5, 6, 6.5, 1.2), draw: 0, inserted: { draw: 1 } },
    chipLine: { d: line(9, 14.75, 15, 14.75), draw: 0, inserted: { draw: 1 } },
    slash: { d: slash, draw: 1, inserted: { draw: 0 } },
  },
  transitions: {
    'missing>inserted': {
      slash: { span: 0.4 }, gap: { span: 0.4 },
      card: { delay: 0.2, span: 0.5, ease: 'out', hop: 1.2 },
      chip: { delay: 0.5, span: 0.5, ease: 'out' },
      chipLine: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'inserted>missing': {
      chipLine: { span: 0.3 }, chip: { span: 0.45 },
      card: { delay: 0.2, span: 0.5 },
      slash: { delay: 0.35, span: 0.65, ease: 'out' }, gap: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));
