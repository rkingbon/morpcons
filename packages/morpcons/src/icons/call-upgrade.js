/** @mc-source  Switch to Video: voice ↔ video — the handset outline reshapes into a camera body and the lens triangle pops out beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, polygon } from '../shapes.js';

// the phone handset traced as 16 points: [x, y, smoothness]
const phone = [
  [4.1, 2, 0.5], [7.1, 2, 0.5], [9.1, 3.7, 1], [9.8, 6.5, 1], [9.4, 8.6, 0.6], [8.1, 9.9, 0.3], [14.1, 15.9, 0.3], [15.4, 14.6, 0.6],
  [17.5, 14.2, 1], [20.3, 14.9, 1], [22, 16.9, 0.5], [22, 19.9, 0.5], [19.8, 21.9, 0.6], [11.2, 18.85, 1], [5.2, 12.85, 1], [2.1, 4.2, 0.6],
];
// the camera body on the same 16 slots; straight-edge points keep the slot's smoothness (collinear, so they stay straight)
const cam = [
  [2.5, 6], [5.5, 6], [8.5, 6], [11.5, 6], [15, 6], [15, 9], [15, 12], [15, 15],
  [15, 18], [12, 18], [9, 18], [6, 18], [2.5, 18], [2.5, 15], [2.5, 12], [2.5, 9],
];
const body = align(cam, phone.map(([x, y]) => [x, y])).map(([x, y], i) => [x, y, phone[i][2]]);

export default registerMorpCon(defineMorpCon({
  name: 'call-upgrade',
  title: 'Switch to Video',
  category: 'messaging',
  tier: 'paid',
  tags: ['switch to video', 'video call', 'upgrade call', 'camera', 'facetime', 'call'],
  states: ['voice', 'video'],
  duration: 620,
  parts: {
    body: { d: blob(phone), origin: [9, 12], video: { d: blob(body) } },
    lens: { d: polygon([16, 10.5], [21.5, 7], [21.5, 17], [16, 13.5]), origin: [16, 12], scale: 0, opacity: 0, video: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'voice>video': { body: { span: 0.75, ease: 'inOut' }, lens: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'video>voice': { lens: { span: 0.4 }, body: { delay: 0.25, span: 0.75, ease: 'inOut' } },
  },
}));
