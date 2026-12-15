/** @mc-source  Rotate Gesture: idle ↔ rotating — two fingertips press down and travel a quarter turn around the circle, which grows arrowheads. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, polar } from '../shapes.js';

const R = 7.5;
const GAP = 34; // degrees kept clear on each side of a fingertip
const tip = (deg) => {
  const [x, y] = polar(12, 12, R, deg);
  return circle(x, y, 2.5);
};
const head = (deg, size) => arcHead(12, 12, R, deg, size);

export default registerMorpCon(defineMorpCon({
  name: 'twist',
  title: 'Rotate Gesture',
  category: 'cursors',
  tier: 'paid',
  tags: ['rotate gesture', 'twist', 'two fingers', 'touch', 'turn', 'gesture'],
  states: ['idle', 'rotating'],
  duration: 600,
  parts: {
    arcA: { d: arc(12, 12, R, -135 + GAP, 45 - GAP), rotating: { rotate: 90 } },
    arcB: { d: arc(12, 12, R, 45 + GAP, 225 - GAP), rotating: { rotate: 90 } },
    headA: { d: head(45 - GAP, 1), opacity: 0, rotating: { d: head(45 - GAP, 3), rotate: 90, opacity: 1 } },
    headB: { d: head(225 - GAP, 1), opacity: 0, rotating: { d: head(225 - GAP, 3), rotate: 90, opacity: 1 } },
    tipA: { d: tip(-135), rotating: { rotate: 90, fill: 1 } },
    tipB: { d: tip(45), rotating: { rotate: 90, fill: 1 } },
  },
  transitions: {
    'idle>rotating': {
      tipA: { span: 0.8, ease: 'inOut' },
      tipB: { span: 0.8, ease: 'inOut' },
      arcA: { span: 0.8, ease: 'inOut' },
      arcB: { span: 0.8, ease: 'inOut' },
      headA: { span: 0.8, ease: 'inOut' },
      headB: { span: 0.8, ease: 'inOut' },
    },
    'rotating>idle': {
      headA: { delay: 0.15, span: 0.85, ease: 'inOut' },
      headB: { delay: 0.15, span: 0.85, ease: 'inOut' },
      tipA: { delay: 0.15, span: 0.85, ease: 'inOut' },
      tipB: { delay: 0.15, span: 0.85, ease: 'inOut' },
      arcA: { delay: 0.15, span: 0.85, ease: 'inOut' },
      arcB: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));
