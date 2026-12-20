/** @mc-source  New → Crescent → Half → Full — the moon's lit edge sweeps across its face until it's round and cratered. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const C = [12, 12];
const R = 8.6;

// The lit part: the right-hand limb (a fixed half circle) closed by the terminator curve.
// c = how far the terminator bulges: -1 = on the limb (nothing lit), 0 = straight (half), 1 = left limb (full).
function lit(c) {
  const sharp = c < 0.99 ? 0 : 1;
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const a = ((-90 + i * 30) * Math.PI) / 180;
    const p = [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)];
    pts.push(i === 0 || i === 6 ? [...p, sharp] : p);
  }
  for (let i = 1; i <= 5; i++) {
    const a = ((90 + i * 30) * Math.PI) / 180;
    pts.push([C[0] + c * R * Math.cos(a), C[1] + R * Math.sin(a)]);
  }
  return blob(pts);
}

const craters = [[9.2, 9.4, 1.1], [13.6, 14.6, 0.9], [8.8, 15, 0.7]];

export default registerMorpCon(defineMorpCon({
  name: 'moon-phases',
  title: 'New Moon to Full Moon',
  category: 'weather',
  tier: 'paid',
  tags: ['moon', 'phases', 'crescent', 'half moon', 'full moon', 'new moon', 'night', 'lunar', 'progress', 'cycle'],
  states: ['new', 'crescent', 'half', 'full'],
  duration: 680,
  parts: {
    // the unlit disc, faint while part of the moon is lit
    shadow: { d: circle(C[0], C[1], R), crescent: { opacity: 0.3 }, half: { opacity: 0.3 }, full: { opacity: 0 } },
    lit: { d: lit(-1), opacity: 0, crescent: { d: lit(-0.45), opacity: 1 }, half: { d: lit(0), opacity: 1 }, full: { d: lit(1), opacity: 1 } },
    ...Object.fromEntries(craters.map(([x, y, r], i) => [
      `crater${i}`,
      { d: circle(x, y, r), fill: 1, scale: 0, origin: [x, y], full: { scale: 1 } },
    ])),
  },
  timing: {
    lit: { span: 0.85, ease: 'inOut' },
    shadow: { span: 0.6 },
  },
  transitions: {
    'new>crescent': {
      lit: { span: 0.85, ease: 'out' },
      shadow: { span: 0.6 },
    },
    'half>full': {
      lit: { span: 0.75, ease: 'inOut' },
      shadow: { delay: 0.4, span: 0.4 },
      crater0: { delay: 0.6, span: 0.4, ease: 'outBack' },
      crater1: { delay: 0.68, span: 0.32, ease: 'outBack' },
      crater2: { delay: 0.74, span: 0.26, ease: 'outBack' },
    },
    'full>new': {
      crater0: { span: 0.25 },
      crater1: { span: 0.25 },
      crater2: { span: 0.25 },
      lit: { delay: 0.1, span: 0.9, ease: 'inOut' },
      shadow: { delay: 0.1, span: 0.5 },
    },
    'full>half': {
      crater0: { span: 0.25 },
      crater1: { span: 0.25 },
      crater2: { span: 0.25 },
      lit: { delay: 0.15, span: 0.8, ease: 'inOut' },
      shadow: { delay: 0.15, span: 0.5 },
    },
    'new>full': {
      lit: { span: 0.75, ease: 'inOut' },
      shadow: { span: 0.75 },
      crater0: { delay: 0.6, span: 0.4, ease: 'outBack' },
      crater1: { delay: 0.68, span: 0.32, ease: 'outBack' },
      crater2: { delay: 0.74, span: 0.26, ease: 'outBack' },
    },
    'full>crescent': {
      crater0: { span: 0.25 },
      crater1: { span: 0.25 },
      crater2: { span: 0.25 },
      lit: { delay: 0.15, span: 0.85, ease: 'inOut' },
      shadow: { delay: 0.15, span: 0.6 },
    },
  },
}));
