/** @mc-source  Diamond: a diamond hops and flips a quarter turn each bounce, squashing on landing over a breathing shadow. */
import { defineLoader, registerLoader } from '../loader.js';
import { line, polygon } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const HOPS = 4; // a quarter turn per hop → one full turn per cycle
const R = 4.6; // resting half-diagonal
const GROUND = 17.6; // where the bottom tip lands
const JUMP = 5.6;
const CONTACT = 0.18; // share of each hop spent squashing on the ground

const diamond = (w, h) => polygon([12, 12 - h], [12 + w, 12], [12, 12 + h], [12 - w, 12]);

export default registerLoader(defineLoader({
  name: 'diamond',
  title: 'Bouncing diamond',
  category: 'shapes',
  tier: 'paid',
  tags: ['diamond', 'bounce', 'jump', 'gem', 'squash', 'playful', 'loading'],
  duration: 2600,
  still: 0.06,
  parts: {
    shadow: { d: line(8, 20.5, 16, 20.5), opacity: 0.22 },
    gem: { d: diamond(R, R) },
  },
  frame(p) {
    const t = p * HOPS;
    const hop = Math.min(HOPS - 1, Math.floor(t));
    const q = t - hop;
    let height = 0;
    let squash = 0; // + = flattened, - = stretched tall
    let turn = 0;
    let odd = hop % 2 === 1;
    if (q < CONTACT) {
      squash = Math.sin((Math.PI * q) / CONTACT); // land, flatten, push off
    } else {
      const u = (q - CONTACT) / (1 - CONTACT);
      height = 4 * u * (1 - u); // gravity parabola
      squash = -0.5 * Math.sin(2 * Math.PI * u) ** 2; // stretched while rising and falling fast
      turn = ease(u);
      if (u > 0.5) odd = !odd; // orientation has (nearly) completed its quarter turn
    }
    const wW = R * (1 + 0.32 * squash); // world-horizontal half-diagonal
    const hW = R * (1 - 0.3 * squash); // world-vertical half-diagonal
    const [w, h] = odd ? [hW, wW] : [wW, hW]; // local axes are swapped after an odd quarter turn
    const cy = GROUND - hW - JUMP * height;
    const s = 4.2 * (1 + 0.25 * squash) * (1 - 0.45 * height);
    return {
      gem: { d: diamond(w, h), y: cy - 12, rotate: 90 * (hop + turn) },
      shadow: { d: line(12 - s, 20.5, 12 + s, 20.5), opacity: 0.28 - 0.14 * height },
    };
  },
}));
