/** @mc-source  Device Sync: idle → syncing — the arrows between phone and laptop stretch into a full loop and chase each other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line, rect } from '../shapes.js';

const T = [12, 10];
const B = [12, 14];
const R = 7.5;
const HEAD = 2.4;

export default registerMorpCon(defineMorpCon({
  name: 'device-sync',
  title: 'Device Sync',
  category: 'networks',
  tier: 'paid',
  tags: ['sync', 'devices', 'handoff', 'continuity', 'phone', 'laptop'],
  states: ['idle', 'syncing'],
  duration: 520,
  parts: {
    phone: { d: rect(3, 7.5, 6, 9, 1.5) },
    screen: { d: rect(13, 8, 8, 6, 1) },
    base: { d: line(12, 16.5, 22, 16.5) },
    topArc: { d: arc(T[0], T[1], R, 238, 302), origin: T, syncing: { d: arc(T[0], T[1], R, 220, 320) } },
    topHead: { d: arcHead(T[0], T[1], R, 302, HEAD), origin: T, syncing: { d: arcHead(T[0], T[1], R, 320, HEAD) } },
    botArc: { d: arc(B[0], B[1], R, 58, 122), origin: B, syncing: { d: arc(B[0], B[1], R, 40, 140) } },
    botHead: { d: arcHead(B[0], B[1], R, 122, HEAD), origin: B, syncing: { d: arcHead(B[0], B[1], R, 140, HEAD) } },
  },
  loops: {
    // the two arrows take turns: top carries phone → laptop, bottom carries it back
    syncing: (t) => {
      const p = (2 * Math.PI * t) / 1400;
      const top = 0.45 + 0.55 * Math.pow(Math.max(0, Math.cos(p)), 2);
      const bot = 0.45 + 0.55 * Math.pow(Math.max(0, -Math.cos(p)), 2);
      return { topArc: { opacity: top }, topHead: { opacity: top }, botArc: { opacity: bot }, botHead: { opacity: bot } };
    },
  },
  transitions: {
    'idle>syncing': {
      topArc: { span: 0.6, ease: 'out' },
      topHead: { span: 0.6, ease: 'out' },
      botArc: { delay: 0.3, span: 0.6, ease: 'out' },
      botHead: { delay: 0.3, span: 0.6, ease: 'out' },
    },
    'syncing>idle': { topArc: { span: 0.7 }, topHead: { span: 0.7 }, botArc: { delay: 0.2, span: 0.7 }, botHead: { delay: 0.2, span: 0.7 } },
  },
}));
