/** @mc-source  Add to playlist → added — the plus spins away and a check lands beside the list. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const gone = { rotate: 90, scale: 0.3, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'playlist-add',
  title: 'Add to Playlist',
  category: 'audio-video',
  tier: 'paid',
  tags: ['playlist', 'add', 'queue', 'list', 'plus', 'added', 'music', 'library'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 520,
  parts: {
    l1: { d: line(3, 6, 16, 6) },
    l2: { d: line(3, 12, 11, 12) },
    l3: { d: line(3, 18, 11, 18) },
    plusV: { d: line(17.5, 11, 17.5, 20), origin: [17.5, 15.5], added: gone },
    plusH: { d: line(13, 15.5, 22, 15.5), origin: [17.5, 15.5], added: gone },
    check: { d: poly([13.5, 15.5], [16.5, 18.5], [21.5, 12]), draw: 0, origin: [17.5, 15.5], added: { draw: 1 } },
  },
  transitions: {
    'idle>added': {
      plusV: { span: 0.45, ease: 'in' },
      plusH: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.2 },
    },
    'added>idle': {
      check: { span: 0.35 },
      plusV: { delay: 0.25, span: 0.75, ease: 'outBack' },
      plusH: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
