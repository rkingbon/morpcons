/** @mc-source  Cone: upright ↔ tipped — the cone tips over onto its side and rolls a few degrees around its apex. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const APEX = [12, 3.5];
const BY = 17;
const RX = 7;
const ell = (ry) =>
  `M ${12 - RX} ${BY} A ${RX} ${ry} 0 0 0 ${12 + RX} ${BY} A ${RX} ${ry} 0 0 0 ${12 - RX} ${BY}`;
const O = [12, 11.5];
// tipped: lying on its side, apex to the right; base ellipse opens up a little as it rolls
const tip = { origin: O, tipped: { rotate: 72, y: 1.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'cone',
  title: 'Cone',
  category: 'geometry',
  tier: 'paid',
  tags: ['cone', '3d', 'solid', 'funnel', 'point'],
  states: ['upright', 'tipped'],
  duration: 720,
  parts: {
    base: { d: ell(2.6), ...tip, tipped: { ...tip.tipped, d: ell(3.6) } },
    left: { d: line(...APEX, 12 - RX, BY), ...tip },
    right: { d: line(...APEX, 12 + RX, BY), ...tip },
  },
  timing: {
    base: { span: 1, ease: 'outBack' },
    left: { span: 1, ease: 'outBack' },
    right: { span: 1, ease: 'outBack' },
  },
}));
