/**
 * MG-06 · Healthcare · Patient Journey
 * A patient walks through a clinic floor plan: taps their ID at the check-in
 * kiosk, waits while the wait clock fills, sees the clinician (vitals trace and
 * notes are recorded), then leaves with a completed visit summary. A timeline
 * rail fills with real timestamps derived from the arrival time.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, seg, tween, window4 } from '../anim.js';

const trunc = (s, n) => {
  const v = String(s ?? '');
  return v.length > n ? v.slice(0, n - 1) + '…' : v;
};

function parseClock(s) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim());
  if (!m) return 9 * 60;
  return (Math.min(23, Number(m[1])) * 60 + Math.min(59, Number(m[2]))) % (24 * 60);
}
const clock = (mins) => {
  const m = ((Math.round(mins) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

export default defineScene({
  id: 'patient-journey',
  title: 'Patient Journey',
  industry: 'healthcare',
  tier: 'paid',
  summary: 'A patient moves from check-in through consultation to a completed visit.',
  description:
    'A clinic floor plan with three zones. The patient taps an ID at the check-in kiosk, waits while a clock fills for the wait time, sees the clinician while vitals and notes are captured, and leaves with a visit summary. A timeline rail fills with timestamps calculated from the arrival time, wait and consultation length.',
  tags: ['clinic', 'check-in', 'consultation', 'patient flow', 'visit', 'timeline', 'ehr'],
  duration: 7000,
  staticTime: 6800,
  viewBox: [480, 320],
  fields: [
    { key: 'patient', label: 'Patient name', type: 'text', default: 'Maya Chen' },
    { key: 'clinician', label: 'Clinician', type: 'text', default: 'Dr. Okafor' },
    {
      key: 'visitType', label: 'Visit type', type: 'select', default: 'Follow-up',
      options: [
        { value: 'Follow-up', label: 'Follow-up' },
        { value: 'New patient', label: 'New patient' },
        { value: 'Annual check', label: 'Annual check' },
        { value: 'Telehealth', label: 'Telehealth' },
      ],
    },
    { key: 'arrival', label: 'Arrival time (HH:MM)', type: 'text', default: '09:02' },
    { key: 'wait', label: 'Wait', type: 'number', min: 0, max: 90, step: 1, default: 12, unit: 'min' },
    { key: 'consult', label: 'Consultation', type: 'number', min: 5, max: 90, step: 1, default: 18, unit: 'min' },
    { key: 'heartRate', label: 'Heart rate', type: 'number', min: 40, max: 160, step: 1, default: 72, unit: 'bpm' },
  ],
  labels: {
    checkIn: 'Check-in',
    consultation: 'Consultation',
    discharge: 'Discharge',
    waiting: 'min wait',
    vitals: 'Vitals',
    bpm: 'bpm',
    complete: 'Visit complete',
    total: 'Total',
    checkedIn: 'Checked in',
    seen: 'Seen',
    done: 'Completed',
  },
  describe: (d, l) => {
    const a = parseClock(d.arrival);
    return `${d.patient} (${d.visitType}) ${l.checkedIn.toLowerCase()} at ${clock(a)}, waited ${d.wait} min, ` +
      `seen by ${d.clinician} at ${clock(a + d.wait)}, ${l.complete.toLowerCase()} at ${clock(a + d.wait + d.consult)}.`;
  },

  build({ el, set, data, labels }) {
    const arrive = parseClock(data.arrival);
    const times = [clock(arrive), clock(arrive + data.wait), clock(arrive + data.wait + data.consult)];
    const T = {
      walk1: [500, 1300], tap: [1300, 1900], walk2: [1900, 2400], wait: [2400, 3400],
      walk3: [3400, 4300], consult: [4300, 5400], walk4: [5400, 6100], summary: [6100, 6700],
    };
    const FLOOR = 196;

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // header
    el('text', { x: 20, y: 24, 'font-size': 12, 'font-weight': 600, fill: '@ink', text: trunc(data.patient, 22) }, scene);
    el('text', { x: 460, y: 24, 'font-size': 10, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: trunc(data.visitType, 16).toUpperCase() }, scene);

    // zones
    const zones = [
      { x: 16, label: labels.checkIn },
      { x: 168, label: labels.consultation },
      { x: 320, label: labels.discharge },
    ].map((z, i) => {
      const g = el('g', {}, scene);
      const r = el('rect', { x: z.x, y: 36, width: 144, height: 176, rx: 12, fill: '@surface', stroke: '@line' }, g);
      el('text', { x: z.x + 12, y: 54, 'font-size': 9, fill: '@muted', class: 'mg-mono', text: `0${i + 1} ${trunc(z.label, 16).toUpperCase()}` }, g);
      el('line', { x1: z.x + 8, y1: FLOOR + 1, x2: z.x + 136, y2: FLOOR + 1, stroke: '@line' }, g);
      return { g, r };
    });
    // doorways between zones
    for (const x of [160, 312]) el('rect', { x: x - 1, y: 150, width: 10, height: 46, fill: '@bg' }, scene);

    // --- check-in zone: kiosk + chairs + wait clock
    el('rect', { x: 52, y: 150, width: 6, height: 46, fill: '@line' }, scene);
    el('rect', { x: 40, y: 126, width: 30, height: 26, rx: 4, fill: '@ink' }, scene);
    const kioskScreen = el('rect', { x: 43, y: 129, width: 24, height: 18, rx: 2, fill: '@surface-2' }, scene);
    const kioskCheck = el('path', { d: 'M49 138 l4 4 l8 -8', fill: 'none', stroke: '@surface', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, scene);
    const idCard = el('rect', { width: 12, height: 8, rx: 1.5, fill: '@accent', opacity: 0 }, scene);
    const nfc = [0, 1].map(() => el('path', { d: 'M0 -6 Q 5 0 0 6', fill: 'none', stroke: '@accent', 'stroke-width': 1.4, opacity: 0 }, scene));
    for (const cx of [116, 140]) {
      el('rect', { x: cx - 9, y: 178, width: 18, height: 5, rx: 2, fill: '@surface-2', stroke: '@line' }, scene);
      el('rect', { x: cx - 9, y: 164, width: 4, height: 16, rx: 2, fill: '@surface-2', stroke: '@line' }, scene);
      el('line', { x1: cx - 6, y1: 183, x2: cx - 6, y2: 196, stroke: '@line', 'stroke-width': 2 }, scene);
      el('line', { x1: cx + 6, y1: 183, x2: cx + 6, y2: 196, stroke: '@line', 'stroke-width': 2 }, scene);
    }
    const waitG = el('g', { transform: 'translate(128 100)', opacity: 0 }, scene);
    el('circle', { r: 16, fill: 'none', stroke: '@surface-2', 'stroke-width': 4 }, waitG);
    const waitRing = el('circle', { r: 16, fill: 'none', stroke: '@warning', 'stroke-width': 4, transform: 'rotate(-90)', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, 'stroke-linecap': 'round' }, waitG);
    const waitHand = el('line', { x1: 0, y1: 0, x2: 0, y2: -9, stroke: '@ink', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, waitG);
    const waitText = el('text', { y: 32, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle' }, waitG);
    const waitNum = el('tspan', { 'font-weight': 700, fill: '@ink' }, waitText);
    el('tspan', { dx: 3, text: labels.waiting }, waitText);

    // --- consultation zone: desk, clinician, vitals card
    el('rect', { x: 248, y: 166, width: 52, height: 8, rx: 2, fill: '@surface-2', stroke: '@line' }, scene);
    el('line', { x1: 254, y1: 174, x2: 254, y2: 196, stroke: '@line', 'stroke-width': 2 }, scene);
    el('line', { x1: 294, y1: 174, x2: 294, y2: 196, stroke: '@line', 'stroke-width': 2 }, scene);
    const doc = el('g', { transform: 'translate(282 166)' }, scene);
    const docHead = el('g', {}, doc);
    el('circle', { cx: 0, cy: -38, r: 7, fill: '@accent' }, docHead);
    el('path', { d: 'M-11 -6 L-11 -22 Q -11 -29 -4 -29 L4 -29 Q 11 -29 11 -22 L11 -6 Z', fill: '@accent' }, doc);
    el('path', { d: 'M-4 -29 L0 -20 L4 -29', fill: 'none', stroke: '@surface', 'stroke-width': 1.4 }, doc);
    el('text', { x: 240, y: 208, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', text: trunc(data.clinician, 22) }, scene);
    const vitals = el('g', { transform: 'translate(178 56)', opacity: 0 }, scene);
    el('rect', { width: 124, height: 58, rx: 8, fill: '@bg', stroke: '@line' }, vitals);
    el('text', { x: 10, y: 16, 'font-size': 9, fill: '@muted', text: labels.vitals }, vitals);
    const bpmText = el('text', { x: 114, y: 16, 'font-size': 9, fill: '@muted', 'text-anchor': 'end' }, vitals);
    const bpmNum = el('tspan', { 'font-weight': 700, fill: '@ink', 'font-size': 11 }, bpmText);
    el('tspan', { dx: 2, text: labels.bpm }, bpmText);
    const ecg = el('polyline', {
      points: '10,38 30,38 36,38 40,28 45,48 50,22 55,40 60,38 78,38 84,38 88,28 93,48 98,22 103,40 108,38 114,38',
      fill: 'none', stroke: '@danger', 'stroke-width': 1.6, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
    }, vitals);
    const notes = [0, 1].map((i) => el('rect', { x: 10, y: 48 + i * 6, height: 3, rx: 1.5, width: 0, fill: '@surface-2' }, vitals));

    // --- discharge zone: exit + summary card
    el('rect', { x: 440, y: 140, width: 14, height: 56, rx: 2, fill: '@surface-2', stroke: '@line' }, scene);
    const summary = el('g', { transform: 'translate(332 64)', opacity: 0 }, scene);
    el('rect', { width: 120, height: 82, rx: 8, fill: '@bg', stroke: '@line' }, summary);
    el('circle', { cx: 18, cy: 20, r: 9, fill: '@positive' }, summary);
    const sumCheck = el('path', { d: 'M13.5 20 l3 3 l6 -6', fill: 'none', stroke: '@surface', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, summary);
    el('text', { x: 32, y: 24, 'font-size': 10, 'font-weight': 600, fill: '@ink', text: trunc(labels.complete, 14) }, summary);
    el('text', { x: 10, y: 46, 'font-size': 9, fill: '@muted', text: trunc(data.visitType, 20) }, summary);
    el('text', { x: 10, y: 60, 'font-size': 9, fill: '@muted', text: trunc(data.clinician, 20) }, summary);
    const totText = el('text', { x: 10, y: 74, 'font-size': 9, fill: '@muted' }, summary);
    el('tspan', { text: labels.total + ' ' }, totText);
    el('tspan', { 'font-weight': 700, fill: '@ink', text: `${fmt(data.wait + data.consult)} min` }, totText);

    // --- patient
    const pat = el('g', {}, scene);
    const legL = el('line', { x1: 0, y1: -12, x2: 0, y2: 0, stroke: '@ink', 'stroke-width': 3, 'stroke-linecap': 'round' }, pat);
    const legR = el('line', { x1: 0, y1: -12, x2: 0, y2: 0, stroke: '@ink', 'stroke-width': 3, 'stroke-linecap': 'round' }, pat);
    const torso = el('rect', { x: -7, y: -32, width: 14, height: 22, rx: 6, fill: '@accent-2' }, pat);
    const head = el('circle', { cx: 0, cy: -39, r: 6, fill: '@accent-2' }, pat);

    // --- timeline rail
    const RX = [44, 240, 436];
    el('line', { x1: RX[0], y1: 252, x2: RX[2], y2: 252, stroke: '@line', 'stroke-width': 3, 'stroke-linecap': 'round' }, scene);
    const railFill = el('line', { x1: RX[0], y1: 252, y2: 252, stroke: '@accent', 'stroke-width': 3, 'stroke-linecap': 'round' }, scene);
    const nodeT = [1800, 4300, 6300];
    const railLabels = [labels.checkedIn, labels.seen, labels.done];
    const nodes = RX.map((x, i) => {
      const anchor = i === 0 ? 'start' : i === 2 ? 'end' : 'middle';
      const lx = i === 0 ? x - 6 : i === 2 ? x + 6 : x;
      const ring = el('circle', { cx: x, cy: 252, r: 6, fill: '@surface', stroke: '@line', 'stroke-width': 2 }, scene);
      const dot = el('circle', { cx: x, cy: 252, r: 0, fill: '@accent' }, scene);
      const lbl = el('text', { x: lx, y: 276, 'font-size': 10, 'font-weight': 600, fill: '@ink', 'text-anchor': anchor, text: trunc(railLabels[i], 16) }, scene);
      const tm = el('text', { x: lx, y: 291, 'font-size': 10, fill: '@muted', 'text-anchor': anchor, class: 'mg-mono', text: times[i] }, scene);
      return { ring, dot, lbl, tm };
    });

    function patientX(t) {
      if (t < T.walk1[1]) return lerp(-14, 74, tween(t, T.walk1[0], T.walk1[1], ease.inOut));
      if (t < T.walk2[1]) return lerp(74, 128, tween(t, T.walk2[0], T.walk2[1], ease.inOut));
      if (t < T.walk3[1]) return lerp(128, 226, tween(t, T.walk3[0], T.walk3[1], ease.inOut));
      if (t < T.walk4[1]) return lerp(226, 378, tween(t, T.walk4[0], T.walk4[1], ease.inOut));
      return 378;
    }
    const walking = (t) =>
      [T.walk1, T.walk2, T.walk3, T.walk4].some(([a, b]) => t > a + 40 && t < b - 40);

    function render(t) {
      set(scene, { opacity: tween(t, 0, 450, ease.out) });

      // zone focus
      const zoneIdx = t < T.walk3[0] + 500 ? 0 : t < T.walk4[0] + 400 ? 1 : 2;
      zones.forEach((z, i) => set(z.r, { stroke: i === zoneIdx && t > 400 ? '@accent' : '@line' }));

      // patient walk + sit
      const x = patientX(t);
      const sit = window4(t, T.walk2[1] - 80, T.walk2[1] + 160, T.walk3[0] - 120, T.walk3[0] + 100);
      const stride = walking(t) ? Math.sin(t / 70) * 22 : 0;
      set(legL, { transform: `rotate(${stride} 0 -12)`, y2: lerp(0, -6, sit) });
      set(legR, { transform: `rotate(${-stride} 0 -12)`, y2: lerp(0, -6, sit) });
      const bob = walking(t) ? Math.abs(Math.sin(t / 70)) * -1.6 : 0;
      set(pat, { transform: `translate(${x} ${FLOOR + bob + sit * -6})` });
      set(torso, { y: -32 + sit * 4 });
      set(head, { cy: -39 + sit * 4 });

      // ID tap at kiosk
      const tapIn = tween(t, T.tap[0], T.tap[0] + 350, ease.out);
      const tapOut = seg(t, T.tap[1] - 150, T.tap[1]);
      set(idCard, { x: lerp(74, 49, tapIn), y: lerp(170, 152, tapIn), opacity: tapIn * (1 - tapOut) });
      nfc.forEach((n, i) => {
        const p = ((t - T.tap[0] - 300) / 500 + i * 0.5) % 1;
        const on = t > T.tap[0] + 300 && t < T.tap[1];
        set(n, { transform: `translate(${60 + p * 10} 152)`, opacity: on ? (1 - p) * 0.9 : 0 });
      });
      const ok = seg(t, T.tap[0] + 450, T.tap[0] + 600);
      set(kioskScreen, { fill: ok > 0 ? '@positive' : '@surface-2' });
      set(kioskCheck, { 'stroke-dashoffset': 1 - tween(t, T.tap[0] + 500, T.tap[0] + 800, ease.out) });

      // wait clock
      const wp = tween(t, T.wait[0], T.wait[1], ease.inOut);
      set(waitG, { opacity: Math.min(seg(t, T.wait[0] - 250, T.wait[0]), 1 - seg(t, T.walk3[0] + 200, T.walk3[0] + 500)) });
      set(waitRing, { 'stroke-dashoffset': 1 - wp });
      set(waitHand, { transform: `rotate(${wp * 360})` });
      set(waitNum, { text: fmt(wp * data.wait) });

      // consultation
      const cIn = seg(t, T.consult[0] - 200, T.consult[0] + 200);
      set(vitals, { opacity: cIn, transform: `translate(178 ${56 + (1 - tween(t, T.consult[0] - 200, T.consult[0] + 250, ease.out)) * 10})` });
      set(ecg, { 'stroke-dashoffset': 1 - tween(t, T.consult[0], T.consult[0] + 900, ease.linear) });
      set(bpmNum, { text: fmt(lerp(0, data.heartRate, tween(t, T.consult[0], T.consult[0] + 900, ease.out))) });
      notes.forEach((n, i) => set(n, { width: [96, 64][i] * tween(t, T.consult[0] + 500 + i * 250, T.consult[0] + 900 + i * 250, ease.out) }));
      const talk = t > T.consult[0] && t < T.consult[1] ? Math.sin(t / 160) * 4 : 0;
      set(docHead, { transform: `rotate(${talk} 0 -30)` });

      // summary
      const sIn = tween(t, T.summary[0], T.summary[0] + 450, ease.outBack);
      set(summary, { opacity: seg(t, T.summary[0], T.summary[0] + 200), transform: `translate(${332 + 60 * (1 - sIn)} ${64 + 41 * (1 - sIn)}) scale(${clamp(0.5 + sIn * 0.5, 0, 1.2)})` });
      set(sumCheck, { 'stroke-dashoffset': 1 - tween(t, T.summary[0] + 300, T.summary[0] + 650, ease.out) });

      // rail
      let fillX = RX[0];
      if (t > nodeT[0]) fillX = lerp(RX[0], RX[1], tween(t, nodeT[0], nodeT[1], ease.inOut));
      if (t > nodeT[1]) fillX = lerp(RX[1], RX[2], tween(t, nodeT[1], nodeT[2], ease.inOut));
      set(railFill, { x2: fillX, opacity: t > nodeT[0] ? 1 : 0 });
      nodes.forEach((n, i) => {
        const p = tween(t, nodeT[i] - 100, nodeT[i] + 250, ease.outBack);
        set(n.dot, { r: clamp(p, 0, 1.3) * 4 });
        set(n.ring, { stroke: p > 0 ? '@accent' : '@line' });
        const tp = seg(t, nodeT[i], nodeT[i] + 300);
        set(n.lbl, { opacity: 0.35 + tp * 0.65 });
        set(n.tm, { opacity: tp });
      });
    }

    return { render };
  },
});
