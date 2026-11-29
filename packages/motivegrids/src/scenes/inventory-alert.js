/**
 * MG-10 · Ecommerce · Inventory Alert
 * Orders pick units off the shelf, the stock line falls through the reorder
 * threshold, a low-stock alert fires, a purchase order is raised and a truck
 * restocks the bins until the level recovers.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, seg, tween, wave } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));
const SLOTS = 12;

export default defineScene({
  id: 'inventory-alert',
  title: 'Inventory Alert',
  industry: 'ecommerce',
  tier: 'paid',
  summary: 'Stock drops below the reorder point, an alert fires and replenishment restocks the shelf.',
  description:
    'Orders pull units off a warehouse shelf while the stock line falls toward a dashed reorder threshold. When it crosses, a low-stock alert pops, a purchase order is created, and a truck delivers the reorder quantity back into the bins as the line recovers.',
  tags: ['inventory', 'stock', 'reorder', 'warehouse', 'alert', 'purchase order', 'replenishment', 'supply chain'],
  duration: 6800,
  staticTime: 6600,
  viewBox: [480, 320],
  fields: [
    { key: 'sku', label: 'SKU name', type: 'text', default: 'Trail Runner · Size 9' },
    { key: 'stock', label: 'Starting stock', type: 'number', min: 1, max: 999, step: 1, default: 48, unit: 'units' },
    { key: 'threshold', label: 'Reorder threshold', type: 'number', min: 1, max: 999, step: 1, default: 20, unit: 'units' },
    { key: 'reorder', label: 'Reorder quantity', type: 'number', min: 1, max: 999, step: 1, default: 60, unit: 'units' },
    { key: 'po', label: 'PO number', type: 'text', default: 'PO-1042' },
  ],
  labels: {
    units: 'units',
    reorderAt: 'Reorder at',
    lowStock: 'Low stock',
    below: 'Below',
    restocked: 'Restocked',
    received: 'received',
    purchaseOrder: 'Purchase order',
    created: 'Created',
    inTransit: 'In transit',
    delivered: 'Received',
    orders: 'Orders',
  },
  describe: (d, l) =>
    `${d.sku}: stock falls from ${d.stock} below the reorder threshold of ${d.threshold}; ` +
    `${l.purchaseOrder.toLowerCase()} ${d.po} restocks ${d.reorder} ${l.units}.`,

  build({ el, set, data, labels }) {
    const T = { depS: 600, depE: 3200, poIn: 3500, truckS: 3900, truckE: 4800, reS: 4900, reE: 6300 };
    const start = Math.round(data.stock);
    const low = Math.min(start, Math.max(0, Math.round(data.threshold * 0.6)));
    const final = low + Math.round(data.reorder);
    const cap = Math.max(start, final, data.threshold) * 1.08;

    // Continuous stock curve; displayed values are rounded to whole units.
    const stockAt = (t) => {
      if (t < T.reS) return lerp(start, low, tween(t, T.depS, T.depE, ease.inOut));
      return lerp(low, final, seg(t, T.reS, T.reE));
    };
    // Binary-search the time a monotone segment crosses `v`.
    const solve = (a, b, v, falling) => {
      let lo = a;
      let hi = b;
      for (let k = 0; k < 22; k++) {
        const mid = (lo + hi) / 2;
        const above = stockAt(mid) > v;
        if (above === falling) lo = mid;
        else hi = mid;
      }
      return hi;
    };
    const crossTime = start <= data.threshold ? T.depS : solve(T.depS, T.depE, data.threshold, true);
    const slotValue = (i) => ((i + 0.5) / SLOTS) * cap;

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);
    el('line', { x1: 0, y1: 300, x2: 228, y2: 300, stroke: '@line', 'stroke-width': 2 }, scene);

    // ---- shelf rack
    const rack = el('g', {}, scene);
    for (const x of [24, 216]) el('rect', { x: x - 3, y: 60, width: 6, height: 140, rx: 2, fill: '@muted' }, rack);
    for (const y of [110, 180]) el('rect', { x: 21, y, width: 198, height: 6, rx: 2, fill: '@ink' }, rack);
    el('text', { x: 24, y: 48, 'font-size': 10, fill: '@muted', class: 'mg-mono', text: 'BIN A-14' }, rack);
    const boxes = Array.from({ length: SLOTS }, (_, i) => {
      const row = i < 6 ? 0 : 1;
      const col = i % 6;
      const x = 34 + col * 30;
      const y = row === 0 ? 158 : 88;
      const g = el('g', {}, scene);
      el('rect', { x: -13, y: -11, width: 26, height: 22, rx: 3, fill: '@accent-2' }, g);
      el('rect', { x: -3, y: -11, width: 6, height: 9, fill: '@surface', opacity: 0.55 }, g);
      const v = slotValue(i);
      const removeT = start > v ? (low < v ? solve(T.depS, T.depE, v, true) : Infinity) : -Infinity;
      const present0 = start > v;
      const addT = final > v && low < v ? solve(T.reS, T.reE, v, false) : null;
      return { g, x: x + 13, y: y + 11, removeT, present0, addT, i };
    });

    // ---- order tote
    const tote = el('g', { transform: 'translate(150 252)' }, scene);
    el('path', { d: 'M0 0 L66 0 L60 34 L6 34 Z', fill: '@surface', stroke: '@line', 'stroke-width': 1.5 }, tote);
    el('text', { x: 33, y: 22, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', text: labels.orders }, tote);
    const toteCount = el('text', { x: 33, y: -6, 'font-size': 10, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', class: 'mg-mono' }, tote);

    // ---- truck
    const truck = el('g', {}, scene);
    el('rect', { x: 0, y: 248, width: 74, height: 42, rx: 4, fill: '@surface', stroke: '@line', 'stroke-width': 1.5 }, truck);
    el('path', { d: 'M74 260 L96 260 L108 276 L108 290 L74 290 Z', fill: '@accent', }, truck);
    el('rect', { x: 82, y: 264, width: 12, height: 9, rx: 1.5, fill: '@surface', opacity: 0.8 }, truck);
    el('text', { x: 37, y: 274, 'font-size': 9, 'font-weight': 600, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono', text: trunc(data.po, 10) }, truck);
    const wheels = [18, 90].map((cx) => {
      const w = el('g', {}, truck);
      el('circle', { cx, cy: 292, r: 8, fill: '@ink' }, w);
      el('line', { x1: cx - 5, y1: 292, x2: cx + 5, y2: 292, stroke: '@surface', 'stroke-width': 1.5 }, w);
      return { w, cx };
    });

    // ---- chart card
    const card = el('g', {}, scene);
    el('rect', { x: 240, y: 20, width: 220, height: 168, rx: 14, fill: '@surface', stroke: '@line' }, card);
    el('text', { x: 256, y: 42, 'font-size': 10, fill: '@muted', text: trunc(data.sku, 30) }, card);
    const valText = el('text', { x: 256, y: 72, fill: '@ink' }, card);
    const val = el('tspan', { 'font-size': 26, 'font-weight': 650, 'letter-spacing': '-0.02em' }, valText);
    el('tspan', { 'font-size': 11, fill: '@muted', dx: 5, text: labels.units }, valText);
    const CH = { x: 256, y: 92, w: 188, h: 80 };
    const yOf = (v) => CH.y + CH.h - (clamp(v / cap)) * CH.h;
    const xOf = (t) => CH.x + (t / 6800) * CH.w;
    el('line', { x1: CH.x, y1: CH.y + CH.h, x2: CH.x + CH.w, y2: CH.y + CH.h, stroke: '@line' }, card);
    const thY = yOf(data.threshold);
    el('line', { x1: CH.x, y1: thY, x2: CH.x + CH.w, y2: thY, stroke: '@warning', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, card);
    const area = el('path', { fill: '@accent-soft', opacity: 0.8 }, card);
    const line = el('path', { fill: 'none', stroke: '@accent', 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, card);
    const head = el('circle', { r: 4, fill: '@accent', stroke: '@surface', 'stroke-width': 2 }, card);
    const ring = el('circle', { r: 4, fill: 'none', stroke: '@warning', 'stroke-width': 1.5, opacity: 0 }, card);
    el('text', {
      x: CH.x + 2, y: thY - 5, 'font-size': 9, fill: '@muted', class: 'mg-mono', stroke: '@surface', 'stroke-width': 3,
      'paint-order': 'stroke', text: `${labels.reorderAt} ${fmt(data.threshold)}`,
    }, card);

    // ---- alert toast
    const alert = el('g', {}, scene);
    const alertBg = el('rect', { x: 240, y: 198, width: 220, height: 42, rx: 12, fill: '@warning-soft', stroke: '@warning', 'stroke-opacity': 0.5 }, alert);
    const alertIcon = el('g', { transform: 'translate(262 219)' }, alert);
    const tri = el('path', { d: 'M0 -9 L9 7 L-9 7 Z', fill: '@warning', 'stroke-linejoin': 'round' }, alertIcon);
    const bang = el('text', { x: 0, y: 5, 'font-size': 10, 'font-weight': 800, fill: '@surface', 'text-anchor': 'middle', text: '!' }, alertIcon);
    const check = el('path', { d: 'M-5 0 L-1 4 L6 -4', fill: 'none', stroke: '@surface', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0 }, alertIcon);
    const alertTitle = el('text', { x: 280, y: 216, 'font-size': 11, 'font-weight': 650, fill: '@ink' }, alert);
    const alertSub = el('text', { x: 280, y: 230, 'font-size': 9.5, fill: '@muted' }, alert);

    // ---- purchase order card
    const po = el('g', {}, scene);
    el('rect', { x: 240, y: 250, width: 220, height: 50, rx: 12, fill: '@surface', stroke: '@line' }, po);
    el('text', { x: 256, y: 270, 'font-size': 10, fill: '@muted', text: labels.purchaseOrder }, po);
    el('text', { x: 256, y: 288, 'font-size': 12, 'font-weight': 650, fill: '@ink', class: 'mg-mono', text: `${trunc(data.po, 10)}  +${fmt(data.reorder)}` }, po);
    const chip = el('g', { transform: 'translate(372 262)' }, po);
    const chipBg = el('rect', { width: 76, height: 24, rx: 12, fill: '@accent-soft' }, chip);
    const chipDot = el('circle', { cx: 12, cy: 12, r: 3.5, fill: '@accent' }, chip);
    const chipText = el('text', { x: 21, y: 16, 'font-size': 10, 'font-weight': 600, fill: '@ink' }, chip);

    function render(t) {
      set(scene, { opacity: tween(t, 0, 500, ease.out) });
      set(card, { opacity: seg(t, 100, 600), transform: `translate(${(1 - tween(t, 100, 800, ease.outQuart)) * 24} 0)` });

      const s = stockAt(t);
      const shown = Math.round(s);
      set(val, { text: fmt(shown) });

      // shelf boxes: each slot leaves / arrives at its own time
      const truckX = lerp(-130, 18, tween(t, T.truckS, T.truckE, ease.outQuart));
      for (const b of boxes) {
        let x = b.x;
        let y = b.y;
        let o = 0;
        let r = 0;
        if (b.addT != null && t >= b.addT - 350) {
          // flying from the truck into its slot
          const p = tween(t, b.addT - 350, b.addT, ease.out);
          x = lerp(truckX + 40, b.x, p);
          y = lerp(258, b.y, p) - Math.sin(p * Math.PI) * 40;
          r = (1 - p) * -20;
          o = seg(t, b.addT - 350, b.addT - 280);
        } else if (b.present0 && t < b.removeT) {
          o = 1; // on the shelf
        } else if (b.present0 && t < b.removeT + 500) {
          // picked: arcs into the order tote
          const p = tween(t, b.removeT, b.removeT + 450, ease.inOut);
          x = lerp(b.x, 183, p);
          y = lerp(b.y, 262, p) - Math.sin(p * Math.PI) * 30;
          r = p * 24;
          o = 1 - seg(t, b.removeT + 350, b.removeT + 500);
        }
        set(b.g, { transform: `translate(${x} ${y}) rotate(${r})`, opacity: o });
      }
      const picked = t < T.reS ? start - Math.round(s) : start - low;
      set(toteCount, { text: `${fmt(picked)}` });

      set(truck, { transform: `translate(${truckX} 0)` });
      wheels.forEach(({ w, cx }) => set(w, { transform: `rotate(${truckX * 4} ${cx} 292)` }));

      // chart line up to now
      let d = '';
      const n = 48;
      const end = Math.min(t, 6800);
      for (let k = 0; k <= n; k++) {
        const tk = (end * k) / n;
        d += `${k ? 'L' : 'M'}${xOf(tk).toFixed(1)} ${yOf(stockAt(tk)).toFixed(1)} `;
      }
      set(line, { d });
      set(area, { d: `${d}L${xOf(end).toFixed(1)} ${CH.y + CH.h} L${CH.x} ${CH.y + CH.h} Z` });
      const below = s < data.threshold;
      set(head, { cx: xOf(end), cy: yOf(s), fill: below ? '@warning' : '@accent' });
      const rp = ((t - crossTime) % 900) / 900;
      set(ring, { cx: xOf(end), cy: yOf(s), r: 4 + rp * 10, opacity: below && t > crossTime ? (1 - rp) * 0.8 : 0 });

      // alert
      const alertIn = tween(t, crossTime + 80, crossTime + 480, ease.outBack);
      const restocked = s >= data.threshold && t > T.reS;
      set(alert, { opacity: seg(t, crossTime + 80, crossTime + 260), transform: `translate(0 ${(1 - alertIn) * -14})` });
      set(alertBg, { fill: restocked ? '@positive-soft' : '@warning-soft', stroke: restocked ? '@positive' : '@warning' });
      set(tri, { d: restocked ? 'M0 -9 A9 9 0 1 1 -0.01 -9 Z' : 'M0 -9 L9 7 L-9 7 Z', fill: restocked ? '@positive' : '@warning' });
      set(bang, { opacity: restocked ? 0 : 1 });
      set(check, { opacity: restocked ? 1 : 0 });
      set(alertTitle, { text: restocked ? labels.restocked : `${labels.lowStock}` });
      set(alertSub, {
        text: restocked
          ? `+${fmt(data.reorder)} ${labels.units} ${labels.received}`
          : `${labels.below} ${fmt(data.threshold)} ${labels.units}`,
      });
      const shake = t > crossTime && t < crossTime + 700 ? Math.sin((t - crossTime) / 30) * 3 * (1 - seg(t, crossTime, crossTime + 700)) : 0;
      set(alertIcon, { transform: `translate(${262 + shake} 219)` });

      // purchase order
      const poIn = tween(t, T.poIn, T.poIn + 450, ease.outQuart);
      set(po, { opacity: seg(t, T.poIn, T.poIn + 250), transform: `translate(${(1 - poIn) * 30} 0)` });
      const stage = t >= T.reE ? 2 : t >= T.truckS ? 1 : 0;
      const tone = ['@accent', '@warning', '@positive'][stage];
      set(chipBg, { fill: tone + '-soft' });
      set(chipDot, { fill: tone, opacity: stage === 1 ? 0.4 + wave(t, 600) * 0.6 : 1 });
      set(chipText, { text: [labels.created, labels.inTransit, labels.delivered][stage] });
    }

    return { render };
  },
});
