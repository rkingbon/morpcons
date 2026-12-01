/** @mc-source  Yoga: seated ↔ pose — the cross-legged figure rises into tree pose with its hands joined overhead. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'yoga',
  title: 'Yoga',
  category: 'fitness',
  tier: 'free',
  tags: ['yoga', 'meditation', 'pose', 'stretch', 'mindful'],
  states: ['seated', 'pose'],
  duration: 640,
  parts: {
    head: { d: circle(12, 7, 2), pose: { d: circle(12, 7.5, 1.8) } },
    torso: { d: line(12, 10.5, 12, 15.5), pose: { d: line(12, 11, 12, 15) } },
    armL: { d: poly([12, 11.5], [8, 13.5], [5, 17]), pose: { d: poly([11, 11], [7.5, 7], [12, 2.5]) } },
    armR: { d: poly([12, 11.5], [16, 13.5], [19, 17]), pose: { d: poly([13, 11], [16.5, 7], [12, 2.5]) } },
    legL: { d: poly([12, 15.5], [4, 18.5], [12, 20]), pose: { d: poly([12, 15], [12, 18.25], [12, 21.5]) } },
    legR: { d: poly([12, 15.5], [20, 18.5], [12, 20]), pose: { d: poly([12, 15], [16.5, 16.5], [12.5, 18.5]) } },
  },
  transitions: {
    'seated>pose': {
      head: { span: 0.75, ease: 'out' },
      torso: { span: 0.75, ease: 'out' },
      legL: { span: 0.7, ease: 'out' },
      legR: { delay: 0.1, span: 0.7, ease: 'out' },
      armL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      armR: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'pose>seated': {
      armL: { span: 0.6 },
      armR: { span: 0.6 },
      head: { delay: 0.25, span: 0.75 },
      torso: { delay: 0.25, span: 0.75 },
      legL: { delay: 0.25, span: 0.75 },
      legR: { delay: 0.2, span: 0.8 },
    },
  },
}));
