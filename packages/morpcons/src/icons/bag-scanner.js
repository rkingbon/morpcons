/** @mc-source  Bag Scanner: idle ↔ scanned — the bag slides through the arch on the belt while a scan beam sweeps over it, then the arch light comes on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const slide = { x: -1.5, scanned: { x: 1.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'bag-scanner',
  title: 'Bag Scanner',
  category: 'trips',
  tier: 'paid',
  tags: ['security', 'scanner', 'airport', 'bag', 'xray', 'screening'],
  states: ['idle', 'scanned'],
  duration: 650,
  revert: { scanned: 1800 },
  parts: {
    arch: { d: poly([5, 20], [5, 4.5], [19, 4.5], [19, 20]) },
    light: { d: circle(16.5, 7.5, 0.8), fill: 1, opacity: 0.3, scanned: { opacity: 1 } },
    belt: { d: line(2.5, 20, 21.5, 20) },
    bag: { d: rect(8.5, 13, 7, 5, 1), ...slide },
    handle: { d: poly([10.5, 13], [10.5, 11], [13.5, 11], [13.5, 13]), ...slide },
    // The beam sweeps left to right and is only visible while it moves.
    beam: { d: line(7.5, 10.5, 7.5, 18), opacity: 0, scanned: { d: line(16.5, 10.5, 16.5, 18) } },
  },
  transitions: {
    'idle>scanned': {
      bag: { span: 0.85 }, handle: { span: 0.85 },
      beam: { delay: 0.1, span: 0.7, flash: 1, ease: 'linear' },
      light: { delay: 0.75, span: 0.25, pop: 0.5 },
    },
    'scanned>idle': { light: { span: 0.4 }, bag: { delay: 0.2, span: 0.8 }, handle: { delay: 0.2, span: 0.8 } },
  },
}));
