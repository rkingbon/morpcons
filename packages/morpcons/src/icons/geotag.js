/** @mc-source  Geotag: idle ↔ tagged — a pin drops onto the photo corner with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const pin = 'M 17.5 16 C 16.25 14.85 14 12.65 14 10 A 3.5 3.5 0 0 1 21 10 C 21 12.65 18.75 14.85 17.5 16 Z';
const up = { y: -8, opacity: 0 };
const down = { y: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'geotag',
  title: 'Geotag',
  category: 'maps',
  tier: 'paid',
  tags: ['geotag', 'photo', 'location', 'tag', 'place'],
  states: ['idle', 'tagged'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: pin, fill: 1, maskWidth: 2.4, ...up, tagged: down },
    photo: { d: rect(3, 5, 15, 14, 2), mask: 'gap' },
    hills: { d: poly([3.5, 18], [8.5, 12.5], [12, 16], [14, 14], [17.5, 17.5]), mask: 'gap' },
    sun: { d: circle(8, 9, 1.4), mask: 'gap' },
    pin: { d: pin, origin: [17.5, 16], ...up, tagged: down },
    pinDot: { d: circle(17.5, 10, 1.2), origin: [17.5, 16], fill: 1, ...up, tagged: down },
  },
  transitions: {
    'idle>tagged': { gap: { ease: 'spring' }, pin: { ease: 'spring' }, pinDot: { ease: 'spring' } },
    'tagged>idle': { gap: { ease: 'in', span: 0.6 }, pin: { ease: 'in', span: 0.6 }, pinDot: { ease: 'in', span: 0.6 } },
  },
}));
