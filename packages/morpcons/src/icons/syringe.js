/** @mc-source  Syringe: filled → injected — the plunger pushes in and the liquid in the barrel drains. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// Drawn horizontally (needle to the right) and turned −45°.
const plunger = (tx) => {
  const sx = tx + 7; // stopper
  return `M ${tx} 10 L ${tx} 14 M ${tx} 12 L ${sx} 12 M ${sx} 10.5 L ${sx} 13.5`;
};

export default registerMorpCon(defineMorpCon({
  name: 'syringe',
  title: 'Syringe',
  category: 'health',
  tier: 'free',
  tags: ['syringe', 'injection', 'vaccine', 'shot', 'needle'],
  states: ['filled', 'injected'],
  duration: 600,
  parts: {
    barrel: { d: rect(7.5, 8, 9.5, 8, 1.5), rotate: -45 },
    needle: { d: 'M 17 12 L 21 12', rotate: -45 },
    plunger: { d: plunger(2.5), rotate: -45, injected: { d: plunger(5.5) } },
    liquid: { d: rect(11.5, 11, 3, 2, 0.5), fill: 1, rotate: -45, injected: { d: rect(14.5, 11, 0, 2, 0), opacity: 0 } },
  },
  timing: { plunger: { ease: 'inOut' }, liquid: { ease: 'inOut' } },
  transitions: {
    'filled>injected': { liquid: { span: 0.85 } },
  },
}));
