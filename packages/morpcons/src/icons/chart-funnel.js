/** @mc-source  Funnel Chart: idle ↔ converting — a dot drops through the narrowing bands, each band pulsing as it passes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const bandY = [4.5, 10, 15.5];
const DOT_Y = 20.5;
const PERIOD = 1500;

const bump = (d) => Math.max(0, 1 - Math.abs(d) / 2.5); // 1 when the dot is on the band

export default registerMorpCon(defineMorpCon({
  name: 'chart-funnel',
  title: 'Funnel Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['funnel', 'conversion', 'pipeline', 'sales', 'stages'],
  states: ['idle', 'converting'],
  duration: 520,
  parts: {
    b0: { d: line(3.5, bandY[0], 20.5, bandY[0]), origin: [12, bandY[0]] },
    b1: { d: line(7, bandY[1], 17, bandY[1]), origin: [12, bandY[1]] },
    b2: { d: line(10.5, bandY[2], 13.5, bandY[2]), origin: [12, bandY[2]] },
    dot: { d: circle(12, DOT_Y, 1.2), fill: 1, opacity: 0, y: -4, converting: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>converting': {
      dot: { delay: 0.2, span: 0.8, ease: 'outBack' },
      b0: { span: 0.4, pop: 0.06 },
      b1: { delay: 0.15, span: 0.4, pop: 0.08 },
      b2: { delay: 0.3, span: 0.4, pop: 0.12 },
    },
    'converting>idle': { dot: { span: 0.5 } },
  },
  loops: {
    // after landing, the dot keeps dropping from the top band to the bottom
    converting: (t) => {
      const p = ((t + PERIOD * 0.8) % PERIOD) / PERIOD;
      // 0–0.8: fall from the top to the landing spot; 0.8–1: rest there and fade out
      const q = Math.min(1, p / 0.8);
      const y = 2 + (DOT_Y - 2) * q * q; // absolute dot y, accelerating like a drop
      const fade = Math.min(1, p / 0.1, (1 - p) / 0.12);
      return {
        dot: { y: y - DOT_Y, opacity: Math.max(0, fade) },
        b0: { scale: 1 + 0.05 * bump(y - bandY[0]) },
        b1: { scale: 1 + 0.08 * bump(y - bandY[1]) },
        b2: { scale: 1 + 0.14 * bump(y - bandY[2]) },
      };
    },
  },
}));
