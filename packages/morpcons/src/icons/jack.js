/** @mc-source  Jack: lowered ↔ raised — the scissor arms fold up from flat to tall, lifting the saddle while the screw rod shortens between the joints. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const B = 20; // base y
const ARM = 8; // arm length (joint to joint)
const pose = (topY) => {
  const midY = (B + topY) / 2;
  const w = Math.sqrt(ARM * ARM - ((B - topY) / 2) ** 2);
  return {
    arms: polygon([12, B], [12 + w, midY], [12, topY], [12 - w, midY]),
    rod: line(12 - w, midY, 12 + w + 1.5, midY),
    saddle: line(9, topY, 15, topY),
  };
};
const low = pose(13);
const high = pose(5);

export default registerMorpCon(defineMorpCon({
  name: 'jack',
  title: 'Jack',
  category: 'workshop',
  tier: 'paid',
  tags: ['jack', 'lift', 'car', 'raise'],
  states: ['lowered', 'raised'],
  duration: 640,
  parts: {
    base: { d: line(5, B, 19, B) },
    arms: { d: low.arms, raised: { d: high.arms } },
    rod: { d: low.rod, raised: { d: high.rod } },
    saddle: { d: low.saddle, raised: { d: high.saddle } },
  },
  transitions: {
    'lowered>raised': { arms: { ease: 'inOut' }, rod: { ease: 'inOut' }, saddle: { ease: 'inOut' } },
    'raised>lowered': { arms: { ease: 'inOut' }, rod: { ease: 'inOut' }, saddle: { ease: 'inOut' } },
  },
}));
