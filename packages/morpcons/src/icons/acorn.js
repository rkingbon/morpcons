/** @mc-source  Acorn: hanging ↔ dropped — the acorn falls from its twig, bounces once on landing and its cap tips over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Fall with gravity, land at 62%, one small bounce, settle.
const bounce = (p) => {
  if (p < 0.62) return (p / 0.62) ** 2;
  const q = (p - 0.62) / 0.38;
  return 1 - 0.09 * Math.sin(q * Math.PI) * (1 - q * 0.3);
};

const twig = blob([[3, 4.5], [8, 3.2], [13, 3.4], [20.5, 2.6]], { closed: false });
const cap = blob([[6.8, 9.5, 0], [7.7, 6.9], [12, 5.6], [16.3, 6.9], [17.2, 9.5, 0]]);
const nut = blob([[8, 9.5, 0.3], [8.4, 13.4], [12, 16.8, 0.3], [15.6, 13.4], [16, 9.5, 0.3]], { closed: false });
const DROP = 4.6;

export default registerMorpCon(defineMorpCon({
  name: 'acorn',
  title: 'Acorn',
  category: 'outdoors',
  tier: 'paid',
  tags: ['acorn', 'oak', 'nut', 'autumn', 'seed'],
  states: ['hanging', 'dropped'],
  duration: 650,
  parts: {
    twig: { d: twig },
    stem: { d: line(12, 5.6, 12, 3.4), origin: [16.5, 9.5], dropped: { y: DROP, rotate: 14 } },
    cap: { d: cap, origin: [16.5, 9.5], dropped: { y: DROP, rotate: 14 } },
    nut: { d: nut, dropped: { y: DROP } },
  },
  transitions: {
    'hanging>dropped': {
      nut: { span: 0.85, ease: bounce },
      cap: { span: 0.9, ease: bounce },
      stem: { span: 0.9, ease: bounce },
    },
    'dropped>hanging': {
      cap: { span: 0.8, ease: 'outBack' },
      stem: { span: 0.8, ease: 'outBack' },
      nut: { delay: 0.1, span: 0.8, ease: 'outBack' },

    },
  },
}));
