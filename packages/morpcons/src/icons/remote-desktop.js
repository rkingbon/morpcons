/** @mc-source  Remote Desktop: idle ↔ connected — a remote cursor glides in from the corner and lands on the screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const cursor = polygon([8.5, 6.5], [15.5, 9.3], [12.3, 10.6], [11, 13.8]);

export default registerMorpCon(defineMorpCon({
  name: 'remote-desktop',
  title: 'Remote Desktop',
  category: 'networks',
  tier: 'paid',
  tags: ['remote desktop', 'remote access', 'support', 'screen', 'control', 'rdp'],
  states: ['idle', 'connected'],
  duration: 560,
  parts: {
    screen: { d: rect(2, 3, 20, 14, 2) },
    neck: { d: line(12, 17, 12, 20.5) },
    foot: { d: line(8, 20.5, 16, 20.5) },
    cursor: { d: cursor, origin: [8.5, 6.5], x: -6, y: -5, opacity: 0, scale: 0.6, connected: { x: 0, y: 0, opacity: 1, scale: 1, fill: 1 } },
  },
  transitions: {
    'idle>connected': { cursor: { span: 0.85, ease: 'out', pop: 0.15 } },
    'connected>idle': { cursor: { span: 0.6, ease: 'in' } },
  },
}));
