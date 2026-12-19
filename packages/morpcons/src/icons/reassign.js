/** @mc-source  Reassign: a ↔ b — a small task card travels along the arc from one person to the other as the arrow flips direction. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, arcHead, circle, rect } from '../shapes.js';

const head = (cx) => circle(cx, 14.5, 2.4);
const body = (cx) => `M ${cx - 3.2} 21 L ${cx - 3.2} 20.5 A 3.2 3.2 0 0 1 ${cx + 3.2} 20.5 L ${cx + 3.2} 21`;
const CARD = rect(2.5, 3, 5, 6, 1);
const A = [12, 15, 7];
const HEAD_R = arcHead(...A, -40, 2.6);
// mirrored arrowhead at the left end
const HEAD_L = HEAD_R.replace(/M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+)/, (_, a, b, c, d, e, g) => `M ${24 - a} ${b} L ${24 - c} ${d} L ${24 - e} ${g}`);
const show = { opacity: 1, scale: 1 };
const hide = { opacity: 0, scale: 0.4 };

export default registerMorpCon(defineMorpCon({
  name: 'reassign',
  title: 'Reassign',
  category: 'people',
  tier: 'paid',
  tags: ['reassign', 'transfer', 'hand over', 'owner change', 'escalate', 'delegate'],
  states: ['a', 'b'],
  duration: 700,
  parts: {
    headL: { d: head(5) },
    bodyL: { d: body(5) },
    headR: { d: head(19) },
    bodyR: { d: body(19) },
    path: { d: arcPath(...A, -140, -40) },
    tipR: { d: HEAD_R, origin: [17.4, 10.5], ...show, b: hide },
    tipL: { d: HEAD_L, origin: [6.6, 10.5], ...hide, b: show },
    card: { d: CARD, origin: [5, 6], b: { x: 14 } },
  },
  timing: {
    card: { span: 0.8, ease: 'inOut', hop: 2 },
    tipR: { delay: 0.3, span: 0.5, ease: 'outBack' },
    tipL: { delay: 0.3, span: 0.5, ease: 'outBack' },
  },
}));
