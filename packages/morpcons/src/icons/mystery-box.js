/** @mc-source  Mystery Box: closed ↔ open — the question block bumps up and a coin pops out over it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const coin = circle(12, 5.5, 3);
const bump = { span: 0.5, hop: 1.6 };

export default registerMorpCon(defineMorpCon({
  name: 'mystery-box',
  title: 'Mystery Box',
  category: 'games',
  tier: 'paid',
  tags: ['mystery', 'box', 'question', 'loot', 'surprise'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    coin: { d: coin, origin: [12, 5.5], y: 8, scale: 0.4, opacity: 0, open: { y: 0, scale: 1, opacity: 1 } },
    slit: { d: line(12, 4.3, 12, 6.7), origin: [12, 5.5], y: 8, scale: 0.4, opacity: 0, open: { y: 0, scale: 1, opacity: 1 } },
    popL: { d: line(7.6, 6, 5.8, 5.2), opacity: 0 },
    popR: { d: line(16.4, 6, 18.2, 5.2), opacity: 0 },
    block: { d: rect(4, 11, 16, 10.5, 2.5) },
    q: { d: 'M 10 14.6 C 10 13.4 10.9 12.9 12 12.9 C 13.1 12.9 14 13.5 14 14.5 C 14 15.8 12 16 12 17.3' },
    dot: { d: circle(12, 19.4, 0.85), fill: 1 },
  },
  transitions: {
    'closed>open': {
      block: bump, q: bump, dot: bump,
      coin: { delay: 0.15, span: 0.85, ease: 'outBack' }, slit: { delay: 0.15, span: 0.85, ease: 'outBack' },
      slit: { d: line(12, 4.3, 12, 6.7), origin: [12, 5.5], y: 8, scale: 0.4, opacity: 0, open: { y: 0, scale: 1, opacity: 1 } },
    popL: { delay: 0.5, span: 0.5, flash: 1 }, popR: { delay: 0.5, span: 0.5, flash: 1 },
    },
    'open>closed': { coin: { span: 0.5, ease: 'in' }, slit: { span: 0.5, ease: 'in' } },
  },
  loops: {
    open: (t) => { const y = -0.5 * Math.abs(Math.sin(t / 320)); return { coin: { y }, slit: { y } }; },
  },
}));
