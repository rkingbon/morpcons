/** @mc-source  Repair: broken ↔ fixed — the crack between the tools zips shut as the wrench and screwdriver swing together into a crossed X. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, rect } from '../shapes.js';

// Both tools are drawn upright around the centre, then rotated into an X (fixed)
// or stood apart either side of the crack (broken).
const C = [12, 12];
const wrenchHead = arc(12, 6.2, 3, -55, 235); // open jaw at the top
const wrenchShaft = line(12, 9.2, 12, 20.5);
const driverShaft = line(12, 3.5, 12, 12.5);
const driverHandle = rect(10, 12.5, 4, 8, 1.5);
const W = { origin: C, x: -6, rotate: -8, fixed: { x: 0, rotate: -45 } };
const D = { origin: C, x: 6, rotate: 8, fixed: { x: 0, rotate: 45 } };

export default registerMorpCon(defineMorpCon({
  name: 'repair',
  title: 'Repair',
  category: 'workshop',
  tier: 'paid',
  tags: ['repair', 'fix', 'maintenance', 'service'],
  states: ['broken', 'fixed'],
  duration: 560,
  parts: {
    crack: { d: poly([12, 4], [10.5, 8.5], [13.5, 12], [10.5, 15.5], [12, 20]), fixed: { draw: 0, opacity: 0 } },
    wrenchHead: { d: wrenchHead, ...W },
    wrenchShaft: { d: wrenchShaft, ...W },
    driverShaft: { d: driverShaft, ...D },
    driverHandle: { d: driverHandle, ...D },
  },
  transitions: {
    'broken>fixed': {
      crack: { span: 0.45, ease: 'in' },
      wrenchHead: { delay: 0.2, span: 0.8, ease: 'outBack' },
      wrenchShaft: { delay: 0.2, span: 0.8, ease: 'outBack' },
      driverShaft: { delay: 0.2, span: 0.8, ease: 'outBack' },
      driverHandle: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'fixed>broken': {
      wrenchHead: { span: 0.6, ease: 'out' },
      wrenchShaft: { span: 0.6, ease: 'out' },
      driverShaft: { span: 0.6, ease: 'out' },
      driverHandle: { span: 0.6, ease: 'out' },
      crack: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));
