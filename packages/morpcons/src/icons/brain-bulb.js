/** @mc-source  Thinking → Idea: the lumpy brain smooths into a lightbulb, its fold becomes the filament and rays switch on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Brain seen from the front: 16 points around (12, 11.6), alternating lobes and creases,
// with creases at the top and bottom where the two halves meet.
const brain = Array.from({ length: 16 }, (_, i) => {
  const a = ((i * 22.5 - 90) * Math.PI) / 180;
  const r = i % 2 ? 1 : i % 8 === 0 ? 0.7 : 0.84;
  return [12 + 8.8 * r * Math.cos(a), 11.6 + 7.8 * r * Math.sin(a), i % 2 ? 1 : 0.4];
});
// Lightbulb: round glass narrowing to a neck, resampled to 16 points and lined up with the brain.
const bulb = align(resample([
  [12, 2.8], [15.4, 3.9], [17.5, 6.8], [17.3, 10.2], [15.8, 12.7], [14.6, 14.5, 0], [14.5, 16.2, 0],
  [12, 16.2, 0], [9.5, 16.2, 0], [9.4, 14.5, 0], [8.2, 12.7], [6.7, 10.2], [6.5, 6.8], [8.6, 3.9],
], 16), brain);

const curve = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'brain-bulb',
  title: 'Brain to Bulb',
  category: 'work',
  tier: 'paid',
  tags: ['brain', 'thinking', 'mind', 'idea', 'lightbulb', 'insight', 'creative', 'brainstorm', 'eureka'],
  states: ['thinking', 'idea'],
  duration: 680,
  parts: {
    body: { d: blob(brain), idea: { d: blob(bulb) } },
    // The central fold of the brain turns into the filament.
    fold: { d: curve([[12, 7.2], [11.2, 9.8], [12.8, 12.6], [12, 15]]), idea: { draw: 0 } },
    lobeL: { d: curve([[6.4, 10.2], [8.4, 10.4], [8.8, 12.6]]), idea: { draw: 0 } },
    lobeR: { d: curve([[17.6, 10.2], [15.6, 10.4], [15.2, 12.6]]), idea: { draw: 0 } },
    filament: { d: curve([[10.2, 9.4], [10.6, 12], [12, 12.8], [13.4, 12], [13.8, 9.4]]), draw: 0, idea: { draw: 1 } },
    base1: { d: line(9.8, 18.8, 14.2, 18.8), draw: 0, idea: { draw: 1 } },
    base2: { d: line(10.8, 21.2, 13.2, 21.2), draw: 0, idea: { draw: 1 } },
    rayL: { d: line(2.8, 9, 4.4, 9), origin: [3.6, 9], scale: 0, idea: { scale: 1 } },
    rayR: { d: line(19.6, 9, 21.2, 9), origin: [20.4, 9], scale: 0, idea: { scale: 1 } },
    rayTL: { d: line(3.8, 3.4, 4.9, 4.5), origin: [4.3, 4], scale: 0, idea: { scale: 1 } },
    rayTR: { d: line(20.2, 3.4, 19.1, 4.5), origin: [19.7, 4], scale: 0, idea: { scale: 1 } },
  },
  transitions: {
    'thinking>idea': {
      lobeL: { span: 0.3 },
      lobeR: { span: 0.3 },
      fold: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'spring' },
      filament: { delay: 0.55, span: 0.35, ease: 'out' },
      base1: { delay: 0.45, span: 0.3, ease: 'out' },
      base2: { delay: 0.55, span: 0.3, ease: 'out' },
      rayL: { delay: 0.7, span: 0.3, ease: 'outBack' },
      rayR: { delay: 0.7, span: 0.3, ease: 'outBack' },
      rayTL: { delay: 0.75, span: 0.25, ease: 'outBack' },
      rayTR: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
    'idea>thinking': {
      rayL: { span: 0.25 },
      rayR: { span: 0.25 },
      rayTL: { span: 0.25 },
      rayTR: { span: 0.25 },
      base2: { span: 0.3 },
      base1: { delay: 0.05, span: 0.3 },
      filament: { span: 0.3 },
      body: { delay: 0.15, span: 0.6, ease: 'inOut' },
      fold: { delay: 0.65, span: 0.35 },
      lobeL: { delay: 0.65, span: 0.35 },
      lobeR: { delay: 0.65, span: 0.35 },
    },
  },
  loops: {
    thinking: (t) => ({ body: { rotate: Math.sin(t / 500) * 2 }, fold: { rotate: Math.sin(t / 500) * 2 }, lobeL: { rotate: Math.sin(t / 500) * 2 }, lobeR: { rotate: Math.sin(t / 500) * 2 } }),
    idea: (t) => {
      const s = 1 + Math.max(0, Math.sin(t / 350)) * 0.15;
      return { rayL: { scale: s }, rayR: { scale: s }, rayTL: { scale: s }, rayTR: { scale: s } };
    },
  },
}));
