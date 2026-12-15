/** @mc-source  Command Key: idle ↔ pressed — the key cap with the looped command symbol presses down onto its shadow and springs back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// The looped command symbol, scaled around (12, cy) from a 24-grid master.
function command(cy, s) {
  const P = (x, y) => `${Math.round((12 + (x - 12) * s) * 1000) / 1000} ${Math.round((cy + (y - 12) * s) * 1000) / 1000}`;
  const r = Math.round(3 * s * 1000) / 1000;
  const A = (x, y) => `A ${r} ${r} 0 1 0 ${P(x, y)}`;
  return `M ${P(15, 6)} L ${P(15, 18)} ${A(18, 15)} L ${P(6, 15)} ${A(9, 18)} L ${P(9, 6)} ${A(6, 9)} L ${P(18, 9)} ${A(15, 6)}`;
}

export default registerMorpCon(defineMorpCon({
  name: 'command-key',
  title: 'Command Key',
  category: 'hardware',
  tier: 'paid',
  tags: ['command', 'cmd', 'shortcut', 'keyboard', 'mac', 'hotkey'],
  states: ['idle', 'pressed'],
  revert: { pressed: 700 },
  duration: 320,
  parts: {
    shadow: { d: line(5, 21.5, 19, 21.5), pressed: { opacity: 0 } },
    key: { d: rect(2.5, 2, 19, 17, 3.5), pressed: { d: rect(2.5, 4.5, 19, 17, 3.5) } },
    symbol: { d: command(10.5, 0.62), pressed: { d: command(13, 0.62) } },
  },
  transitions: {
    'idle>pressed': { key: { ease: 'in' }, symbol: { ease: 'in' }, shadow: { span: 0.6 } },
    'pressed>idle': { key: { ease: 'spring' }, symbol: { ease: 'spring' }, shadow: { delay: 0.3, span: 0.7 } },
  },
}));
