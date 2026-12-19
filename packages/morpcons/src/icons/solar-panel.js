/** @mc-source  Solar Panel: idle ↔ charging — a sun rises behind the tilted grid panel and a small bolt pulses beside its stand. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const BOLT = poly([19.5, 15.5], [17.5, 18.5], [20, 18.5], [18, 21.5]);

export default registerMorpCon(defineMorpCon({
  name: 'solar-panel',
  title: 'Solar Panel',
  category: 'ecology',
  tier: 'free',
  tags: ['solar', 'panel', 'renewable', 'energy', 'sun'],
  states: ['idle', 'charging'],
  duration: 650,
  parts: {
    sun: { d: circle(5, 5, 2.2), origin: [5, 5], opacity: 0, y: 4, scale: 0.5, charging: { opacity: 1, y: 0, scale: 1 } },
    panel: { d: polygon([8.5, 8], [19.5, 8], [21, 15], [4, 15]) },
    grid: { d: 'M 6.2 11.5 L 20.2 11.5 M 14 8 L 12.5 15' },
    stand: { d: 'M 12.5 15 L 12.5 21 M 9.5 21 L 15.5 21' },
    bolt: { d: BOLT, origin: [18.8, 18.5], opacity: 0, scale: 0.4, charging: { opacity: 1, scale: 1 } },
  },
  timing: { sun: { span: 0.75, ease: 'out' }, bolt: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  transitions: { 'charging>idle': { bolt: { delay: 0, span: 0.5 }, sun: { delay: 0.2, span: 0.8, ease: 'inOut' } } },
  loops: { charging: (t) => ({ bolt: { scale: 1 + 0.12 * Math.max(0, Math.sin(t / 220)) } }) },
}));
