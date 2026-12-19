/** @mc-source  Story: unseen ↔ seen — the segmented ring around the avatar spins, closes its gaps and dims to a quiet solid ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const C = [12, 12];
// Four ring segments; the gaps close up once the story has been seen.
const ring = (gap) => [0, 90, 180, 270].map((a) => arc(12, 12, 9.8, a - 45 + gap / 2, a + 45 - gap / 2)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'story',
  title: 'Story',
  category: 'community',
  tier: 'free',
  tags: ['story', 'stories', 'status', 'avatar ring', 'instagram', 'ephemeral'],
  states: ['unseen', 'seen'],
  duration: 800,
  parts: {
    ring: { d: ring(26), origin: C, seen: { d: ring(0), rotate: 180, opacity: 0.4 } },
    head: { d: circle(12, 9.8, 2.8) },
    body: { d: 'M 7.2 17.6 A 5 5 0 0 1 16.8 17.6' },
  },
  timing: { ring: { span: 1, ease: 'inOut' } },
}));
