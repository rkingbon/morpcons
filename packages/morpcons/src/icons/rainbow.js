/** @mc-source  Rainbow: hidden ↔ visible — the cloud drifts to the right and three bands draw out of it from the left, one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
// bands rise from the left foot (180°) over the top to the right foot (360°)
const band = (r) => arc(11, 18.5, r, 180, 360);
const HID = cloud(4, 3.6, 0.85), VIS = cloud(10.4, 9.4, 0.55);

export default registerMorpCon(defineMorpCon({
  name: 'rainbow',
  title: 'Rainbow',
  category: 'sky',
  tier: 'paid',
  tags: ['rainbow', 'arc', 'colors', 'pride', 'weather'],
  states: ['hidden', 'visible'],
  duration: 650,
  parts: {
    cut: { role: 'mask', d: HID, fill: 1, maskWidth: 2.2, visible: { d: VIS } },
    outer: { d: band(9), mask: 'cut', draw: 0, visible: { draw: 1 } },
    mid: { d: band(6), mask: 'cut', draw: 0, visible: { draw: 1 } },
    inner: { d: band(3), mask: 'cut', draw: 0, visible: { draw: 1 } },
    cloud: { d: HID, visible: { d: VIS } },
  },
  transitions: {
    'hidden>visible': {
      cut: { span: 0.45 }, cloud: { span: 0.45 },
      outer: { delay: 0.25, span: 0.55, ease: 'out' }, mid: { delay: 0.35, span: 0.55, ease: 'out' }, inner: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'visible>hidden': {
      inner: { span: 0.4 }, mid: { delay: 0.08, span: 0.4 }, outer: { delay: 0.16, span: 0.4 },
      cut: { delay: 0.45, span: 0.55, ease: 'outBack' }, cloud: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
