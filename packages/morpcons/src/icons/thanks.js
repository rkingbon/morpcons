/** @mc-source  Thanks: idle ↔ thanked — two mitten palms tip together until they press flat, and three small light lines glow above. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

// Left mitten palm: straight inner edge on x = 12, fingertips leaning in at the top, wrist at the bottom. Right is its mirror.
const palm = (m) => {
  const X = (x) => (m ? 24 - x : x);
  return `M ${X(12)} 21 L ${X(12)} 9.4 C ${X(12)} 6.8 ${X(10.4)} 6.4 ${X(9.3)} 8.4 L ${X(6.7)} 13.6 C ${X(6.1)} 14.8 ${X(5.7)} 16 ${X(5.7)} 17.5 L ${X(5.7)} 21 Z`;
};
const O = [12, 5.6];
const rays = [-150, -90, -30].map((a) => line(...polar(O[0], O[1], 2, a), ...polar(O[0], O[1], 3.6, a))).join(' ');
const B = [12, 21];

export default registerMorpCon(defineMorpCon({
  name: 'thanks',
  title: 'Thanks',
  category: 'community',
  tier: 'paid',
  tags: ['thanks', 'thank you', 'gratitude', 'pray', 'please', 'appreciate'],
  states: ['idle', 'thanked'],
  duration: 640,
  parts: {
    left: { d: palm(false), origin: B, rotate: -8, x: -0.6, thanked: { rotate: 0, x: 0 } },
    right: { d: palm(true), origin: B, rotate: 8, x: 0.6, thanked: { rotate: 0, x: 0 } },
    rays: { d: rays, origin: O, opacity: 0, scale: 0.6, thanked: { opacity: 1, scale: 1 } },
  },
  timing: {
    left: { span: 0.6, ease: 'outBack' },
    right: { span: 0.6, ease: 'outBack' },
    rays: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'thanked>idle': { rays: { delay: 0, span: 0.35 }, left: { delay: 0.2, span: 0.8 }, right: { delay: 0.2, span: 0.8 } },
  },
}));
