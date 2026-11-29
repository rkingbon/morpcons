/** @mc-source  Wave: idle ↔ waving — the open hand swings back and forth from the wrist with motion lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

// Open hand (Lucide-style proportions), written absolute and scaled 0.85 toward the wrist.
const S = 0.85;
const CX = 12;
const CY = 22;
const raw =
  'M 18 11 L 18 6 A 2 2 0 0 0 14 6 ' +
  'M 14 10 L 14 4 A 2 2 0 0 0 10 4 L 10 6 ' +
  'M 10 10.5 L 10 6 A 2 2 0 0 0 6 6 L 6 14 ' +
  'M 18 8 A 2 2 0 1 1 22 8 L 22 14 A 8 8 0 0 1 14 22 L 12 22 C 9.2 22 7.5 21.14 6.01 19.66 L 2.41 16.06 A 2 2 0 0 1 5.24 13.24 L 7 15';
function scaled(d) {
  const t = d.split(/\s+/);
  const out = [];
  let i = 0;
  const pt = () => {
    const x = (parseFloat(t[i]) - CX) * S + CX;
    const y = (parseFloat(t[i + 1]) - CY) * S + CY;
    i += 2;
    return `${Math.round(x * 1000) / 1000} ${Math.round(y * 1000) / 1000}`;
  };
  while (i < t.length) {
    const c = t[i++];
    out.push(c);
    if (c === 'M' || c === 'L') out.push(pt());
    else if (c === 'C') out.push(pt(), pt(), pt());
    else if (c === 'A') {
      out.push(String(parseFloat(t[i]) * S), String(parseFloat(t[i + 1]) * S), t[i + 2], t[i + 3], t[i + 4]);
      i += 5;
      out.push(pt());
    }
  }
  return out.join(' ');
}
const hand = scaled(raw);
const wrist = [12, 21];

export default registerMorpCon(defineMorpCon({
  name: 'wave',
  title: 'Wave',
  category: 'communication',
  tier: 'paid',
  tags: ['wave', 'hello', 'hi', 'greeting', 'hand', 'waving', 'welcome', 'goodbye'],
  states: ['idle', 'waving'],
  duration: 560,
  parts: {
    hand: { d: hand, origin: wrist },
    left: { d: arc(9, 10, 7.2, -170, -128), origin: wrist, draw: 0, waving: { draw: 1 } },
    right: { d: arc(15, 10, 7.2, -52, -10), origin: wrist, draw: 0, waving: { draw: 1 } },
  },
  transitions: {
    'idle>waving': {
      hand: { wiggle: 16 },
      left: { delay: 0.3, span: 0.5, ease: 'out' },
      right: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'waving>idle': { left: { span: 0.4 }, right: { span: 0.4 } },
  },
  loops: {
    waving: (t) => {
      const s = Math.sin(t / 150);
      return {
        hand: { rotate: 14 * s },
        left: { opacity: 0.55 + 0.45 * Math.max(0, -s) },
        right: { opacity: 0.55 + 0.45 * Math.max(0, s) },
      };
    },
  },
}));
