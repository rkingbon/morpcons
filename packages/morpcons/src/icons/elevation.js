/** @mc-source  Elevation: flat ↔ climb — the profile line rises into a hill and a peak marker pops on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly } from '../shapes.js';

const profile = (ys) => blob([7, 10.5, 14, 17.5, 21].map((x, i) => [x, ys[i], i === 0 || i === 4 ? 0 : 0.5]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'elevation',
  title: 'Elevation',
  category: 'maps',
  tier: 'paid',
  tags: ['elevation', 'altitude', 'profile', 'hill', 'climb'],
  states: ['flat', 'climb'],
  duration: 600,
  parts: {
    axis: { d: poly([3, 3], [3, 21], [21, 21]) },
    profile: { d: profile([16, 16, 16, 16, 16]), climb: { d: profile([17, 12, 14, 7.5, 13]) } },
    peak: { d: circle(17.5, 3.8, 1.4), origin: [17.5, 3.8], fill: 1, opacity: 0, scale: 0, y: 6, climb: { opacity: 1, scale: 1, y: 0 } },
  },
  transitions: {
    'flat>climb': { profile: { span: 0.75, ease: 'outBack' }, peak: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'climb>flat': { peak: { span: 0.35 }, profile: { delay: 0.15, span: 0.85 } },
  },
}));
