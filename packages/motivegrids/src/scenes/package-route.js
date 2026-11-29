/**
 * MG-11 · Logistics · Package Route
 * A parcel leaves its origin, travels the route to a sorting hub where a
 * conveyor diverts it, then continues to the destination while scan events
 * and the ETA card update at every stop.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, lerp, quad, rand, seg, tween, wave } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));

const O = [64, 214];
const H = [222, 112];
const D = [404, 196];
const C1 = [92, 100];
const C2 = [330, 70];

export default defineScene({
  id: 'package-route',
  title: 'Package Route',
  industry: 'logistics',
  tier: 'paid',
  summary: 'A parcel travels from origin through a sorting hub to its destination with live scan events.',
  description:
    'A route map with origin, hub, and destination. The parcel is scanned at pickup, follows the route to the hub, rides a conveyor that diverts it onto the outbound lane, then continues to the destination while a tracking card updates its status and ETA.',
  tags: ['shipping', 'tracking', 'parcel', 'route', 'hub', 'sorting', 'eta', 'supply chain', 'map'],
  duration: 6600,
  staticTime: 6400,
  viewBox: [480, 320],
  fields: [
    { key: 'origin', label: 'Origin', type: 'text', default: 'Portland' },
    { key: 'hub', label: 'Hub', type: 'text', default: 'Reno Hub' },
    { key: 'destination', label: 'Destination', type: 'text', default: 'Denver' },
    { key: 'tracking', label: 'Tracking number', type: 'text', default: 'MG 4821 7730' },
    { key: 'eta', label: 'ETA', type: 'text', default: 'Thu, 4:30 PM' },
    { key: 'pickupTime', label: 'Pickup scan time', type: 'text', default: '08:12' },
    { key: 'sortTime', label: 'Hub scan time', type: 'text', default: '13:40' },
  ],
  labels: {
    tracking: 'Tracking',
    eta: 'ETA',
    pickedUp: 'Picked up',
    inTransit: 'In transit',
    sorting: 'Sorting at hub',
    departed: 'Departed hub',
    arriving: 'Arriving',
    sorted: 'Sorted',
    lane: 'Lane',
  },
  describe: (d, l) =>
    `Parcel ${d.tracking} travels from ${d.origin} via ${d.hub} to ${d.destination}; ${l.eta} ${d.eta}.`,

  build({ el, set, data, labels }) {
    const T = { nodes: 200, pick: 700, leg1S: 1100, leg1E: 2600, sortS: 2700, sortE: 4000, leg2S: 4100, leg2E: 5600 };

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // ---- map backdrop: land masses, roads, faint grid
    const map = el('g', {}, scene);
    for (let x = 0; x <= 480; x += 32) el('line', { x1: x, y1: 0, x2: x, y2: 320, stroke: '@line', 'stroke-width': 0.6, opacity: 0.5 }, map);
    for (let y = 0; y <= 320; y += 32) el('line', { x1: 0, y1: y, x2: 480, y2: y, stroke: '@line', 'stroke-width': 0.6, opacity: 0.5 }, map);
    el('path', { d: 'M-10 150 C 40 120 70 60 150 50 C 220 40 260 90 300 60 C 340 30 420 20 490 40 L490 -10 L-10 -10 Z', fill: '@surface-2', opacity: 0.8 }, map);
    el('path', { d: 'M-10 290 C 60 270 120 300 180 260 C 220 232 300 250 340 280 C 380 310 440 290 490 300 L490 330 L-10 330 Z', fill: '@surface-2', opacity: 0.8 }, map);
    el('path', { d: 'M0 250 L120 236 L220 250 L300 236', fill: 'none', stroke: '@line', 'stroke-width': 3, 'stroke-linecap': 'round' }, map);
    el('path', { d: 'M180 0 L196 80 L250 140 L262 200', fill: 'none', stroke: '@line', 'stroke-width': 3, 'stroke-linecap': 'round' }, map);

    // ---- route
    const legPath = (a, c, b) => `M${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
    const legs = [[O, C1, H], [H, C2, D]].map(([a, c, b]) => {
      el('path', { d: legPath(a, c, b), fill: 'none', stroke: '@muted', 'stroke-width': 2, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round', opacity: 0.7 }, scene);
      const done = el('path', { d: legPath(a, c, b), pathLength: 1, fill: 'none', stroke: '@accent', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '0 1' }, scene);
      return { a, c, b, done };
    });

    // ---- nodes
    const node = (p, kind, name) => {
      const g = el('g', { transform: `translate(${p[0]} ${p[1]})` }, scene);
      const halo = el('circle', { r: 10, fill: '@accent', opacity: 0 }, g);
      if (kind === 'hub') {
        el('rect', { x: -14, y: -12, width: 28, height: 22, rx: 3, fill: '@surface', stroke: '@ink', 'stroke-width': 2 }, g);
        el('path', { d: 'M-14 -12 L0 -20 L14 -12', fill: 'none', stroke: '@ink', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
        el('rect', { x: -5, y: 0, width: 10, height: 10, fill: '@ink' }, g);
      } else {
        el('circle', { r: 9, fill: '@surface', stroke: '@ink', 'stroke-width': 2 }, g);
        el('circle', { r: 3.5, fill: kind === 'dest' ? '@accent-2' : '@ink' }, g);
      }
      const ly = kind === 'hub' ? 26 : 24;
      el('text', { x: 0, y: ly, 'font-size': 10.5, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', text: trunc(name, 14) }, g);
      return { g, halo };
    };
    const nO = node(O, 'origin', data.origin);
    const nH = node(H, 'hub', data.hub);
    const nD = node(D, 'dest', data.destination);

    // scan bubbles
    const bubble = (p, dx, dy, title, time, tone) => {
      const g = el('g', {}, scene);
      const w = Math.max(70, Math.max(title.length * 5.8, String(time).length * 6) + 22);
      el('rect', { x: dx, y: dy, width: w, height: 32, rx: 8, fill: '@surface', stroke: '@line' }, g);
      el('circle', { cx: dx + 10, cy: dy + 11, r: 3, fill: tone }, g);
      el('text', { x: dx + 18, y: dy + 14, 'font-size': 9.5, 'font-weight': 600, fill: '@ink', text: title }, g);
      el('text', { x: dx + 18, y: dy + 26, 'font-size': 9, fill: '@muted', class: 'mg-mono', text: time }, g);
      return { g, p };
    };
    const bO = bubble(O, 18, -54, labels.pickedUp, trunc(data.pickupTime, 12), '@accent');
    const bH = bubble(H, -100, -50, labels.sorted, trunc(data.sortTime, 12), '@accent');
    const bD = bubble(D, -40, -60, labels.arriving, trunc(data.eta, 14), '@accent-2');
    [bO, bH, bD].forEach((b) => set(b.g, { transform: `translate(${b.p[0]} ${b.p[1]})` }));

    // ---- parcel
    const parcel = el('g', {}, scene);
    el('ellipse', { cx: 0, cy: 10, rx: 9, ry: 2.5, fill: '@ink', opacity: 0.15 }, parcel);
    const box = el('g', {}, parcel);
    el('rect', { x: -9, y: -7, width: 18, height: 14, rx: 2, fill: '@accent-2' }, box);
    el('rect', { x: -2, y: -7, width: 4, height: 14, fill: '@surface', opacity: 0.6 }, box);

    // ---- conveyor inset
    const inset = el('g', { transform: 'translate(20 252)' }, scene);
    el('rect', { width: 230, height: 54, rx: 12, fill: '@surface', stroke: '@line' }, inset);
    el('text', { x: 12, y: 16, 'font-size': 9, fill: '@muted', class: 'mg-mono', text: trunc(data.hub, 18).toUpperCase() }, inset);
    el('rect', { x: 12, y: 30, width: 150, height: 12, rx: 6, fill: '@surface-2', stroke: '@line' }, inset);
    const rollers = Array.from({ length: 8 }, (_, i) => {
      const g = el('g', { transform: `translate(${20 + i * 19} 36)` }, inset);
      el('circle', { r: 4, fill: '@surface', stroke: '@muted' }, g);
      el('line', { x1: -3, y1: 0, x2: 3, y2: 0, stroke: '@muted' }, g);
      return g;
    });
    // outbound lane
    el('path', { d: 'M162 36 L214 20', stroke: '@line', 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }, inset);
    el('text', { x: 218, y: 16, 'font-size': 8.5, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: `${labels.lane} → ${trunc(data.destination, 8).toUpperCase()}` }, inset);
    const diverter = el('rect', { x: -2, y: -12, width: 4, height: 24, rx: 2, fill: '@accent' }, inset);
    const others = Array.from({ length: 3 }, (_, i) => el('rect', { x: -7, y: -6, width: 14, height: 10, rx: 2, fill: '@muted', opacity: 0.6 }, inset));
    const beltParcel = el('rect', { x: -8, y: -7, width: 16, height: 12, rx: 2, fill: '@accent-2', opacity: 0 }, inset);

    // ---- tracking card
    const card = el('g', {}, scene);
    el('rect', { x: 296, y: 236, width: 168, height: 70, rx: 12, fill: '@surface', stroke: '@line' }, card);
    el('text', { x: 310, y: 254, 'font-size': 9, fill: '@muted', text: labels.tracking }, card);
    el('text', { x: 450, y: 254, 'font-size': 9, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: trunc(data.tracking, 14) }, card);
    const status = el('text', { x: 310, y: 272, 'font-size': 11.5, 'font-weight': 650, fill: '@ink' }, card);
    el('rect', { x: 310, y: 280, width: 140, height: 4, rx: 2, fill: '@surface-2' }, card);
    const prog = el('rect', { x: 310, y: 280, height: 4, rx: 2, fill: '@accent' }, card);
    const etaText = el('text', { x: 310, y: 298, 'font-size': 9.5, fill: '@muted' }, card);
    const etaLabel = el('tspan', { text: `${labels.eta} ` }, etaText);
    const etaVal = el('tspan', { 'font-weight': 650, fill: '@ink', text: trunc(data.eta, 18) }, etaText);

    const heading = (a, c, b, p) => {
      const p0 = quad(a, c, b, clamp(p - 0.01));
      const p1 = quad(a, c, b, clamp(p + 0.01));
      return (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
    };

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });
      [nO, nH, nD].forEach((n, i) => {
        const p = tween(t, T.nodes + i * 150, T.nodes + i * 150 + 450, ease.outBack);
        const pp = [O, H, D][i];
        set(n.g, { transform: `translate(${pp[0]} ${pp[1]}) scale(${Math.max(0.01, p)})` });
      });

      // legs progress
      const p1 = tween(t, T.leg1S, T.leg1E, ease.inOut);
      const p2 = tween(t, T.leg2S, T.leg2E, ease.inOut);
      set(legs[0].done, { 'stroke-dasharray': `${p1} 1` });
      set(legs[1].done, { 'stroke-dasharray': `${p2} 1` });

      // parcel position
      let pos;
      let ang = 0;
      let sc = 1;
      let po = seg(t, T.pick - 200, T.pick);
      if (t < T.leg1S) pos = { x: O[0], y: O[1] - 14 * tween(t, T.pick, T.leg1S, ease.outBack) };
      else if (t < T.sortS) {
        const q = quad(O, C1, H, p1);
        pos = { x: q.x, y: q.y - 14 + 14 * seg(t, T.leg1E - 200, T.leg1E) };
        ang = heading(O, C1, H, p1) * (1 - seg(t, T.leg1E - 200, T.leg1E));
        sc = 1 - seg(t, T.leg1E - 100, T.sortS) * 0.9;
      } else if (t < T.leg2S) {
        pos = { x: H[0], y: H[1] - 14 * seg(t, T.sortE, T.leg2S) };
        sc = 0.1 + seg(t, T.sortE - 100, T.leg2S) * 0.9;
        po = seg(t, T.sortE - 100, T.sortE);
      } else {
        const q = quad(H, C2, D, p2);
        const land = seg(t, T.leg2E - 200, T.leg2E);
        pos = { x: q.x, y: q.y - 14 + 14 * land };
        ang = heading(H, C2, D, p2) * (1 - land);
      }
      const bob = t > T.leg1S && t < T.leg2E ? Math.sin(t / 110) * 1.2 : 0;
      set(parcel, { transform: `translate(${pos.x} ${pos.y + bob}) scale(${sc})`, opacity: po });
      set(box, { transform: `rotate(${ang})` });

      // node halos on arrival
      const halo = (n, at) => {
        const h = seg(t, at, at + 700);
        set(n.halo, { r: 10 + h * 18, opacity: t >= at ? (1 - h) * 0.35 : 0 });
      };
      halo(nO, T.pick);
      halo(nH, T.leg1E);
      halo(nD, T.leg2E);

      // scan bubbles
      const pop = (b, at) => {
        const k = tween(t, at, at + 380, ease.outBack);
        set(b.g, { transform: `translate(${b.p[0]} ${b.p[1] + (1 - k) * 8})`, opacity: seg(t, at, at + 200) });
      };
      pop(bO, T.pick + 100);
      pop(bH, T.sortE - 300);
      pop(bD, T.leg2E);

      // conveyor
      const sorting = seg(t, T.sortS, T.sortE);
      const beltRun = t > T.sortS - 400 && t < T.sortE + 200;
      const beltShift = beltRun ? (t - T.sortS) : 0;
      rollers.forEach((r, i) => set(r, { transform: `translate(${20 + i * 19} 36) rotate(${beltShift * 0.6})` }));
      others.forEach((o, i) => {
        const x = 12 + (((beltShift * 0.05 + i * 55) % 160) + 160) % 160;
        set(o, { transform: `translate(${x} 34)`, opacity: x > 150 ? 0 : 0.55 });
      });
      const bp = tween(t, T.sortS, T.sortS + 800, ease.inOut);
      const dv = tween(t, T.sortS + 700, T.sortS + 1000, ease.outBack);
      const exitP = tween(t, T.sortS + 900, T.sortE - 100, ease.in);
      const bx = lerp(lerp(14, 160, bp), 214, exitP);
      const by = lerp(34, 18, exitP);
      set(beltParcel, { transform: `translate(${bx} ${by}) rotate(${-exitP * 17})`, opacity: t > T.sortS && t < T.sortE ? 1 - seg(t, T.sortE - 250, T.sortE - 50) : 0 });
      set(diverter, { transform: `translate(162 36) rotate(${dv * -55})` });
      set(inset, { opacity: 0.55 + 0.45 * (beltRun ? 1 : 0) * Math.min(1, sorting * 6 + (t > T.sortE ? 1 : 0)) });

      // tracking card
      let st = labels.pickedUp;
      if (t >= T.leg1S) st = labels.inTransit;
      if (t >= T.sortS) st = labels.sorting;
      if (t >= T.sortE) st = labels.departed;
      if (t >= T.leg2E - 600) st = `${labels.arriving} · ${trunc(data.destination, 10)}`;
      set(status, { text: t < T.pick ? '—' : st });
      const total = (p1 * 0.45) + (sorting * 0.1) + (p2 * 0.45);
      set(prog, { width: Math.max(4, total * 140), fill: t >= T.leg2E ? '@positive' : '@accent' });
      const etaPulse = t >= T.leg2E ? Math.sin(seg(t, T.leg2E, T.leg2E + 500) * Math.PI) : 0;
      set(etaVal, { fill: t >= T.leg2E ? '@positive' : '@ink', 'font-size': 9.5 + etaPulse * 2 });
      set(etaLabel, { opacity: 0.8 + wave(t, 1400) * 0.2 });
      set(card, { opacity: seg(t, 300, 700), transform: `translate(0 ${(1 - tween(t, 300, 800, ease.outQuart)) * 16})` });
    }

    return { render };
  },
});
