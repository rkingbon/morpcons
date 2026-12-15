/** @mc-source  Transcribe: idle → transcribing → done — the sound bars bounce, then flatten and slide right into neat text lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bars = [[5, 9, 15], [9.5, 4.5, 19.5], [14, 7, 17], [18.5, 10, 14]];
const text = [[3, 6, 21], [3, 10, 21], [3, 14, 17], [3, 18, 13]];

const parts = {};
const toText = {}, toBars = {};
bars.forEach(([x, y1, y2], i) => {
  const [x1, y, x2] = text[i];
  const k = `b${i}`;
  const bar = { d: line(x, y1, x, y2), origin: [x, (y1 + y2) / 2] };
  parts[k] = { ...bar, done: { d: line(x2, y, x1, y), origin: [12, y] } };
  toText[k] = { delay: i * 0.14, span: 0.58, ease: 'inOut' };
  toBars[k] = { delay: (3 - i) * 0.14, span: 0.58, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'transcribe',
  title: 'Transcribe',
  category: 'ai',
  tier: 'free',
  tags: ['transcribe', 'speech to text', 'dictation', 'caption', 'audio', 'notes'],
  states: ['idle', 'transcribing', 'done'],
  revert: { done: 2000 },
  duration: 620,
  parts,
  loops: {
    transcribing: (t) => Object.fromEntries(bars.map((_, i) => [`b${i}`, { scale: 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t / 150 + i * 1.7)) }])),
  },
  transitions: { 'transcribing>done': toText, 'done>idle': toBars },
}));
