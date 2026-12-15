/** @mc-source  Robot Arm: idle ↔ moving — the arm bends down at its joints and the open gripper closes on the box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const S = [7, 17.5]; // shoulder
const pose = {
  idle: { e: [9, 3.5], w: [15, 8] },
  moving: { e: [10.5, 6.5], w: [16.5, 12.5] },
};
// pincer jaws hanging from the wrist: spread = how far out, drop = how far down
const jaw = ([x, y], side, spread, flare) => poly([x, y], [x + side * spread, y + 1.6], [x + side * flare, y + 5.5]);
export default registerMorpCon(defineMorpCon({
  name: 'robot-arm',
  title: 'Robot Arm',
  category: 'ai',
  tier: 'paid',
  tags: ['robot arm', 'automation', 'industrial', 'manufacturing', 'pick', 'assembly'],
  states: ['idle', 'moving'],
  duration: 640,
  parts: {
    base: { d: line(3, 21, 11, 21) },
    shoulder: { d: circle(S[0], S[1], 2) },
    upper: { d: line(S[0], S[1] - 2, ...pose.idle.e), moving: { d: line(S[0], S[1] - 2, ...pose.moving.e) } },
    fore: { d: line(...pose.idle.e, ...pose.idle.w), moving: { d: line(...pose.moving.e, ...pose.moving.w) } },
    jawL: { d: jaw(pose.idle.w, -1, 3.2, 4.2), moving: { d: jaw(pose.moving.w, -1, 3.6, 3.6) } },
    jawR: { d: jaw(pose.idle.w, 1, 3.2, 4.2), moving: { d: jaw(pose.moving.w, 1, 3.6, 3.6) } },
    box: { d: rect(14.5, 16.5, 4, 4, 0.8) },
  },
  timing: {
    upper: { span: 0.75, ease: 'inOut' },
    fore: { span: 0.75, ease: 'inOut' },
    jawL: { span: 0.75, ease: 'inOut' },
    jawR: { span: 0.75, ease: 'inOut' },
  },
  transitions: {
    'idle>moving': { box: { delay: 0.7, span: 0.3, hop: 0.6 } },
  },
}));
