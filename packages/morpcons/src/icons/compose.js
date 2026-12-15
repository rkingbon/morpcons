/** @mc-source  Compose: idle ↔ writing — the pen swings down over the envelope and draws a short line across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

const TIP = [13.5, 15.5];
const PEN = polygon(TIP, [14.2, 12.8], [20.4, 6.6], [22.4, 8.6], [16.2, 14.8]);
const swing = { origin: TIP, writing: { x: -3.5, y: -0.5, rotate: -12 } };

export default registerMorpCon(defineMorpCon({
  name: 'compose',
  title: 'Compose',
  category: 'inbox',
  tier: 'free',
  tags: ['compose', 'new email', 'write', 'draft', 'mail', 'new message'],
  states: ['idle', 'writing'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: PEN, fill: 1, maskWidth: 2.4, ...swing },
    body: { d: rect(2, 4, 16, 14, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    pen: { d: PEN, ...swing },
    ink: { d: line(5, 15, 10, 15), draw: 0, writing: { draw: 1 } },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' },
    pen: { span: 0.6, ease: 'outBack' },
    ink: { delay: 0.35, span: 0.65, ease: 'inOut' },
  },
}));
