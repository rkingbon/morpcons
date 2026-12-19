/** @mc-source  Rain Barrel: empty ↔ full — drops fall from the gutter spout into the barrel and the water line rises. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const level = (y) => `M 7.4 ${y} Q 9.7 ${y - 1} 12 ${y} Q 14.3 ${y + 1} 16.6 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'rain-barrel',
  title: 'Rain Barrel',
  category: 'ecology',
  tier: 'paid',
  tags: ['rain', 'barrel', 'harvest', 'water', 'collect'],
  states: ['empty', 'full'],
  duration: 700,
  parts: {
    gutter: { d: poly([3, 3], [12, 3], [12, 5.5]) },
    barrel: { d: 'M 6 10.5 Q 4.6 15.75 6 21 L 18 21 Q 19.4 15.75 18 10.5' },
    rim: { d: line(4.5, 10.5, 19.5, 10.5) },
    water: { d: level(18.5), full: { d: level(13.8) } },
    drop: { d: line(12, 7.5, 12, 8.5), opacity: 0, y: -2, full: { opacity: 1, y: 0 } },
  },
  timing: { drop: { span: 0.4, ease: 'in' }, water: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  transitions: { 'full>empty': { drop: { delay: 0, span: 0.3 }, water: { delay: 0.1, span: 0.8, ease: 'inOut' } } },
  loops: { full: (t) => { const p = (t / 700) % 1; return { drop: { y: p * 1.5, opacity: 1 - p * 0.7 } }; } },
}));
