/** @mc-source  Accessibility: off ↔ on — the universal-access figure spreads its arms wide as the open ring draws closed around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'accessibility',
  title: 'Accessibility',
  category: 'inclusive',
  tier: 'free',
  tags: ['accessibility', 'a11y', 'universal access', 'disability', 'inclusive', 'settings'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    ring: { d: arc(12, 12, 9, -50, 230), on: { d: arc(12, 12, 9, -90, 270) } },
    head: { d: circle(12, 7, 1.4), origin: [12, 7], fill: 1, on: { d: circle(12, 6.8, 1.5) } },
    arms: { d: poly([8.5, 13], [12, 10.5], [15.5, 13]), on: { d: poly([7, 9.6], [12, 10.4], [17, 9.6]) } },
    body: { d: poly([12, 10.5], [12, 14]) },
    legs: { d: poly([10, 17.5], [12, 14], [14, 17.5]), on: { d: poly([9.5, 17.6], [12, 14], [14.5, 17.6]) } },
  },
  transitions: {
    'off>on': { arms: { span: 0.7, ease: 'outBack' }, legs: { span: 0.7, ease: 'outBack' }, ring: { delay: 0.25, span: 0.75, ease: 'out' }, head: { pop: 0.12 } },
    'on>off': { ring: { span: 0.6 }, arms: { delay: 0.2, span: 0.8 }, legs: { delay: 0.2, span: 0.8 } },
  },
}));
