/** @mc-source  Newton's cradle: the end balls swing out in turn, knocking through the still row in the middle. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, line } from '../shapes.js';

const BAR_Y = 6.5;
const L = 10; // string length
const XS = [5.6, 8.8, 12, 15.2, 18.4];
const BALL = 0.6; // core radius; the stroke rounds it out to ~1.6
const AMP = (19 * Math.PI) / 180;

const swing = (x, a) => [x + L * Math.sin(a), BAR_Y + L * Math.cos(a)];

const parts = { bar: { d: line(3.6, BAR_Y, 20.4, BAR_Y) } };
XS.forEach((x, i) => {
  parts[`s${i}`] = { d: line(x, BAR_Y, x, BAR_Y + L), opacity: 0.35 };
  parts[`b${i}`] = { d: circle(x, BAR_Y + L, BALL), fill: 1 };
});

export default registerLoader(defineLoader({
  name: 'cradle',
  title: "Newton's cradle",
  category: 'orbit',
  tier: 'paid',
  tags: ['newton', 'cradle', 'pendulum', 'physics', 'swing', 'balls'],
  duration: 1400,
  still: 0.25,
  parts,
  frame(p) {
    // First half: the left ball swings out and back; second half: the right one. Pendulum
    // motion (sine), so each ball is fastest at the moment of impact.
    const left = p < 0.5 ? -AMP * Math.sin(2 * Math.PI * p) : 0;
    const right = p >= 0.5 ? AMP * Math.sin(2 * Math.PI * (p - 0.5)) : 0;
    const out = {};
    [[0, left], [4, right]].forEach(([i, a]) => {
      const [bx, by] = swing(XS[i], a);
      out[`s${i}`] = { d: line(XS[i], BAR_Y, bx, by) };
      out[`b${i}`] = { d: circle(bx, by, BALL) };
    });
    return out;
  },
}));
