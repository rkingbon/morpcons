/** @mc-source  Visibility: public ↔ private — the globe's outline squares into a padlock body, its meridian lifts into the shackle and the equator shrinks to a keyhole. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

const globe = blob(ellipsePts(12, 12, 9, 9, 8));
const body = blob([[12, 11, 0], [19, 11, 0.35], [19, 16, 0], [19, 21, 0.35], [12, 21, 0], [5, 21, 0.35], [5, 16, 0], [5, 11, 0.35]]);
const meridian = blob([[12, 21, 0.4], [9, 17], [8, 12], [9, 7], [12, 3, 0.6], [15, 7], [16, 12], [15, 17], [12, 21, 0.4]], { closed: false });
const shackle = blob([[8, 11, 0], [8, 9.2], [8, 7.5], [9.2, 4.7], [12, 3.5], [14.8, 4.7], [16, 7.5], [16, 9.2], [16, 11, 0]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'visibility',
  title: 'Visibility',
  category: 'privacy',
  tier: 'free',
  tags: ['visibility', 'public', 'private', 'audience', 'sharing', 'who can see'],
  states: ['public', 'private'],
  duration: 600,
  parts: {
    rim: { d: globe, private: { d: body } },
    meridian: { d: meridian, private: { d: shackle } },
    equator: { d: line(3, 12, 21, 12), private: { d: line(12, 15, 12, 17) } },
  },
  timing: { rim: { span: 0.85 }, meridian: { delay: 0.15, span: 0.85, ease: 'outBack' }, equator: { span: 0.8 } },
}));
