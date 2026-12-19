/** @mc-source  Before / After: before ↔ after — the split slider wipes across the photo, tinting the edited side behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const X0 = 7, X1 = 17;
const at = (x) => ({
  top: line(x, 2, x, 9.6),
  bot: line(x, 14.4, x, 22),
  knob: circle(x, 12, 2.4),
  tint: rect(4, 5, x - 4, 14, 0.5),
});
const A = at(X0), B = at(X1);
const wipe = { span: 0.8, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'before-after',
  title: 'Before / After',
  category: 'camera',
  tier: 'paid',
  tags: ['before', 'after', 'compare', 'edit'],
  states: ['before', 'after'],
  duration: 700,
  parts: {
    tint: { d: A.tint, fill: 1, opacity: 0.25, after: { d: B.tint } },
    frame: { d: rect(3, 4, 18, 16, 2) },
    ridge: { d: poly([3.5, 17], [9, 11.5], [13, 15], [15.5, 13], [20.5, 17]) },
    top: { d: A.top, after: { d: B.top } },
    bot: { d: A.bot, after: { d: B.bot } },
    knob: { d: A.knob, after: { d: B.knob } },
  },
  timing: { tint: wipe, top: wipe, bot: wipe, knob: wipe },
}));
