/** @mc-source  Kudos: idle ↔ sent — the star card lifts and tilts as it slides out, and a spark bursts above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect, sparkle } from '../shapes.js';

const star = polygon(...Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? 1.3 : 3;
  return [8 + k * Math.cos(a), 13.8 + k * Math.sin(a)];
}));
const O = [12, 14];
const lift = { origin: O, sent: { y: -2.5, rotate: -7 } };

export default registerMorpCon(defineMorpCon({
  name: 'kudos',
  title: 'Kudos',
  category: 'community',
  tier: 'paid',
  tags: ['kudos', 'shoutout', 'recognition', 'appreciation', 'praise', 'team'],
  states: ['idle', 'sent'],
  duration: 680,
  parts: {
    card: { d: rect(3, 8, 18, 12, 2.5), ...lift },
    star: { d: star, fill: 1, ...lift },
    lines: { d: line(13, 12, 17.5, 12) + ' ' + line(13, 16, 16, 16), ...lift },
    spark: { d: sparkle(7, 3.6, 2.4, 0.7), origin: [7, 3.6], opacity: 0, scale: 0.2, sent: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>sent': {
      card: { span: 0.6, ease: 'outBack' }, star: { span: 0.6, ease: 'outBack', pop: 0.25 }, lines: { span: 0.6, ease: 'outBack' },
      spark: { delay: 0.45, span: 0.55, ease: 'outBack', flash: 0.4 },
    },
    'sent>idle': { spark: { span: 0.35 }, card: { delay: 0.15, span: 0.85 }, star: { delay: 0.15, span: 0.85 }, lines: { delay: 0.15, span: 0.85 } },
  },
}));
