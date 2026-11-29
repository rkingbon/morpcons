/**
 * MG-01 · Aquaculture · Pond Health
 * A paddlewheel aerator starts, oxygenated current spreads through the pond,
 * a probe reports dissolved oxygen climbing past the safe threshold, and the
 * shrimp visibly become more active as conditions improve.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, quad, rand, seg, tween, wave } from '../anim.js';

const GAUGE_MAX = 10;

export default defineScene({
  id: 'pond-health',
  title: 'Pond Health',
  industry: 'aquaculture',
  tier: 'free',
  summary: 'An aerator lifts dissolved oxygen past the safe threshold while shrimp respond.',
  description:
    'A cross-section of a culture pond. The paddlewheel aerator spins up, oxygenated water spreads through the pond, and a probe streams the dissolved-oxygen reading to a status card. The status flips from Low to Healthy only if the reading crosses your threshold, and shrimp activity tracks the oxygen level.',
  tags: ['water quality', 'dissolved oxygen', 'aerator', 'shrimp', 'sensor', 'monitoring', 'iot'],
  duration: 6200,
  staticTime: 5800,
  viewBox: [480, 320],
  fields: [
    { key: 'oxygen', label: 'Target oxygen', type: 'number', min: 0, max: 10, step: 0.1, default: 6.4, unit: 'mg/L' },
    { key: 'startOxygen', label: 'Starting oxygen', type: 'number', min: 0, max: 10, step: 0.1, default: 3.2, unit: 'mg/L' },
    { key: 'threshold', label: 'Safe threshold', type: 'number', min: 1, max: 9, step: 0.1, default: 5, unit: 'mg/L' },
    { key: 'temperature', label: 'Water temperature', type: 'number', min: 10, max: 40, step: 0.1, default: 28.5, unit: '°C' },
    { key: 'shrimp', label: 'Shrimp shown', type: 'number', min: 1, max: 6, step: 1, default: 4 },
    { key: 'pond', label: 'Pond name', type: 'text', default: 'Pond A-3' },
  ],
  labels: {
    reading: 'Dissolved oxygen',
    unit: 'mg/L',
    low: 'Low',
    healthy: 'Healthy',
    minimum: 'min',
    aerator: 'Aerator on',
  },
  describe: (d, l) =>
    `${d.pond}: aerator raises ${l.reading.toLowerCase()} from ${d.startOxygen} to ${d.oxygen} ${l.unit}; ` +
    `status ${d.oxygen >= d.threshold ? l.healthy : l.low} (threshold ${d.threshold}).`,

  build({ el, set, defs, uid, data, labels }) {
    const ok = data.oxygen >= data.threshold;
    const T = { inEnd: 700, aerOn: 700, flowStart: 1100, readStart: 1300, readEnd: 4700 };

    // ---- defs
    const waterId = uid('water');
    const grad = el('linearGradient', { id: waterId, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: '0%', 'stop-color': '@accent', 'stop-opacity': 0.22 }, grad);
    el('stop', { offset: '100%', 'stop-color': '@accent', 'stop-opacity': 0.5 }, grad);
    const clipId = uid('pond');
    const clip = el('clipPath', { id: clipId }, defs);
    const basin = 'M20 128 L304 128 L280 286 Q276 298 262 298 L62 298 Q48 298 44 286 Z';
    el('path', { d: basin }, clip);

    // ---- ground + pond
    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);
    el('rect', { x: 0, y: 128, width: 480, height: 192, fill: '@surface-2' }, scene);
    const pond = el('g', { 'clip-path': `url(#${clipId})` }, scene);
    el('rect', { x: 0, y: 100, width: 320, height: 220, fill: `url(#${waterId})` }, pond);
    const surface = el('path', { fill: '@accent', opacity: 0.18 }, pond);
    // flow lines
    const flows = [0, 1, 2].map((i) =>
      el('path', {
        d: `M120 ${150 + i * 34} Q 200 ${130 + i * 46} 290 ${168 + i * 30}`,
        fill: 'none', stroke: '@surface', 'stroke-width': 1.5, 'stroke-dasharray': '4 10',
        'stroke-linecap': 'round', opacity: 0,
      }, pond),
    );
    // oxygen particles
    const particles = Array.from({ length: 16 }, (_, i) => ({
      node: el('circle', { r: 2 + rand(i, 3) * 2, fill: 'none', stroke: '@surface', 'stroke-width': 1.4, opacity: 0 }, pond),
      lane: i % 3,
      phase: rand(i, 7),
    }));
    // shrimp
    const shrimp = Array.from({ length: Math.round(data.shrimp) }, (_, i) => {
      const g = el('g', {}, pond);
      const body = el('g', {}, g);
      el('path', {
        d: 'M-14 0 C -10 -8 6 -9 13 -2 C 15 1 13 4 10 4 C 2 5 -6 6 -12 4 Z',
        fill: '@accent-2',
      }, body);
      for (let s = 0; s < 3; s++) el('path', { d: `M${-6 + s * 6} -6 Q ${-4 + s * 6} 0 ${-6 + s * 6} 5`, fill: 'none', stroke: '@surface', 'stroke-width': 0.9, opacity: 0.55 }, body);
      el('circle', { cx: 9, cy: -2, r: 1.3, fill: '@ink' }, body);
      el('path', { d: 'M12 -3 Q 24 -12 30 -6 M12 -2 Q 22 -6 28 2', fill: 'none', stroke: '@accent-2', 'stroke-width': 0.9, 'stroke-linecap': 'round' }, body);
      const tail = el('path', { d: 'M-13 1 L -22 -5 L -21 7 Z', fill: '@accent-2' }, body);
      return {
        g, body, tail,
        cx: 90 + ((i * 53) % 170) + rand(i, 2) * 16,
        cy: 200 + ((i * 29) % 70),
        amp: 26 + rand(i, 5) * 26,
        rate: 0.8 + rand(i, 9) * 0.5,
        bob: rand(i, 11),
        scale: 1.15 + rand(i, 13) * 0.35,
      };
    });
    // pond rim
    el('path', { d: basin, fill: 'none', stroke: '@line', 'stroke-width': 2 }, scene);
    el('line', { x1: 0, y1: 128, x2: 20, y2: 128, stroke: '@line', 'stroke-width': 2 }, scene);
    el('line', { x1: 304, y1: 128, x2: 480, y2: 128, stroke: '@line', 'stroke-width': 2 }, scene);

    // ---- aerator (paddlewheel on a float)
    const aer = el('g', { transform: 'translate(92 128)' }, scene);
    el('rect', { x: -34, y: -4, width: 68, height: 8, rx: 4, fill: '@surface', stroke: '@line' }, aer);
    el('rect', { x: -8, y: -30, width: 16, height: 14, rx: 3, fill: '@ink' }, aer);
    el('line', { x1: 0, y1: -16, x2: 0, y2: -2, stroke: '@ink', 'stroke-width': 2 }, aer);
    const led = el('circle', { cx: 4, cy: -26, r: 2, fill: '@muted' }, aer);
    const wheel = el('g', { transform: 'translate(0 2)' }, aer);
    el('circle', { r: 15, fill: 'none', stroke: '@ink', 'stroke-width': 1.5 }, wheel);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      el('line', { x1: 0, y1: 0, x2: Math.cos(a) * 18, y2: Math.sin(a) * 18, stroke: '@ink', 'stroke-width': 3, 'stroke-linecap': 'round' }, wheel);
    }
    el('circle', { r: 3, fill: '@surface', stroke: '@ink', 'stroke-width': 1.5 }, wheel);
    const splashes = Array.from({ length: 6 }, (_, i) => el('circle', { r: 1.6, fill: '@accent', opacity: 0 }, aer));

    // ---- probe + cable
    const cable = el('path', { d: 'M250 112 C 250 80 290 70 320 92', fill: 'none', stroke: '@muted', 'stroke-width': 1.5 }, scene);
    el('line', { x1: 250, y1: 112, x2: 250, y2: 200, stroke: '@muted', 'stroke-width': 1.5 }, scene);
    el('rect', { x: 245, y: 196, width: 10, height: 24, rx: 3, fill: '@ink' }, scene);
    const probeGlow = el('circle', { cx: 250, cy: 222, r: 5, fill: 'none', stroke: '@surface', 'stroke-width': 1.5, opacity: 0 }, scene);
    const pulse = el('circle', { r: 3, fill: '@accent', opacity: 0 }, scene);

    // ---- reading card
    const card = el('g', {}, scene);
    el('rect', { x: 320, y: 40, width: 140, height: 236, rx: 14, fill: '@surface', stroke: '@line' }, card);
    const live = el('circle', { cx: 336, cy: 60, r: 3.5, fill: '@positive' }, card);
    el('text', { x: 346, y: 63.5, 'font-size': 10, fill: '@muted', class: 'mg-mono', text: data.pond }, card);
    el('text', { x: 334, y: 92, 'font-size': 11, fill: '@muted', text: labels.reading }, card);
    const valueText = el('text', { x: 334, y: 128, fill: '@ink' }, card);
    const value = el('tspan', { 'font-size': 34, 'font-weight': 650, 'letter-spacing': '-0.02em' }, valueText);
    el('tspan', { 'font-size': 11, fill: '@muted', dx: 5, text: labels.unit }, valueText);
    // gauge
    el('rect', { x: 334, y: 162, width: 112, height: 8, rx: 4, fill: '@surface-2' }, card);
    const bar = el('rect', { x: 334, y: 162, height: 8, rx: 4, fill: '@warning' }, card);
    const thX = 334 + (data.threshold / GAUGE_MAX) * 112;
    el('line', { x1: thX, y1: 157, x2: thX, y2: 175, stroke: '@ink', 'stroke-width': 1.5 }, card);
    el('text', { x: thX, y: 186, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono', text: `${labels.minimum} ${fmt(data.threshold, 1)}` }, card);
    // status chip
    const chip = el('g', { transform: 'translate(334 200)' }, card);
    const chipBg = el('rect', { width: 82, height: 24, rx: 12, fill: '@warning-soft' }, chip);
    const chipDot = el('circle', { cx: 12, cy: 12, r: 3.5, fill: '@warning' }, chip);
    const chipText = el('text', { x: 22, y: 16, 'font-size': 11, 'font-weight': 600, fill: '@ink', text: labels.low }, chip);
    // footer
    el('line', { x1: 334, y1: 238, x2: 446, y2: 238, stroke: '@line' }, card);
    el('text', { x: 334, y: 258, 'font-size': 10, fill: '@muted', class: 'mg-mono', text: `${fmt(data.temperature, 1)}°C` }, card);
    const aerText = el('text', { x: 446, y: 258, 'font-size': 10, fill: '@muted', 'text-anchor': 'end', text: labels.aerator, opacity: 0 }, card);

    const oxygenAt = (t) => lerp(data.startOxygen, data.oxygen, tween(t, T.readStart, T.readEnd, ease.inOut));
    // Time at which the reading crosses the threshold (null if it never does) — drives the status "pop".
    let crossTime = null;
    if (ok && data.startOxygen < data.threshold) {
      let lo = T.readStart;
      let hi = T.readEnd;
      for (let k = 0; k < 20; k++) {
        const mid = (lo + hi) / 2;
        if (oxygenAt(mid) < data.threshold) lo = mid;
        else hi = mid;
      }
      crossTime = hi;
    }

    function render(t) {
      const intro = tween(t, 0, T.inEnd, ease.out);
      set(scene, { opacity: intro });
      set(card, { transform: `translate(${(1 - tween(t, 150, 850, ease.outQuart)) * 30} 0)`, opacity: seg(t, 150, 650) });

      // water surface
      let d = 'M0 320 L0 130';
      for (let x = 0; x <= 320; x += 16) d += ` L${x} ${130 + Math.sin(x / 26 + t / 420) * 1.6}`;
      set(surface, { d: d + ' L320 320 Z' });

      // aerator spin-up
      const spin = tween(t, T.aerOn, T.aerOn + 900, ease.in);
      const angle = spin * (t - T.aerOn) * 0.32;
      set(wheel, { transform: `translate(0 2) rotate(${t > T.aerOn ? angle % 360 : 0})` });
      set(led, { fill: spin > 0 ? '@positive' : '@muted' });
      set(aerText, { opacity: seg(t, T.aerOn + 300, T.aerOn + 700) });
      splashes.forEach((s, i) => {
        const p = ((t / 520) + i / 6) % 1;
        set(s, {
          cx: (i % 2 ? 1 : -1) * (14 + p * 18),
          cy: 2 - Math.sin(p * Math.PI) * 14,
          opacity: spin * (1 - p) * 0.9,
        });
      });

      // oxygenated flow
      const flow = seg(t, T.flowStart, T.flowStart + 900);
      flows.forEach((f, i) => set(f, { opacity: flow * 0.5, 'stroke-dashoffset': -(t / 30) - i * 6 }));
      particles.forEach((p) => {
        const lane = p.lane;
        const cycle = ((t - T.flowStart) / 2600 + p.phase) % 1;
        const pt = quad([120, 150 + lane * 34], [200, 130 + lane * 46], [290, 168 + lane * 30], cycle);
        set(p.node, { cx: pt.x, cy: pt.y + Math.sin(cycle * 9 + p.phase * 6) * 3, opacity: t < T.flowStart ? 0 : flow * Math.sin(cycle * Math.PI) * 0.9 });
      });

      // oxygen reading
      const o2 = oxygenAt(t);
      const healthy = o2 >= data.threshold;
      set(value, { text: fmt(o2, 1) });
      set(bar, { width: Math.max(8, (clamp(o2 / GAUGE_MAX)) * 112), fill: healthy ? '@positive' : '@warning' });
      set(chipBg, { fill: healthy ? '@positive-soft' : '@warning-soft' });
      set(chipDot, { fill: healthy ? '@positive' : '@warning' });
      set(chipText, { text: healthy ? labels.healthy : labels.low });
      const pop = crossTime == null ? 1 : 1 + Math.sin(seg(t, crossTime, crossTime + 380) * Math.PI) * 0.12;
      set(chip, { transform: `translate(${334 + 41 * (1 - pop)} ${200 + 12 * (1 - pop)}) scale(${pop})` });
      set(live, { opacity: 0.4 + wave(t, 1200) * 0.6 });

      // probe → card data pulse, once every 700ms while reading
      const reading = t > T.readStart && t < T.readEnd + 500;
      const pp = ((t - T.readStart) % 700) / 700;
      const cp = 1 - pp;
      // cable bezier: (250,112) c1(250,80) c2(290,70) end(320,92) — sample cubic
      const bx = cp * cp * cp * 250 + 3 * cp * cp * pp * 250 + 3 * cp * pp * pp * 290 + pp * pp * pp * 320;
      const by = cp * cp * cp * 112 + 3 * cp * cp * pp * 80 + 3 * cp * pp * pp * 70 + pp * pp * pp * 92;
      set(pulse, { cx: bx, cy: by, opacity: reading ? Math.sin(pp * Math.PI) : 0 });
      set(probeGlow, { r: 5 + pp * 10, opacity: reading ? (1 - pp) * 0.7 : 0 });
      set(cable, { stroke: reading ? '@accent' : '@muted' });

      // shrimp: activity follows oxygen (integrated so speed changes stay smooth)
      const steps = 20;
      let integral = 0;
      for (let k = 1; k <= steps; k++) {
        const tk = (t * k) / steps;
        integral += clamp(oxygenAt(tk) / Math.max(data.threshold, 0.1)) * (t / steps);
      }
      const activity = clamp(o2 / Math.max(data.threshold, 0.1));
      shrimp.forEach((s, i) => {
        const phase = (t * 0.15 + integral * 0.85) * 0.0011 * s.rate + s.bob * 6;
        const x = s.cx + Math.sin(phase) * s.amp * (0.5 + activity * 0.5);
        const y = s.cy + Math.sin(phase * 1.7 + s.bob * 4) * (3 + activity * 6) + (1 - activity) * 14;
        const dir = clamp(Math.cos(phase) * 4, -1, 1);
        set(s.g, { transform: `translate(${x} ${y}) scale(${dir * s.scale} ${s.scale})`, opacity: seg(t, 200 + i * 120, 700 + i * 120) });
        set(s.tail, { transform: `rotate(${Math.sin(t / (90 + (1 - activity) * 260) + i) * (6 + activity * 14)} -13 1)` });
        set(s.body, { transform: `rotate(${(1 - activity) * 12})` });
      });
    }

    return { render };
  },
});
