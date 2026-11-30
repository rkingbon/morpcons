/** @mc-source  Sunny → Cloudy — the sun shrinks and slides up behind a cloud that drifts in, its rays peeking out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

// Cloud: small bump left, big bump middle, medium bump right, flat base. Clockwise from the bottom-left.
const cloud = [
  [7, 20, 0.4], [3.6, 17.4], [4.6, 14], [7.6, 13, 0.25], [9.2, 10.2], [12.4, 9], [15.4, 10.4],
  [16.4, 13, 0.25], [19.3, 14.2], [20.4, 17.4], [17.6, 20, 0.4],
];
const cloudD = blob(cloud);

// Sun: centered and big when sunny; smaller, up and to the right when cloudy (lower rays hide behind the cloud).
const SUN = [12, 12, 4.4];
const HIDE = [15.2, 8.4, 3.2];
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  const [x1, y1] = polar(SUN[0], SUN[1], 7, a);
  const [x2, y2] = polar(SUN[0], SUN[1], 9.4, a);
  const [u1, v1] = polar(HIDE[0], HIDE[1], 5, a);
  const [u2, v2] = polar(HIDE[0], HIDE[1], 6.3, a);
  // only the top, top-right and right rays stay visible above the cloud
  const shows = i <= 2;
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), mask: 'shade', cloudy: { d: line(u1, v1, u2, v2), draw: shows ? 1 : 0 } };
}

export default registerMorpCon(defineMorpCon({
  name: 'sun-cloud',
  title: 'Sun to Cloud',
  category: 'weather',
  tier: 'paid',
  tags: ['sun', 'cloud', 'weather', 'cloudy', 'overcast', 'forecast', 'partly cloudy', 'sky'],
  states: ['sunny', 'cloudy'],
  duration: 680,
  parts: {
    shade: { role: 'mask', d: cloudD, fill: 1, maskWidth: 2.2, x: -12, opacity: 0, cloudy: { x: 0, opacity: 1 } },
    sun: { d: circle(...SUN), mask: 'shade', cloudy: { d: circle(...HIDE) } },
    ...rays,
    cloud: { d: cloudD, x: -12, opacity: 0, cloudy: { x: 0, opacity: 1 } },
  },
  transitions: {
    'sunny>cloudy': {
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.02, span: 0.6 }])),
      sun: { delay: 0.05, span: 0.7, ease: 'inOut' },
      cloud: { delay: 0.25, span: 0.75, ease: 'out' },
      shade: { delay: 0.25, span: 0.75, ease: 'out' },
    },
    'cloudy>sunny': {
      cloud: { span: 0.6, ease: 'in' },
      shade: { span: 0.6, ease: 'in' },
      sun: { delay: 0.25, span: 0.75, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.3 + i * 0.03, span: 0.45, ease: 'out' }])),
    },
  },
}));
