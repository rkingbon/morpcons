/** @mc-source  Bezier: straight ↔ curved — the middle anchor rises, its handle slides out both ways and pulls the line into an arch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const anchor = (y) => rect(10.25, y - 1.75, 3.5, 3.5, 0.5);
const TOP = 7.5;
// two cubic segments meeting at the anchor; the handle runs along the tangent at the top
const straight = 'M 3.5 13 C 3.5 13 7 13 12 13 C 17 13 20.5 13 20.5 13';
const curved = 'M 3.5 20 C 3.5 12.5 7 7.5 12 7.5 C 17 7.5 20.5 12.5 20.5 20';

export default registerMorpCon(defineMorpCon({
  name: 'bezier',
  title: 'Bezier',
  category: 'creative',
  tier: 'free',
  tags: ['bezier', 'curve', 'vector', 'handles'],
  states: ['straight', 'curved'],
  duration: 600,
  parts: {
    hole: { role: 'mask', d: anchor(13), fill: 1, curved: { d: anchor(TOP) } },
    curve: { d: straight, mask: 'hole', curved: { d: curved } },
    handle: { d: line(12, 13, 12, 13), mask: 'hole', opacity: 0, curved: { d: line(3.5, TOP, 20.5, TOP), opacity: 1 } },
    dl: { d: circle(12, 13, 1.3), fill: 1, opacity: 0, curved: { d: circle(3.5, TOP, 1.3), opacity: 1 } },
    dr: { d: circle(12, 13, 1.3), fill: 1, opacity: 0, curved: { d: circle(20.5, TOP, 1.3), opacity: 1 } },
    anchor: { d: anchor(13), curved: { d: anchor(TOP) } },
  },
  transitions: {
    'straight>curved': {
      anchor: { span: 0.8, ease: 'outBack' },
      hole: { span: 0.8, ease: 'outBack' },
      curve: { span: 0.8, ease: 'outBack' },
      handle: { delay: 0.25, span: 0.75, ease: 'out' },
      dl: { delay: 0.25, span: 0.75, ease: 'out' },
      dr: { delay: 0.25, span: 0.75, ease: 'out' },
    },
    'curved>straight': {
      handle: { span: 0.55, ease: 'in' },
      dl: { span: 0.55, ease: 'in' },
      dr: { span: 0.55, ease: 'in' },
      anchor: { delay: 0.2, span: 0.8, ease: 'outBack' },
      hole: { delay: 0.2, span: 0.8, ease: 'outBack' },
      curve: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
