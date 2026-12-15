/** @mc-source  Radar: idle ↔ scanning — the sweep line turns with a fading trail and a blip lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const tip = polar(12, 12, 8, -45);
const trail = polar(12, 12, 8, -80);

export default registerMorpCon(defineMorpCon({
  name: 'radar',
  title: 'Radar',
  category: 'networks',
  tier: 'paid',
  tags: ['radar', 'scan', 'detect', 'nearby', 'sweep', 'search'],
  states: ['idle', 'scanning'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 9.5) },
    inner: { d: circle(12, 12, 4.5), opacity: 0.45 },
    trail: { d: line(12, 12, trail[0], trail[1]), opacity: 0, scanning: { opacity: 0.35 } },
    sweep: { d: line(12, 12, tip[0], tip[1]) },
    hubDot: { d: circle(12, 12, 0.8), fill: 1 },
    blip: { d: circle(16.5, 15.5, 1), fill: 1, origin: [16.5, 15.5], opacity: 0, scale: 0.3, scanning: { opacity: 1, scale: 1 } },
  },
  loops: {
    scanning: (t) => {
      const r = (t * 0.3) % 360;
      // blip glows as the sweep passes it (at about 140° from the start angle)
      const near = Math.max(0, Math.cos(((r - 125) * Math.PI) / 180));
      return { sweep: { rotate: r }, trail: { rotate: r }, blip: { opacity: 0.35 + 0.65 * Math.pow(near, 3) } };
    },
  },
  transitions: {
    'idle>scanning': { trail: { span: 0.5 }, blip: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.4 } },
    'scanning>idle': { blip: { span: 0.4 }, trail: { span: 0.5 } },
  },
}));
