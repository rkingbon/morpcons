/** @mc-source  Coordinates: idle → copied — the crosshair snaps up and two coordinate lines draw in beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// crosshair centred (cx, cy): ring radius r, ticks from r·0.45 to r·1.55
const hair = (cx, cy, r) => {
  const a = r * 0.45, b = r * 1.55;
  return [line(cx, cy - b, cx, cy - a), line(cx + a, cy, cx + b, cy), line(cx, cy + a, cx, cy + b), line(cx - b, cy, cx - a, cy)].join(' ');
};

export default registerMorpCon(defineMorpCon({
  name: 'coordinates',
  title: 'Coordinates',
  category: 'maps',
  tier: 'paid',
  tags: ['coordinates', 'latitude', 'longitude', 'position', 'gps'],
  states: ['idle', 'copied'],
  duration: 520,
  revert: { copied: 1600 },
  parts: {
    ring: { d: circle(12, 12, 6.2), copied: { d: circle(12, 8.5, 4) } },
    ticks: { d: hair(12, 12, 6.2), copied: { d: hair(12, 8.5, 4) } },
    lat: { d: line(5, 18, 19, 18), draw: 0, copied: { draw: 1 } },
    lng: { d: line(7.5, 21, 16.5, 21), draw: 0, copied: { draw: 1 } },
  },
  transitions: {
    'idle>copied': { ring: { span: 0.55, ease: 'outBack' }, ticks: { span: 0.55, ease: 'outBack' }, lat: { delay: 0.4, span: 0.4, ease: 'out' }, lng: { delay: 0.55, span: 0.45, ease: 'out' } },
    'copied>idle': { lng: { span: 0.3 }, lat: { span: 0.35 }, ring: { delay: 0.25, span: 0.75, ease: 'outBack' }, ticks: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));
