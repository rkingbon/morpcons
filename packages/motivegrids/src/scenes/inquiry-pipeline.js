/**
 * MG-04 · Real Estate · Inquiry Pipeline
 * A new lead lands on the board and travels New → Contacted → Viewing → Closed.
 * Each stage plays its own micro-action (reply, booked viewing, key handover),
 * the other cards in each column make room, and stage counters update.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, seg, tween } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));
const CURRENCIES = { USD: '$', EUR: '€', GBP: '£', PHP: '₱', AUD: 'A$', CAD: 'C$' };
const STAGES = ['new', 'contacted', 'viewing', 'closed'];
const BASE = [2, 1, 1, 2];
const COL_W = 108;
const colX = (i) => 12 + i * 116;
const SLOT_Y = [92];
const GHOST_REST = [92, 152];
const GHOST_PUSH = [200, 256];

export default defineScene({
  id: 'inquiry-pipeline',
  title: 'Inquiry Pipeline',
  industry: 'real-estate',
  tier: 'paid',
  summary: 'A lead moves through New, Contacted, Viewing, and Closed.',
  description:
    'A kanban-style pipeline for property inquiries. A new lead arrives and travels column to column. Each stage plays its own action: a reply is sent, a viewing is booked on the calendar, and the keys change hands. Cards in each column make room and stage counters update. Set the final stage to stop the story at Contacted or Viewing.',
  tags: ['crm', 'leads', 'kanban', 'sales pipeline', 'inquiry', 'agent', 'deal'],
  duration: 6600,
  staticTime: 6300,
  viewBox: [480, 320],
  fields: [
    { key: 'lead', label: 'Lead name', type: 'text', default: 'Maya Chen' },
    { key: 'property', label: 'Property', type: 'text', default: '12 Orchard Row' },
    { key: 'value', label: 'Deal value', type: 'number', min: 0, max: 100000000, step: 1000, default: 540000 },
    {
      key: 'currency', label: 'Currency', type: 'select', default: 'USD',
      options: Object.keys(CURRENCIES).map((c) => ({ value: c, label: `${c} (${CURRENCIES[c]})` })),
    },
    { key: 'viewing', label: 'Viewing slot', type: 'text', default: 'Sat 10:00' },
    {
      key: 'endStage', label: 'Final stage', type: 'select', default: 'closed',
      options: [
        { value: 'contacted', label: 'Contacted' },
        { value: 'viewing', label: 'Viewing' },
        { value: 'closed', label: 'Closed' },
      ],
    },
  ],
  labels: {
    new: 'New',
    contacted: 'Contacted',
    viewing: 'Viewing',
    closed: 'Closed',
    board: 'Inquiries',
    incoming: 'New inquiry',
    replied: 'Replied',
    booked: 'Booked',
    handover: 'Keys handed over',
  },
  describe: (d, l) => `${d.lead} inquires about ${d.property} and moves through the pipeline to ${l[d.endStage]}` +
    (d.endStage === 'closed' ? ` at ${CURRENCIES[d.currency] || ''}${fmt(d.value)}.` : '.'),

  build({ el, set, data, labels }) {
    const end = Math.max(1, STAGES.indexOf(data.endStage));
    const sym = CURRENCIES[data.currency] || '';
    // [move start, move end, action start, action end] for stages 1..3
    const MOVES = [[1500, 2100, 2100, 2900], [2900, 3500, 3500, 4300], [4300, 4900, 4900, 5700]];

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);
    el('text', { x: 14, y: 34, 'font-size': 13, 'font-weight': 650, fill: '@ink', text: labels.board }, scene);
    el('text', { x: 466, y: 34, 'font-size': 10, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: trunc(data.property, 26) }, scene);

    // ---- columns
    const badges = [];
    const ghosts = [];
    STAGES.forEach((s, i) => {
      const x = colX(i);
      const col = el('g', {}, scene);
      el('rect', { x, y: 50, width: COL_W, height: 260, rx: 12, fill: '@surface-2', opacity: 0.7 }, col);
      el('circle', { cx: x + 12, cy: 66, r: 3.5, fill: ['@accent', '@warning', '@accent-2', '@positive'][i] }, col);
      el('text', { x: x + 21, y: 70, 'font-size': 10.5, 'font-weight': 600, fill: '@ink', text: trunc(labels[s], 11) }, col);
      const b = el('g', {}, col);
      el('rect', { x: x + COL_W - 30, y: 58, width: 22, height: 16, rx: 8, fill: '@surface', stroke: '@line' }, b);
      const txt = el('text', { x: x + COL_W - 19, y: 69.5, 'font-size': 9.5, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', class: 'mg-mono' }, b);
      badges.push({ g: b, txt, cx: x + COL_W - 19, cy: 66 });
      // ghost cards (other leads)
      ghosts.push(Array.from({ length: BASE[i] }, (_, k) => {
        const g = el('g', {}, scene);
        el('rect', { x: x + 6, y: 0, width: COL_W - 12, height: 52, rx: 9, fill: '@surface', stroke: '@line' }, g);
        el('circle', { cx: x + 20, cy: 16, r: 7, fill: '@surface-2' }, g);
        el('rect', { x: x + 32, y: 11, width: 40 + ((i + k) % 3) * 8, height: 6, rx: 3, fill: '@surface-2' }, g);
        el('rect', { x: x + 14, y: 30, width: 60 - ((i * 2 + k) % 3) * 10, height: 5, rx: 2.5, fill: '@surface-2' }, g);
        el('rect', { x: x + 14, y: 40, width: 34, height: 5, rx: 2.5, fill: '@surface-2' }, g);
        return g;
      }));
    });

    // ---- lead card
    const shadow = el('rect', { width: 96, height: 60, rx: 10, fill: '@ink', opacity: 0 }, scene);
    const card = el('g', {}, scene);
    const cardBg = el('rect', { x: 0, y: 0, width: 96, height: 60, rx: 10, fill: '@surface', stroke: '@accent', 'stroke-width': 1.5 }, card);
    el('circle', { cx: 15, cy: 17, r: 8, fill: '@accent-soft' }, card);
    const initials = String(data.lead).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    el('text', { x: 15, y: 20, 'font-size': 8, 'font-weight': 700, fill: '@accent', 'text-anchor': 'middle', text: initials }, card);
    el('text', { x: 28, y: 20.5, 'font-size': 10, 'font-weight': 650, fill: '@ink', text: trunc(data.lead, 11) }, card);
    el('text', { x: 8, y: 38, 'font-size': 8.5, fill: '@muted', text: trunc(data.property, 17) }, card);
    const valueText = el('text', { x: 8, y: 52, 'font-size': 9, 'font-weight': 600, fill: '@ink', class: 'mg-mono', text: `${sym}${fmt(data.value)}` }, card);
    const ping = el('circle', { cx: 88, cy: 8, r: 4, fill: '@accent' }, card);
    const pingRing = el('circle', { cx: 88, cy: 8, r: 4, fill: 'none', stroke: '@accent', 'stroke-width': 1.5 }, card);

    // ---- micro-actions (positioned relative to the card each frame)
    const tag = el('g', {}, scene);
    el('rect', { x: 0, y: 0, width: 74, height: 18, rx: 9, fill: '@accent' }, tag);
    el('text', { x: 37, y: 12.5, 'font-size': 9, 'font-weight': 600, fill: '@surface', 'text-anchor': 'middle', text: trunc(labels.incoming, 14) }, tag);

    const bubble = el('g', {}, scene);
    el('path', { d: 'M0 0 H80 A8 8 0 0 1 88 8 V22 A8 8 0 0 1 80 30 H18 L10 37 L11 30 H8 A8 8 0 0 1 0 22 V8 A8 8 0 0 1 8 0 Z', transform: 'translate(-4 -4)', fill: '@warning-soft', stroke: '@warning', 'stroke-width': 1 }, bubble);
    const dots = [0, 1, 2].map((k) => el('circle', { cx: 16 + k * 9, cy: 11, r: 2.5, fill: '@ink' }, bubble));
    const replied = el('text', { x: 8, y: 15, 'font-size': 9.5, 'font-weight': 600, fill: '@ink', text: `✓ ${trunc(labels.replied, 11)}` }, bubble);

    const cal = el('g', {}, scene);
    el('rect', { x: 0, y: 0, width: 84, height: 34, rx: 8, fill: '@surface', stroke: '@accent-2', 'stroke-width': 1.2 }, cal);
    el('rect', { x: 8, y: 8, width: 18, height: 18, rx: 3, fill: '@accent-2-soft' }, cal);
    el('rect', { x: 8, y: 8, width: 18, height: 5, rx: 2, fill: '@accent-2' }, cal);
    const calCheck = el('path', { d: 'M12 19 L16 23 L23 15', fill: 'none', stroke: '@accent-2', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': 16 }, cal);
    el('text', { x: 31, y: 15, 'font-size': 8.5, fill: '@muted', text: trunc(labels.booked, 10) }, cal);
    el('text', { x: 31, y: 27, 'font-size': 9.5, 'font-weight': 650, fill: '@ink', text: trunc(data.viewing, 9) }, cal);

    const key = el('g', {}, scene);
    el('circle', { cx: 0, cy: 0, r: 7, fill: 'none', stroke: '@positive', 'stroke-width': 3 }, key);
    el('path', { d: 'M7 0 H24 M18 0 V6 M23 0 V5', fill: 'none', stroke: '@positive', 'stroke-width': 3, 'stroke-linecap': 'round' }, key);

    const closedBadge = el('g', {}, scene);
    el('rect', { x: 0, y: 0, width: 96, height: 40, rx: 10, fill: '@positive-soft', stroke: '@positive' }, closedBadge);
    el('text', { x: 48, y: 16, 'font-size': 9, fill: '@ink', 'text-anchor': 'middle', text: trunc(labels.handover, 18) }, closedBadge);
    el('text', { x: 48, y: 31, 'font-size': 11, 'font-weight': 700, fill: '@ink', 'text-anchor': 'middle', class: 'mg-mono', text: `${sym}${fmt(data.value)}` }, closedBadge);

    function stageAt(t) {
      let s = 0;
      for (let i = 0; i < end; i++) s += tween(t, MOVES[i][0], MOVES[i][1], ease.inOut);
      return s;
    }

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });
      const s = stageAt(t);
      const from = Math.floor(s);
      const frac = s - from;
      const colNow = Math.round(s);

      // ghost cards shift to make room for the lead in its column
      ghosts.forEach((list, i) => {
        const room = clamp(1 - Math.abs(s - i)) * seg(t, 300, 800);
        list.forEach((g, k) => {
          const y = lerp(GHOST_REST[k], GHOST_PUSH[k], ease.inOut(room));
          set(g, { transform: `translate(0 ${y})`, opacity: 0.9 });
        });
      });

      // counters
      badges.forEach((b, i) => {
        const n = BASE[i] + (colNow === i && t > 600 ? 1 : 0);
        set(b.txt, { text: String(n) });
        let bump = 0;
        if (i === 0) bump = Math.sin(seg(t, 600, 900) * Math.PI);
        for (let m = 0; m < end; m++) {
          const mid = (MOVES[m][0] + MOVES[m][1]) / 2;
          if (i === m || i === m + 1) bump = Math.max(bump, Math.sin(seg(t, mid, mid + 300) * Math.PI));
        }
        const sc = 1 + bump * 0.25;
        set(b.g, { transform: `translate(${b.cx * (1 - sc)} ${b.cy * (1 - sc)}) scale(${sc})` });
      });

      // lead card position: arc between columns
      const x = lerp(colX(from), colX(Math.min(from + 1, 3)), frac) + 6;
      const lift = Math.sin(frac * Math.PI);
      const appear = tween(t, 400, 900, ease.outBack);
      const y = SLOT_Y[0] - lift * 18 + (1 - appear) * 20;
      set(card, { transform: `translate(${x} ${y}) rotate(${lift * (frac < 0.5 ? 4 : -4) * (frac > 0 ? 1 : 0)} 48 30)`, opacity: clamp(appear) });
      set(shadow, { x: x + 2, y: SLOT_Y[0] + 4, opacity: lift * 0.12 + seg(t, 400, 900) * 0.04 });
      const closedNow = end === 3 && t > MOVES[2][2] + 300;
      set(cardBg, { stroke: closedNow ? '@positive' : '@accent' });
      set(valueText, { fill: closedNow ? '@positive' : '@ink' });

      // stage 0: new inquiry ping
      const pp = (t % 900) / 900;
      const isNew = t > 600 && t < MOVES[0][0];
      set(pingRing, { r: 4 + pp * 7, opacity: isNew ? 1 - pp : 0 });
      set(ping, { opacity: t < MOVES[0][0] + 200 ? 1 : 0 });
      const tagP = seg(t, 900, 1150) * (1 - seg(t, MOVES[0][0] - 150, MOVES[0][0]));
      set(tag, { transform: `translate(${colX(0) + 17} ${SLOT_Y[0] + 66 - tagP * 4})`, opacity: tagP });

      // stage 1: reply
      const a1s = MOVES[0][2];
      const bx = colX(1) + 10;
      const bubbleP = tween(t, a1s, a1s + 300, ease.outBack) * (end > 1 ? 1 - seg(t, MOVES[1][0], MOVES[1][0] + 200) : 1);
      set(bubble, { transform: `translate(${bx} ${SLOT_Y[0] + 72}) scale(${clamp(bubbleP, 0, 1.2)})`, opacity: clamp(bubbleP) });
      const typing = t < a1s + 500;
      dots.forEach((d, k) => set(d, { cy: 11 - Math.max(0, Math.sin(t / 120 - k * 0.9)) * 3, opacity: typing ? 1 : 0 }));
      set(replied, { opacity: seg(t, a1s + 500, a1s + 700) });

      // stage 2: viewing booked
      if (end >= 2) {
        const [, , a2s] = MOVES[1];
        const cp = tween(t, a2s, a2s + 350, ease.outBack) * (end > 2 ? 1 - seg(t, MOVES[2][0], MOVES[2][0] + 200) : 1);
        set(cal, { transform: `translate(${colX(2) + 12} ${SLOT_Y[0] + 72 + (1 - cp) * 10})`, opacity: clamp(cp) });
        set(calCheck, { 'stroke-dashoffset': 16 * (1 - seg(t, a2s + 350, a2s + 700)) });
      } else set(cal, { opacity: 0 });

      // stage 3: key handover and closed badge
      if (end === 3) {
        const [, , a3s] = MOVES[2];
        const kp = tween(t, a3s, a3s + 600, ease.out);
        set(key, {
          transform: `translate(${lerp(colX(3) + 120, colX(3) + 40, kp)} ${SLOT_Y[0] + 86}) rotate(${(1 - kp) * -60})`,
          opacity: seg(t, a3s, a3s + 200) * (1 - seg(t, a3s + 900, a3s + 1100)),
        });
        const bp = tween(t, a3s + 700, a3s + 1100, ease.outBack);
        set(closedBadge, { transform: `translate(${colX(3) + 6} ${SLOT_Y[0] + 66 + (1 - bp) * 12})`, opacity: clamp(bp) });
      } else {
        set(key, { opacity: 0 });
        set(closedBadge, { opacity: 0 });
      }
    }

    return { render };
  },
});
