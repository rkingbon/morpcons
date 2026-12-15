/** @mc-source  Pickaxe: idle ↔ swinging — the pick swings down from the grip again and again and sparks fly where its point strikes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Drawn upright with the grip end at G, then tilted with `rotate` around G.
const G = [6, 20];
const [gx, gy] = G;
const top = gy - 13;
const handle = line(gx, gy, gx, top + 1);
const head = `M ${gx - 7} ${top + 4} C ${gx - 3} ${top - 0.5} ${gx + 3} ${top - 0.5} ${gx + 7} ${top + 4}`;

const IDLE = 30;
const HIT = 50;
const rot = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180;
  const dx = x - gx, dy = y - gy;
  return [gx + dx * Math.cos(a) - dy * Math.sin(a), gy + dx * Math.sin(a) + dy * Math.cos(a)];
};
const tip = rot([gx + 7, top + 4], HIT);
const spark = (deg, r0, r1) => {
  const a = (deg * Math.PI) / 180;
  const at = (r) => [tip[0] + Math.cos(a) * r, tip[1] + Math.sin(a) * r];
  return { d: line(...at(r0 - 0.5), ...at(r0)), opacity: 0, swinging: { d: line(...at(r0), ...at(r1)), opacity: 1 } };
};
const swing = (d) => ({ d, origin: G, rotate: IDLE, swinging: { rotate: HIT } });
// repeated strikes: wind back fast, slam down, rest on impact
const strike = (t) => {
  const p = (t / 700) % 1;
  return p < 0.5 ? Math.sin(Math.PI * p * 2) : 0;
};

export default registerMorpCon(defineMorpCon({
  name: 'pickaxe',
  title: 'Pickaxe',
  category: 'workshop',
  tier: 'paid',
  tags: ['pickaxe', 'mine', 'dig', 'rock'],
  states: ['idle', 'swinging'],
  duration: 480,
  parts: {
    handle: swing(handle),
    head: swing(head),
    s0: spark(-95, 1.8, 3),
    s1: spark(-45, 1.8, 3),
    s2: spark(0, 1.8, 2.8),
  },
  loops: {
    swinging: (t) => {
      const k = strike(t);
      const o = 1 - Math.min(1, k * 3);
      return { handle: { rotate: -25 * k }, head: { rotate: -25 * k }, s0: { opacity: o }, s1: { opacity: o }, s2: { opacity: o } };
    },
  },
  transitions: {
    'idle>swinging': {
      handle: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      s0: { delay: 0.42, span: 0.5, ease: 'out' },
      s1: { delay: 0.42, span: 0.5, ease: 'out' },
      s2: { delay: 0.42, span: 0.5, ease: 'out' },
    },
    'swinging>idle': {
      s0: { span: 0.3 },
      s1: { span: 0.3 },
      s2: { span: 0.3 },
      handle: { delay: 0.1, span: 0.9, ease: 'outBack' },
      head: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
}));
