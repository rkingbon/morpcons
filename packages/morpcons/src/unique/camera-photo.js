/** @mc-source  Camera → Photo — a flash, then the camera's body squares up into a picture and the lens becomes its sun. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly, polar } from '../shapes.js';

// Camera body with the viewfinder bump on top. 8 points, clockwise from the top-left corner.
const camera = [
  [2.8, 7.6, 0.3], [8.2, 7.6, 0], [9.6, 4.6, 0.2], [14.4, 4.6, 0.2], [15.8, 7.6, 0], [21.2, 7.6, 0.3], [21.2, 19.4, 0.3], [2.8, 19.4, 0.3],
];
// Photo: a square print; the bump flattens into its top edge.
const photo = [
  [3.6, 3.6, 0.3], [8.2, 3.6, 0], [10.4, 3.6, 0], [13.6, 3.6, 0], [15.8, 3.6, 0], [20.4, 3.6, 0.3], [20.4, 20.4, 0.3], [3.6, 20.4, 0.3],
];

const rays = Object.fromEntries([-60, -20, 20, 200, 240].map((a, i) => {
  const [x1, y1] = polar(12, 12, 10, a);
  const [x2, y2] = polar(12, 12, 11.6, a);
  return [`ray${i}`, { d: line(x1, y1, x2, y2), opacity: 0 }];
}));

export default registerMorpCon(defineMorpCon({
  name: 'camera-photo',
  title: 'Camera to Photo',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['camera', 'photo', 'picture', 'snapshot', 'image', 'gallery', 'capture', 'memory'],
  states: ['camera', 'photo'],
  duration: 680,
  parts: {
    body: { d: blob(camera), photo: { d: blob(photo) } },
    lens: { d: circle(12, 13.4, 3.6), photo: { d: circle(15.6, 8.6, 1.6) } },
    button: { d: circle(18, 10.4, 0.8), fill: 1, origin: [18, 10.4], photo: { scale: 0 } },
    hills: { d: poly([3.8, 17.8], [9, 11.8], [13.2, 16], [15.4, 13.8], [20.2, 18.4]), draw: 0, photo: { draw: 1 } },
    ...rays,
  },
  transitions: {
    'camera>photo': {
      ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.35, flash: 1 }])),
      button: { span: 0.25 },
      body: { delay: 0.2, span: 0.7, ease: 'spring' },
      lens: { delay: 0.25, span: 0.65, ease: 'inOut' },
      hills: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'photo>camera': {
      hills: { span: 0.3 },
      lens: { delay: 0.15, span: 0.65, ease: 'inOut' },
      body: { delay: 0.15, span: 0.7, ease: 'inOut' },
      button: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
  },
}));
