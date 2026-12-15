/** @mc-source  Pipe: dry ↔ flowing — water drops run along the pipe, round the elbow and drip from the open end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// elbow: in from the left at y 5.5–11.5, bend, out downward at x 12.5–18.5
const outer = 'M 3 5.5 L 13.5 5.5 C 16.3 5.5 18.5 7.7 18.5 10.5 L 18.5 18';
const inner = 'M 3 11.5 L 11.5 11.5 C 12.05 11.5 12.5 11.95 12.5 12.5 L 12.5 18';
// centre line through the pipe: straight, quarter turn, straight, then a short fall out the end
const CX = 15.5, CY = 8.5, BR = 3; // bend
const SEG = [9.5, (Math.PI * BR) / 2, 6.5, 3]; // left run, bend, down run, drip
const TOTAL = SEG.reduce((a, b) => a + b, 0);
function along(s) {
  if (s < SEG[0]) return [3 + s, CY];
  s -= SEG[0];
  if (s < SEG[1]) {
    const a = -Math.PI / 2 + s / BR;
    return [12.5 + BR * Math.cos(a), CY + BR + BR * Math.sin(a)];
  }
  s -= SEG[1];
  return [CX, 11.5 + s];
}
// each drop rests at its own phase along the pipe; the loop moves it relative to that spot
const PHASES = [0.2, 0.5, 0.8];
const drop = (ph) => {
  const [x, y] = along(ph * TOTAL);
  return { d: circle(x, y, 0.6), fill: 1, opacity: 0, flowing: { opacity: 1 } };
};
const offset = (ph, p) => {
  const [bx, by] = along(ph * TOTAL);
  const [x, y] = along(p * TOTAL);
  const fade = Math.min(1, p * 8, (1 - p) * 6);
  return { x: x - bx, y: y - by, opacity: fade };
};

export default registerMorpCon(defineMorpCon({
  name: 'pipe',
  title: 'Pipe',
  category: 'workshop',
  tier: 'paid',
  tags: ['pipe', 'plumbing', 'water', 'flow'],
  states: ['dry', 'flowing'],
  duration: 480,
  parts: {
    outer: { d: outer },
    inner: { d: inner },
    flangeIn: { d: line(5, 4, 5, 13) },
    flangeOut: { d: line(11, 18, 20, 18) },
    w1: drop(PHASES[0]),
    w2: drop(PHASES[1]),
    w3: drop(PHASES[2]),
  },
  loops: {
    flowing: (t) => {
      const p = (t / 1500) % 1;
      const at = (ph) => offset(ph, (p + ph) % 1);
      return { w1: at(PHASES[0]), w2: at(PHASES[1]), w3: at(PHASES[2]) };
    },
  },
  transitions: {
    'dry>flowing': { w1: { span: 0.5 }, w2: { delay: 0.2, span: 0.5 }, w3: { delay: 0.4, span: 0.5 } },
    'flowing>dry': { w1: { span: 0.6 }, w2: { span: 0.6 }, w3: { span: 0.6 } },
  },
}));
