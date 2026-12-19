/** @mc-source  Mic Guard: open ↔ blocked — a small shield slides in front of the microphone, cutting into it, and the capsule dims. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const r = (n) => Math.round(n * 1000) / 1000;
const shieldD = (cx, t, hw, h) => `M ${r(cx)} ${r(t)} L ${r(cx + hw)} ${r(t + 0.16 * h)} L ${r(cx + hw)} ${r(t + 0.5 * h)} C ${r(cx + hw)} ${r(t + 0.76 * h)} ${r(cx + 0.5 * hw)} ${r(t + 0.92 * h)} ${r(cx)} ${r(t + h)} C ${r(cx - 0.5 * hw)} ${r(t + 0.92 * h)} ${r(cx - hw)} ${r(t + 0.76 * h)} ${r(cx - hw)} ${r(t + 0.5 * h)} L ${r(cx - hw)} ${r(t + 0.16 * h)} Z`;
const SH = shieldD(16.5, 10.5, 4.5, 11);
const slide = { x: 7, opacity: 0, blocked: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mic-guard',
  title: 'Mic Guard',
  category: 'privacy',
  tier: 'paid',
  tags: ['mic permission', 'microphone privacy', 'mic access', 'block mic', 'recording', 'guard'],
  states: ['open', 'blocked'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: SH, fill: 1, maskWidth: 2.6, ...slide },
    capsule: { d: rect(6, 2.5, 6, 10.5, 3), mask: 'm', blocked: { opacity: 0.35 } },
    stand: { d: 'M 3.5 10.5 A 5.5 5.5 0 0 0 14.5 10.5', mask: 'm' },
    stem: { d: line(9, 16, 9, 20.5), mask: 'm' },
    shield: { d: SH, ...slide },
    check: { d: 'M 14.6 15.8 L 16 17.2 L 18.4 14.8', ...slide },
  },
  timing: { m: { span: 0.6, ease: 'out' }, shield: { span: 0.6, ease: 'out' }, check: { delay: 0.3, span: 0.6, ease: 'out' }, capsule: { delay: 0.3, span: 0.7 } },
}));
