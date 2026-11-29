/** @mc-source  Bars stack: three lines of text type themselves out, then backspace away in reverse. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const out3 = (t) => 1 - Math.pow(1 - t, 3);
const in2 = (t) => t * t;
const X = 4;
const rows = [
  { y: 7, len: 16 },
  { y: 12, len: 11 },
  { y: 17, len: 14 },
];

export default registerLoader(defineLoader({
  name: 'bars-stack',
  title: 'Typing lines',
  category: 'bars',
  tier: 'paid',
  tags: ['text', 'typing', 'lines', 'skeleton', 'paragraph', 'writing', 'loading'],
  duration: 2200,
  still: 0.5,
  parts: {
    ...Object.fromEntries(rows.map((r, i) => [`t${i}`, { d: line(X, r.y, X + r.len, r.y), opacity: 0.16 }])),
    ...Object.fromEntries(rows.map((r, i) => [`l${i}`, { d: line(X, r.y, X, r.y), opacity: 0 }])),
  },
  frame(p) {
    const out = {};
    rows.forEach((r, i) => {
      // type top → bottom, hold, then erase bottom → top
      const start = 0.06 + i * 0.14;
      const stop = 0.6 + (2 - i) * 0.1 + 0.16;
      const type = out3(clamp((p - start) / 0.2));
      const erase = in2(clamp((p - stop + 0.16) / 0.16));
      const L = r.len * type * (1 - erase);
      // the line shows up as a cursor dot just before typing and blinks out after erasing
      const vis = Math.min(clamp((p - start + 0.05) / 0.05), clamp((stop + 0.05 - p) / 0.05));
      out[`l${i}`] = { d: line(X, r.y, X + L, r.y), opacity: vis };
    });
    return out;
  },
}));
