/**
 * MG-05 · Healthcare · Appointment Booking
 * Open slots for the day appear one by one, a pointer picks a time, the slot
 * fills and briefly holds while booking, then a confirmation sheet slides in
 * with the clinician, date and time as a check mark draws.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, lerp, quad, seg, tween } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));

function timeLabel(totalMin, clock) {
  const m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, '0');
  if (clock === '24h') return `${String(h).padStart(2, '0')}:${mm}`;
  return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
}

export default defineScene({
  id: 'appointment-booking',
  title: 'Appointment Booking',
  industry: 'healthcare',
  tier: 'free',
  summary: 'Open slots appear, one is selected, and the booking is confirmed.',
  description:
    "A clinician's day view. Open times appear one by one, with already-taken slots greyed out. A pointer moves to the chosen time and taps it, and the slot fills and holds while the booking saves. A confirmation sheet then slides in with the clinician, date, time and specialty, and a check mark draws.",
  tags: ['booking', 'calendar', 'scheduling', 'clinic', 'patient', 'time slots', 'confirmation'],
  duration: 5800,
  staticTime: 5500,
  viewBox: [480, 320],
  fields: [
    { key: 'clinician', label: 'Clinician', type: 'text', default: 'Dr. Amara Okafor' },
    { key: 'specialty', label: 'Specialty', type: 'text', default: 'Dermatology' },
    { key: 'date', label: 'Date label', type: 'text', default: 'Thu, 14 March' },
    { key: 'slots', label: 'Slots shown', type: 'number', min: 2, max: 8, step: 1, default: 8 },
    { key: 'selected', label: 'Selected slot', type: 'number', min: 1, max: 8, step: 1, default: 4 },
    { key: 'startHour', label: 'First slot (hour)', type: 'number', min: 0, max: 23, step: 1, default: 9 },
    {
      key: 'interval', label: 'Slot length', type: 'select', default: '30',
      options: ['15', '20', '30', '45', '60'].map((v) => ({ value: v, label: `${v} min` })),
    },
    { key: 'clock', label: 'Clock', type: 'select', default: '12h', options: [{ value: '12h', label: '12-hour' }, { value: '24h', label: '24-hour' }] },
  ],
  labels: {
    available: 'Available times',
    taken: 'Taken',
    booking: 'Booking…',
    confirmed: 'Confirmed',
    subtitle: 'Your visit is booked',
    calendar: 'Add to calendar',
  },
  describe: (d, l) => {
    const sel = Math.min(Math.max(1, Math.round(d.selected)), Math.round(d.slots));
    const start = timeLabel(d.startHour * 60 + (sel - 1) * Number(d.interval), d.clock);
    return `${l.available} with ${d.clinician} (${d.specialty}) on ${d.date}; ${start} is selected and ${l.confirmed.toLowerCase()}.`;
  },

  build({ el, set, data, labels }) {
    const n = Math.round(data.slots);
    const sel = Math.min(Math.max(1, Math.round(data.selected)), n) - 1;
    const interval = Number(data.interval) || 30;
    const startMin = data.startHour * 60;
    const T = { slots: 500, move0: 1500, click: 2350, saved: 3100, sheet: 3150, check: 3650 };
    const taken = (i) => i !== sel && (i * 7 + 3) % 5 === 0;
    const slotPos = (i) => ({ x: 24 + (i % 2) * 140, y: 104 + Math.floor(i / 2) * 48 });

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // ---- header: clinician
    const head = el('g', {}, scene);
    el('circle', { cx: 42, cy: 38, r: 17, fill: '@accent-soft' }, head);
    const initials = String(data.clinician).replace(/^(dr\.?|prof\.?)\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    el('text', { x: 42, y: 42, 'font-size': 11, 'font-weight': 700, fill: '@accent', 'text-anchor': 'middle', text: initials }, head);
    el('text', { x: 68, y: 35, 'font-size': 13, 'font-weight': 650, fill: '@ink', text: trunc(data.clinician, 26) }, head);
    el('text', { x: 68, y: 51, 'font-size': 10, fill: '@muted', text: trunc(data.specialty, 30) }, head);

    // ---- date row
    const dateRow = el('g', {}, scene);
    el('path', { d: 'M30 80 L25 85 L30 90', fill: 'none', stroke: '@muted', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, dateRow);
    el('path', { d: 'M298 80 L303 85 L298 90', fill: 'none', stroke: '@muted', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, dateRow);
    el('text', { x: 164, y: 89, 'font-size': 11.5, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', text: trunc(data.date, 26) }, dateRow);

    // ---- slots
    const slots = Array.from({ length: n }, (_, i) => {
      const { x, y } = slotPos(i);
      const g = el('g', {}, scene);
      const bg = el('rect', { x, y, width: 128, height: 38, rx: 10, fill: '@surface', stroke: '@line' }, g);
      const label = el('text', { x: x + 64, y: y + 23.5, 'font-size': 12, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', text: timeLabel(startMin + i * interval, data.clock) }, g);
      if (taken(i)) {
        set(bg, { fill: '@surface-2', stroke: '@surface-2' });
        set(label, { fill: '@muted', 'text-decoration': 'line-through', opacity: 0.7 });
      }
      return { g, bg, label, x, y };
    });
    const ripple = el('circle', { r: 0, fill: '@accent', opacity: 0 }, scene);
    const spinner = el('circle', { r: 6, fill: 'none', stroke: '@surface', 'stroke-width': 2, 'stroke-dasharray': '24 40', 'stroke-linecap': 'round', opacity: 0 }, scene);

    // ---- pointer
    const pointer = el('g', {}, scene);
    el('path', { d: 'M0 0 L0 17 L4.6 12.6 L7.8 19.6 L10.6 18.4 L7.4 11.6 L13 11.4 Z', fill: '@ink', stroke: '@surface', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, pointer);

    // ---- confirmation sheet
    const sheet = el('g', {}, scene);
    el('rect', { x: 316, y: 24, width: 148, height: 276, rx: 16, fill: '@surface', stroke: '@line' }, sheet);
    const badge = el('circle', { cx: 390, cy: 74, r: 22, fill: '@positive-soft' }, sheet);
    const check = el('path', { d: 'M379 74 L387 82 L402 66', fill: 'none', stroke: '@positive', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': 34 }, sheet);
    el('text', { x: 390, y: 118, 'font-size': 14, 'font-weight': 700, fill: '@ink', 'text-anchor': 'middle', text: trunc(labels.confirmed, 16) }, sheet);
    el('text', { x: 390, y: 134, 'font-size': 9.5, fill: '@muted', 'text-anchor': 'middle', text: trunc(labels.subtitle, 24) }, sheet);
    const time0 = timeLabel(startMin + sel * interval, data.clock);
    const time1 = timeLabel(startMin + (sel + 1) * interval, data.clock);
    const rows = [
      [trunc(data.clinician, 22), '@ink', 650],
      [trunc(data.date, 22), '@ink', 400],
      [`${time0} – ${time1}`, '@ink', 400],
      [trunc(data.specialty, 22), '@muted', 400],
    ].map(([text, fill, weight], i) => {
      const g = el('g', {}, sheet);
      el('rect', { x: 330, y: 150 + i * 26, width: 4, height: 16, rx: 2, fill: i === 2 ? '@accent' : '@line' }, g);
      el('text', { x: 342, y: 162 + i * 26, 'font-size': 10.5, 'font-weight': weight, fill, text }, g);
      return g;
    });
    const btn = el('g', {}, sheet);
    el('rect', { x: 330, y: 258, width: 120, height: 28, rx: 14, fill: 'none', stroke: '@accent', 'stroke-width': 1.3 }, btn);
    el('text', { x: 390, y: 276, 'font-size': 10, 'font-weight': 600, fill: '@accent', 'text-anchor': 'middle', text: trunc(labels.calendar, 20) }, btn);

    const target = slotPos(sel);
    const tx = target.x + 82;
    const ty = target.y + 22;

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });
      set(head, { transform: `translate(${(1 - tween(t, 0, 600, ease.outQuart)) * -12} 0)` });
      set(dateRow, { opacity: seg(t, 200, 500) });

      // slots appear staggered
      slots.forEach((s, i) => {
        const p = tween(t, T.slots + i * 110, T.slots + i * 110 + 380, ease.outBack);
        set(s.g, { opacity: clamp(p * 1.4), transform: `translate(${s.x + 64} ${s.y + 19}) scale(${0.85 + 0.15 * p}) translate(${-s.x - 64} ${-s.y - 19})` });
      });

      // pointer travels and taps the slot
      const mp = tween(t, T.move0, T.click - 80, ease.inOut);
      const pt = quad([268, 312], [300, ty + 40], [tx, ty], mp);
      const press = Math.sin(seg(t, T.click - 80, T.click + 120) * Math.PI);
      set(pointer, {
        transform: `translate(${pt.x} ${pt.y}) scale(${1 - press * 0.15})`,
        opacity: seg(t, T.move0 - 200, T.move0) * (1 - seg(t, T.saved, T.saved + 300)),
      });

      // selection, ripple, saving
      const chosen = t >= T.click;
      const s = slots[sel];
      const hover = seg(t, T.click - 300, T.click - 80);
      set(s.bg, {
        fill: chosen ? '@accent' : hover > 0 ? '@accent-soft' : '@surface',
        stroke: chosen || hover > 0 ? '@accent' : '@line',
      });
      set(s.label, { fill: chosen ? '@surface' : '@ink', text: chosen && t < T.saved ? labels.booking : timeLabel(startMin + sel * interval, data.clock) });
      const rp = seg(t, T.click, T.click + 500);
      set(ripple, { cx: tx, cy: ty, r: rp * 70, opacity: chosen ? (1 - rp) * 0.25 : 0 });
      set(spinner, {
        cx: s.x + 18, cy: s.y + 19,
        transform: `rotate(${(t / 2) % 360} ${s.x + 18} ${s.y + 19})`,
        opacity: chosen && t < T.saved ? 1 : 0,
      });
      // non-chosen slots recede once booked
      slots.forEach((o, i) => {
        if (i !== sel) set(o.g, { opacity: lerp(1, 0.45, seg(t, T.saved, T.saved + 400)) * seg(t, T.slots + i * 110, T.slots + i * 110 + 270) });
      });

      // confirmation sheet
      const sp = tween(t, T.sheet, T.sheet + 600, ease.outQuart);
      set(sheet, { transform: `translate(${(1 - sp) * 170} 0)`, opacity: seg(t, T.sheet, T.sheet + 200) });
      const bp = tween(t, T.check - 150, T.check + 250, ease.outBack);
      set(badge, { r: 22 * clamp(bp, 0, 1.2) });
      set(check, { 'stroke-dashoffset': 34 * (1 - tween(t, T.check, T.check + 450, ease.out)) });
      rows.forEach((r, i) => set(r, { opacity: seg(t, T.check + 250 + i * 120, T.check + 500 + i * 120), transform: `translate(${(1 - tween(t, T.check + 250 + i * 120, T.check + 600 + i * 120, ease.out)) * 10} 0)` }));
      set(btn, { opacity: seg(t, T.check + 800, T.check + 1100) });
    }

    return { render };
  },
});
