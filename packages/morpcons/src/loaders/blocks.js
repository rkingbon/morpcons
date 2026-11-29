/** @mc-source  Blocks: two rounded blocks trade places, one vaulting over while the other ducks under, tumbling as they go. */
import { defineLoader, registerLoader } from '../loader.js';
import { rect } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const S = 6; // block size
const DX = 4.6; // half the distance between the two resting spots
const LIFT = 4.2; // how far a block arcs above / below the centre line

const block = rect(12 - S / 2, 12 - S / 2, S, S, 1.8);

export default registerLoader(defineLoader({
  name: 'blocks',
  title: 'Swapping blocks',
  category: 'shapes',
  tier: 'paid',
  tags: ['blocks', 'swap', 'tetris', 'squares', 'shuffle', 'exchange', 'loading'],
  duration: 2000,
  still: 0.17,
  parts: {
    a: { d: block, fill: 1 },
    b: { d: block },
  },
  frame(p) {
    // two swaps per cycle; each one is a half orbit around the centre
    const swap = p < 0.5 ? 0 : 1;
    const k = ease(clamp(((p - swap * 0.5) / 0.5 - 0.1) / 0.8));
    const ang = Math.PI * (swap + k); // 0 → π → 2π
    // a starts on the left and travels over the top, b mirrors it underneath
    const ax = -DX * Math.cos(ang);
    const ay = -LIFT * Math.sin(ang);
    // tumble half a turn per swap, so a full turn per cycle
    const spin = 180 * (swap + k);
    return {
      a: { x: ax, y: ay, rotate: spin },
      b: { x: -ax, y: -ay, rotate: spin },
    };
  },
}));
