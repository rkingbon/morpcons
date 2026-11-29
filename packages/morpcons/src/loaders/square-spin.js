/** @mc-source  Square spin: a card flips over sideways, then end over end, while slowly turning. */
import { defineLoader, registerLoader } from '../loader.js';
import { rect } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));
const smooth = (t) => t * t * (3 - 2 * t);
const S = 12;
const R = 2.2;

export default registerLoader(defineLoader({
  name: 'square-spin',
  title: 'Flipping card',
  category: 'shapes',
  tier: 'paid',
  tags: ['square', 'flip', 'card', '3d', 'spin', 'rotate', 'loading'],
  duration: 2000,
  still: 0.2,
  parts: { card: { d: rect(6, 6, S, S, R) } },
  frame(p) {
    const half = p < 0.5 ? 0 : 1;
    const q = clamp(((p - half * 0.5) / 0.5 - 0.1) / 0.8); // short rest at each face
    const theta = Math.PI * ease(q);
    const c = Math.abs(Math.cos(theta));
    // perspective-ish: the card gets a little smaller as it turns edge-on
    const depth = 1 - 0.08 * Math.sin(theta);
    const w = (half === 0 ? S * c : S) * depth;
    const h = (half === 0 ? S : S * c) * depth;
    // the front is an outline, the back is solid; swap while the card is edge-on
    const back = smooth(clamp((ease(q) - 0.3) / 0.4));
    const fill = half === 0 ? back : 1 - back;
    return {
      card: { d: rect(12 - w / 2, 12 - h / 2, w, h, R * Math.min(1, c * 3 + 0.2)), fill, rotate: p * 360 },
    };
  },
}));
