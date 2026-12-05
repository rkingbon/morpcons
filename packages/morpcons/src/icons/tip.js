/** @mc-source  Tip: idle ↔ added — the coin flips up, tumbles and drops into the tip cup, which bobs as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const cup = 'M 4.5 10 L 6.3 19.2 A 2.2 2.2 0 0 0 8.5 21 L 15.5 21 A 2.2 2.2 0 0 0 17.7 19.2 L 19.5 10 Z';
const cut = { mask: 'rim' };

export default registerMorpCon(defineMorpCon({
  name: 'tip',
  title: 'Tip',
  category: 'money',
  tier: 'paid',
  tags: ['tip', 'gratuity', 'service', 'thanks', 'jar'],
  states: ['idle', 'added'],
  revert: { added: 1800 },
  duration: 640,
  parts: {
    // Coin is hidden below the cup's rim, so it sinks in.
    rim: { role: 'mask', d: rect(4, 10, 16, 14), fill: 1 },
    cup: { d: cup, origin: [12, 21] },
    band: { d: 'M 7.8 14.5 L 16.2 14.5', origin: [12, 21] },
    coin: { d: circle(12, 4.5, 3), ...cut, origin: [12, 4.5], added: { d: circle(12, 9.6, 3) } },
    mark: { d: 'M 12 3 L 12 6', ...cut, origin: [12, 4.5], added: { d: 'M 12 8.1 L 12 11.1' } },
  },
  transitions: {
    'idle>added': {
      coin: { span: 0.7, ease: 'in', hop: 4 }, mark: { span: 0.7, ease: 'in', hop: 4 },
      cup: { delay: 0.65, span: 0.35, hop: 1 }, band: { delay: 0.65, span: 0.35, hop: 1 },
    },
    'added>idle': { coin: { span: 0.7, ease: 'outBack' }, mark: { span: 0.7, ease: 'outBack' } },
  },
}));
