/** @mc-source  Playing Cards: stacked ↔ fanned — three offset cards swing out from a pivot below into a fan; the front card keeps its heart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const O = [12, 23];
const card = rect(7.5, 5.5, 9, 13, 1.5);
const heart = 'M 12 14.6 C 12 14.6 9.6 13.2 9.6 11.6 C 9.6 10.8 10.2 10.2 10.9 10.2 C 11.4 10.2 11.8 10.5 12 10.9 C 12.2 10.5 12.6 10.2 13.1 10.2 C 13.8 10.2 14.4 10.8 14.4 11.6 C 14.4 13.2 12 14.6 12 14.6 Z';
// Card poses: [rotate, x, y]
const pose = {
  stacked: { back: [0, -2.5, -2], mid: [0, 0, 0], front: [0, 2.5, 2] },
  fanned: { back: [-26, 0, 0], mid: [0, 0, 0], front: [26, 0, 0] },
};
// Occluding masks live in the occluded card's local space: map the front card's outline
// through T_front, then through the inverse of the back card's transform.
const T = ([r, x, y], [px, py]) => {
  const a = (r * Math.PI) / 180, dx = px - O[0], dy = py - O[1];
  return [O[0] + dx * Math.cos(a) - dy * Math.sin(a) + x, O[1] + dx * Math.sin(a) + dy * Math.cos(a) + y];
};
const Tinv = ([r, x, y], [px, py]) => {
  const a = (-r * Math.PI) / 180, dx = px - x - O[0], dy = py - y - O[1];
  return [O[0] + dx * Math.cos(a) - dy * Math.sin(a), O[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};
const mapPath = (d, fn) => {
  const n = d.match(/-?\d*\.?\d+/g).map(Number);
  let i = 0;
  return d.replace(/-?\d*\.?\d+/g, () => {
    const k = i;
    i++;
    if (k % 2 === 0) { const [x] = fn([n[k], n[k + 1]]); return String(Math.round(x * 1000) / 1000); }
    const [, y] = fn([n[k - 1], n[k]]);
    return String(Math.round(y * 1000) / 1000);
  });
};
const cover = (state, under, over) => mapPath(card, (p) => Tinv(pose[state][under], T(pose[state][over], p)));
const attrs = ([rotate, x, y]) => ({ rotate, x, y });
const cardPart = (k, mask) => ({ d: card, origin: O, mask, ...attrs(pose.stacked[k]), fanned: attrs(pose.fanned[k]) });
const maskPart = (under, over) => ({ role: 'mask', d: cover('stacked', under, over), fill: 1, origin: O, fanned: { d: cover('fanned', under, over) } });

export default registerMorpCon(defineMorpCon({
  name: 'playing-cards',
  title: 'Playing Cards',
  category: 'games',
  tier: 'free',
  tags: ['cards', 'playing', 'poker', 'deck', 'card', 'game'],
  states: ['stacked', 'fanned'],
  duration: 560,
  parts: {
    coverBack: maskPart('back', 'mid'),
    coverMid: maskPart('mid', 'front'),
    back: cardPart('back', 'coverBack'),
    mid: cardPart('mid', 'coverMid'),
    front: cardPart('front'),
    heart: { d: heart, fill: 1, origin: O, ...attrs(pose.stacked.front), fanned: attrs(pose.fanned.front) },
  },
  timing: Object.fromEntries(['coverBack', 'coverMid', 'back', 'mid', 'front', 'heart'].map((k) => [k, { ease: 'outBack' }])),
}));
