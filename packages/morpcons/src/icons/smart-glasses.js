/** @mc-source  Smart Glasses: off ↔ on — a small display panel fades up inside the right lens and the projector on the temple lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'smart-glasses',
  title: 'Smart Glasses',
  category: 'hardware',
  tier: 'paid',
  tags: ['smart glasses', 'ar', 'augmented reality', 'wearable', 'glasses', 'display'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    lensL: { d: rect(2.5, 9, 7.5, 7, 2.5) },
    lensR: { d: rect(14, 9, 7.5, 7, 2.5) },
    bridge: { d: 'M 10 11 C 11 10 13 10 14 11' },
    bar: { d: 'M 2.5 10 L 2.5 7.5 L 5 7.5', opacity: 0 },
    pod: { d: rect(17.5, 6, 4, 1, 0.5), fill: 1, origin: [19.5, 6.5], scale: 0.4, opacity: 0, on: { scale: 1, opacity: 1 } },
    display: { d: rect(17, 12, 1.5, 1, 0.5), fill: 1, origin: [17.75, 12.5], opacity: 0, on: { d: rect(16.5, 11.5, 2.5, 2, 0.5), opacity: 1 } },
  },
  transitions: {
    'off>on': { pod: { span: 0.4, ease: 'outBack' }, display: { delay: 0.3, span: 0.7, ease: 'out' }, lensR: { delay: 0.3, span: 0.4, pop: 0.03 } },
    'on>off': { display: { span: 0.5 }, pod: { delay: 0.3, span: 0.5 } },
  },
}));
