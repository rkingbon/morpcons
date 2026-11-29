/**
 * MG-02 · Aquaculture · Feeding Cycle
 * An auto-feeder on the pier spins up and throws pellets across the pond.
 * Pellets splash and sink, shrimp converge on the feeding zone, the hopper
 * drains, and the ration gauge fills until the planned ration is delivered.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, rand, seg, tween, wave } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));

export default defineScene({
  id: 'feeding-cycle',
  title: 'Feeding Cycle',
  industry: 'aquaculture',
  tier: 'paid',
  summary: 'An auto-feeder disperses a ration, shrimp converge on the feed, and the dispensed quantity updates.',
  description:
    'A pier-mounted auto-feeder throws pellets in arcs across the pond surface. Each pellet splashes and sinks, shrimp swim in from across the pond to the feeding zone, the hopper level drops, and a ring gauge tracks kilograms dispensed against the planned ration. If the hopper runs short of the plan, the round ends as a partial ration.',
  tags: ['feeding', 'feed ration', 'auto-feeder', 'hopper', 'shrimp', 'farm operations', 'schedule'],
  duration: 6400,
  staticTime: 6000,
  viewBox: [480, 320],
  fields: [
    { key: 'feedKg', label: 'Feed dispensed', type: 'number', min: 0, max: 100, step: 0.5, default: 12, unit: 'kg' },
    { key: 'rationKg', label: 'Planned ration', type: 'number', min: 0.5, max: 100, step: 0.5, default: 12, unit: 'kg' },
    { key: 'hopperKg', label: 'Hopper load', type: 'number', min: 1, max: 200, step: 1, default: 40, unit: 'kg' },
    { key: 'shrimp', label: 'Shrimp shown', type: 'number', min: 2, max: 8, step: 1, default: 6 },
    { key: 'round', label: 'Round label', type: 'text', default: 'Round 2 · 07:30' },
    { key: 'pond', label: 'Pond name', type: 'text', default: 'Pond B-1' },
  ],
  labels: {
    dispensed: 'Dispensed',
    of: 'of',
    unit: 'kg',
    hopper: 'Hopper',
    feeding: 'Feeding',
    complete: 'Ration complete',
    partial: 'Partial ration',
  },
  describe: (d, l) => {
    const given = Math.min(d.feedKg, d.hopperKg);
    return `${d.pond}, ${d.round}: feeder dispenses ${given} of ${d.rationKg} ${l.unit}; ` +
      `${given >= d.rationKg ? l.complete : l.partial}.`;
  },

  build({ el, set, defs, uid, data, labels }) {
    const given = Math.min(data.feedKg, data.hopperKg);
    const complete = given >= data.rationKg;
    const ratio = clamp(given / Math.max(data.rationKg, 0.1));
    const T = { dispStart: 900, dispEnd: 4700, done: 4900 };
    const SURFACE = 158;

    // ---- defs
    const waterId = uid('water');
    const grad = el('linearGradient', { id: waterId, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: '0%', 'stop-color': '@accent', 'stop-opacity': 0.2 }, grad);
    el('stop', { offset: '100%', 'stop-color': '@accent', 'stop-opacity': 0.55 }, grad);
    const hopperPath = 'M28 54 L92 54 L80 102 L40 102 Z';
    const hopClip = uid('hopper');
    el('path', { d: hopperPath }, el('clipPath', { id: hopClip }, defs));

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // ---- water
    el('rect', { x: 0, y: SURFACE, width: 480, height: 320 - SURFACE, fill: `url(#${waterId})` }, scene);
    const surf = el('path', { fill: 'none', stroke: '@accent', 'stroke-width': 1.5, opacity: 0.6 }, scene);
    // pond floor
    el('path', { d: 'M0 306 Q 120 298 240 304 T 480 302 L480 320 L0 320 Z', fill: '@surface-2', opacity: 0.8 }, scene);

    // ---- feeding zone halo (where pellets land)
    const zone = el('ellipse', { cx: 280, cy: SURFACE, rx: 120, ry: 7, fill: '@accent-2', opacity: 0 }, scene);

    // ---- pellets + splashes
    const N = Math.max(4, Math.round(8 + 26 * ratio));
    const winLen = (T.dispEnd - T.dispStart) * Math.max(0.25, ratio);
    const pellets = Array.from({ length: N }, (_, i) => {
      const launch = T.dispStart + (i / N) * winLen;
      const land = 170 + rand(i, 4) * 220;
      return {
        launch,
        flight: 520 + rand(i, 8) * 260,
        land,
        peak: 30 + rand(i, 6) * 30,
        sinkTo: 230 + rand(i, 9) * 60,
        node: el('circle', { r: 2.2 + rand(i, 2), fill: '@accent-2', opacity: 0 }, scene),
        ring: el('ellipse', { cy: SURFACE, rx: 0, ry: 0, fill: 'none', stroke: '@surface', 'stroke-width': 1.2, opacity: 0 }, scene),
      };
    });

    // ---- shrimp
    const shrimp = Array.from({ length: Math.round(data.shrimp) }, (_, i) => {
      const g = el('g', {}, scene);
      const body = el('g', {}, g);
      el('path', { d: 'M-14 0 C -10 -8 6 -9 13 -2 C 15 1 13 4 10 4 C 2 5 -6 6 -12 4 Z', fill: '@accent-2' }, body);
      for (let s = 0; s < 3; s++) el('path', { d: `M${-6 + s * 6} -6 Q ${-4 + s * 6} 0 ${-6 + s * 6} 5`, fill: 'none', stroke: '@surface', 'stroke-width': 0.9, opacity: 0.55 }, body);
      el('circle', { cx: 9, cy: -2, r: 1.3, fill: '@ink' }, body);
      el('path', { d: 'M12 -3 Q 24 -12 30 -6 M12 -2 Q 22 -6 28 2', fill: 'none', stroke: '@accent-2', 'stroke-width': 0.9, 'stroke-linecap': 'round' }, body);
      const tail = el('path', { d: 'M-13 1 L -22 -5 L -21 7 Z', fill: '@accent-2' }, body);
      const fromLeft = i % 2 === 0;
      return {
        g, tail,
        x0: fromLeft ? 120 + rand(i, 1) * 60 : 400 + rand(i, 1) * 60,
        y0: 280 + rand(i, 3) * 18,
        x1: 180 + (i / Math.max(1, data.shrimp - 1)) * 220 + (rand(i, 5) - 0.5) * 16,
        y1: 226 + ((i * 37) % 52) + rand(i, 7) * 8,
        delay: 1300 + rand(i, 11) * 900,
        scale: 1.05 + rand(i, 13) * 0.3,
      };
    });

    // ---- pier + feeder
    el('rect', { x: 46, y: 118, width: 8, height: 202, fill: '@muted', opacity: 0.6 }, scene);
    el('rect', { x: 94, y: 118, width: 8, height: 202, fill: '@muted', opacity: 0.6 }, scene);
    el('rect', { x: 0, y: 112, width: 122, height: 8, rx: 2, fill: '@ink' }, scene);
    const feeder = el('g', {}, scene);
    el('path', { d: hopperPath, fill: '@surface', stroke: '@ink', 'stroke-width': 2 }, feeder);
    const level = el('rect', { x: 20, width: 80, fill: '@accent-2', opacity: 0.75, 'clip-path': `url(#${hopClip})` }, feeder);
    el('path', { d: hopperPath, fill: 'none', stroke: '@ink', 'stroke-width': 2 }, feeder);
    el('rect', { x: 52, y: 102, width: 16, height: 6, fill: '@ink' }, feeder);
    const spinner = el('g', { transform: 'translate(60 110)' }, feeder);
    el('ellipse', { rx: 13, ry: 3, fill: '@muted' }, spinner);
    const blades = el('g', {}, spinner);
    for (let k = 0; k < 4; k++) el('rect', { x: -1, y: -3, width: 2, height: 6, fill: '@ink' }, blades);
    const hopText = el('text', { x: 60, y: 44, 'font-size': 10, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono' }, feeder);

    // ---- header: round + pond
    const head = el('g', {}, scene);
    el('rect', { x: 140, y: 24, width: 150, height: 26, rx: 13, fill: '@surface', stroke: '@line' }, head);
    const dot = el('circle', { cx: 154, cy: 37, r: 3.5, fill: '@accent-2' }, head);
    el('text', { x: 164, y: 41, 'font-size': 11, fill: '@ink', 'font-weight': 600, text: trunc(data.round, 20) }, head);
    el('text', { x: 142, y: 68, 'font-size': 10, fill: '@muted', class: 'mg-mono', text: trunc(data.pond, 22) }, head);

    // ---- ration gauge card
    const card = el('g', {}, scene);
    el('rect', { x: 344, y: 16, width: 120, height: 128, rx: 14, fill: '@surface', stroke: '@line' }, card);
    const R = 30;
    const C = 2 * Math.PI * R;
    el('circle', { cx: 404, cy: 66, r: R, fill: 'none', stroke: '@surface-2', 'stroke-width': 7 }, card);
    const arc = el('circle', {
      cx: 404, cy: 66, r: R, fill: 'none', stroke: '@accent-2', 'stroke-width': 7, 'stroke-linecap': 'round',
      'stroke-dasharray': `${C} ${C}`, transform: 'rotate(-90 404 66)',
    }, card);
    const kgText = el('text', { x: 404, y: 70, 'text-anchor': 'middle', fill: '@ink' }, card);
    const kgVal = el('tspan', { 'font-size': 15, 'font-weight': 650 }, kgText);
    el('tspan', { 'font-size': 9, fill: '@muted', dx: 2, text: labels.unit }, kgText);
    el('text', { x: 404, y: 112, 'font-size': 9.5, fill: '@muted', 'text-anchor': 'middle', text: `${labels.dispensed} ${labels.of} ${fmt(data.rationKg, 1)} ${labels.unit}` }, card);
    const chip = el('g', {}, card);
    const chipBg = el('rect', { x: 352, y: 120, width: 104, height: 18, rx: 9, fill: '@accent-2-soft' }, chip);
    const chipText = el('text', { x: 404, y: 132.5, 'font-size': 9.5, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle' }, chip);

    const dispensedAt = (t) => given * seg(t, T.dispStart, T.dispStart + winLen);

    function render(t) {
      set(scene, { opacity: tween(t, 0, 600, ease.out) });
      set(card, { transform: `translate(0 ${(1 - tween(t, 100, 800, ease.outQuart)) * -16})`, opacity: seg(t, 100, 600) });

      // surface
      let d = '';
      for (let x = 0; x <= 480; x += 12) d += `${x ? 'L' : 'M'}${x} ${SURFACE + Math.sin(x / 30 + t / 380) * 1.4}`;
      set(surf, { d });

      // feeder
      const kg = dispensedAt(t);
      const running = t > T.dispStart - 200 && t < T.dispStart + winLen + 200;
      const spinP = running ? 1 : 0;
      const rot = (t / 4) % 360;
      [...blades.children].forEach((b, k) => set(b, { transform: `rotate(${rot * spinP + k * 45}) translate(0 -1) scale(${3.5} 1)` }));
      const fill = clamp((data.hopperKg - kg) / data.hopperKg) * 0.86;
      set(level, { y: 102 - fill * 48, height: fill * 48 + 2 });
      set(hopText, { text: `${labels.hopper} ${fmt(Math.max(0, data.hopperKg - kg), 1)} ${labels.unit}` });
      set(feeder, { transform: running ? `translate(${Math.sin(t / 30) * 0.6} 0)` : 'translate(0 0)' });
      set(dot, { opacity: running ? 0.4 + wave(t, 600) * 0.6 : 1, fill: t > T.done && complete ? '@positive' : '@accent-2' });

      set(zone, { opacity: seg(t, T.dispStart + 300, T.dispStart + 900) * (1 - seg(t, T.done, T.done + 800)) * 0.25 });

      // pellets
      for (const p of pellets) {
        const fp = seg(t, p.launch, p.launch + p.flight);
        if (t < p.launch) {
          set(p.node, { opacity: 0 });
          set(p.ring, { opacity: 0 });
          continue;
        }
        if (fp < 1) {
          const x = lerp(66, p.land, fp);
          const y = lerp(108, SURFACE, fp) - Math.sin(fp * Math.PI) * p.peak - (1 - fp) * 10;
          set(p.node, { cx: x, cy: y, opacity: 1 });
          set(p.ring, { opacity: 0 });
        } else {
          const since = t - p.launch - p.flight;
          const sp = seg(since, 0, 1900);
          set(p.node, { cx: p.land + Math.sin(since / 200) * 2, cy: lerp(SURFACE + 2, p.sinkTo, ease.out(sp)), opacity: 1 - seg(since, 1100, 1900) });
          const rp = seg(since, 0, 600);
          set(p.ring, { cx: p.land, rx: 3 + rp * 12, ry: 1 + rp * 3, opacity: (1 - rp) * 0.9 });
        }
      }

      // shrimp converge on the feeding zone, then nibble
      shrimp.forEach((s, i) => {
        const mp = tween(t, s.delay, s.delay + 1800, ease.inOut);
        const x = lerp(s.x0, s.x1, mp) + Math.sin(t / 260 + i) * (2 + mp * 3);
        const y = lerp(s.y0, s.y1, mp) + Math.sin(t / 340 + i * 2) * 3 - (mp > 0.95 ? Math.abs(Math.sin(t / 180 + i)) * 4 : 0);
        const dir = s.x1 >= s.x0 ? 1 : -1;
        const facing = mp >= 1 ? (Math.sin(t / 900 + i) > 0 ? 1 : -1) * dir : dir;
        set(s.g, { transform: `translate(${x} ${y}) scale(${facing * s.scale} ${s.scale}) rotate(${mp > 0 && mp < 1 ? -8 : 0})`, opacity: seg(t, 150 + i * 90, 650 + i * 90) });
        set(s.tail, { transform: `rotate(${Math.sin(t / (mp > 0 && mp < 1 ? 70 : 160) + i) * 14} -13 1)` });
      });

      // gauge
      const r = clamp(kg / Math.max(data.rationKg, 0.1));
      set(arc, { 'stroke-dashoffset': C * (1 - r), stroke: t > T.done ? (complete ? '@positive' : '@warning') : '@accent-2' });
      set(kgVal, { text: fmt(kg, 1) });
      const done = t > T.done;
      const pop = done ? 1 + Math.sin(seg(t, T.done, T.done + 400) * Math.PI) * 0.08 : 1;
      set(chip, { transform: `translate(${404 * (1 - pop)} ${129 * (1 - pop)}) scale(${pop})` });
      set(chipBg, { fill: done ? (complete ? '@positive-soft' : '@warning-soft') : '@accent-2-soft' });
      set(chipText, { text: done ? (complete ? `✓ ${labels.complete}` : labels.partial) : `${labels.feeding}…` });
    }

    return { render };
  },
});
