/** @mc-source  Person: standing ↔ walking — the full-body figure swings its arms and legs into a stride. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'person',
  title: 'Person',
  category: 'people',
  tier: 'paid',
  tags: ['person', 'human', 'figure', 'pedestrian', 'body', 'walk'],
  states: ['standing', 'walking'],
  duration: 600,
  parts: {
    head: { d: circle(12, 4.5, 2.2), walking: { d: circle(12.6, 4.5, 2.2) } },
    torso: { d: line(12, 8.5, 12, 14), walking: { d: line(12.4, 8.5, 11.8, 14) } },
    arms: { d: poly([8.5, 14], [12, 9.5], [15.5, 14]), walking: { d: poly([8, 12], [12.3, 9.5], [15.5, 13.5]) } },
    legs: { d: poly([9.5, 21], [12, 14], [14.5, 21]), walking: { d: poly([7.5, 20.5], [11.8, 14], [16, 21]) } },
  },
  timing: {
    torso: { span: 0.6 },
    head: { span: 0.6 },
    arms: { ease: 'outBack' },
    legs: { ease: 'outBack' },
  },
}));
