/** @mc-source  Caution Tape: idle ↔ stretched — a short solid hazard-striped band stretches out diagonally across the frame, revealing more stripes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const S = [4, 17.5];
const E = [19.5, 7.5];
const L = Math.hypot(E[0] - S[0], E[1] - S[1]);
const dir = [(E[0] - S[0]) / L, (E[1] - S[1]) / L];
const n = [-dir[1], dir[0]];
const W = 2.8;
const at = (t, k = 0, s = 0) => [S[0] + dir[0] * (L * t + s) + n[0] * k, S[1] + dir[1] * (L * t + s) + n[1] * k];
const band = (t) => polygon(at(0, -W), at(t, -W), at(t, W), at(0, W));
const stripe = (t) => line(...at(t, -W + 1, -1.4), ...at(t, W - 1, 1.4));
const STRIPES = [0.15, 0.33, 0.62, 0.8].map(stripe).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'caution-tape',
  title: 'Caution Tape',
  category: 'alerts',
  tier: 'paid',
  tags: ['caution', 'warning', 'construction', 'do not cross', 'danger', 'restricted'],
  states: ['idle', 'stretched'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: STRIPES, maskWidth: 0.9 },
    band: { d: band(0.5), fill: 1, mask: 'm', stretched: { d: band(1) } },
  },
  timing: { band: { span: 1, ease: 'out' } },
  transitions: { 'stretched>idle': { band: { span: 0.8, ease: 'inOut' } } },
}));
