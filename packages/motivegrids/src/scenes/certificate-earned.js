/**
 * MG-08 · Education · Certificate Earned
 * Three requirements resolve one after another (quiz score, assignments,
 * learning hours). When all pass, their check tokens fly together to form the
 * seal while a certificate assembles: the border draws, the learner's name
 * types in, and the seal stamps down with its ribbons. If the quiz score is
 * below the pass mark, the requirement fails and no certificate is issued.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, quad, seg, tween } from '../anim.js';

const trunc = (s, n) => {
  const v = String(s ?? '');
  return v.length > n ? v.slice(0, n - 1) + '…' : v;
};

export default defineScene({
  id: 'certificate-earned',
  title: 'Certificate Earned',
  industry: 'education',
  tier: 'paid',
  summary: 'Course requirements resolve and a certificate assembles with a stamped seal.',
  description:
    'A requirements checklist resolves item by item: the quiz score counts up against the pass mark, assignments tick off, and learning hours fill. When everything passes, the three checks fly together into a seal and the certificate assembles: border, title, the learner name typed in, the course and issue date. Set a score below the pass mark and the scene ends on "Requirements not met" instead.',
  tags: ['lms', 'certificate', 'completion', 'credential', 'quiz', 'achievement'],
  duration: 6800,
  staticTime: 6500,
  viewBox: [480, 320],
  fields: [
    { key: 'learner', label: 'Learner name', type: 'text', default: 'Amara Nwosu' },
    { key: 'course', label: 'Course', type: 'text', default: 'Applied Product Analytics' },
    { key: 'score', label: 'Quiz score', type: 'number', min: 0, max: 100, step: 1, default: 92, unit: '%' },
    { key: 'passMark', label: 'Pass mark', type: 'number', min: 0, max: 100, step: 1, default: 80, unit: '%' },
    { key: 'assignments', label: 'Assignments', type: 'number', min: 1, max: 12, step: 1, default: 5 },
    { key: 'hours', label: 'Learning hours', type: 'number', min: 1, max: 200, step: 1, default: 14, unit: 'h' },
    { key: 'issued', label: 'Issue date', type: 'text', default: 'Nov 29, 2026' },
  ],
  labels: {
    quiz: 'Final quiz',
    assignments: 'Assignments',
    hours: 'Learning hours',
    heading: 'Certificate of completion',
    awarded: 'Awarded to',
    issued: 'Issued',
    notMet: 'Requirements not met',
  },
  describe: (d, l) =>
    d.score >= d.passMark
      ? `${l.heading} awarded to ${d.learner} for ${d.course}: quiz ${d.score}% (pass ${d.passMark}%), ${d.assignments} assignments, ${d.hours} h. ${l.issued} ${d.issued}.`
      : `${d.learner} scored ${d.score}% against a ${d.passMark}% pass mark for ${d.course}: ${l.notMet.toLowerCase()}.`,

  build({ el, set, data, labels }) {
    const pass = data.score >= data.passMark;
    const A = Math.round(data.assignments);
    const T = { r0: 500, r1: 1300, r2: 2100, gather: 3000, cert: 3200, border: [3300, 4100], name: [4100, 5000], seal: 5100 };
    const SEAL = [362, 236];

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // ----- checklist
    const list = el('g', {}, scene);
    el('rect', { x: 110, y: 58, width: 260, height: 204, rx: 14, fill: '@surface', stroke: '@line' }, list);
    el('text', { x: 130, y: 86, 'font-size': 12, 'font-weight': 650, fill: '@ink', text: trunc(data.course, 34) }, list);
    const rows = [
      { label: labels.quiz, at: T.r0, ok: pass },
      { label: labels.assignments, at: T.r1, ok: true },
      { label: labels.hours, at: T.r2, ok: true },
    ].map((r, i) => {
      const y = 110 + i * 46;
      const g = el('g', {}, list);
      el('rect', { x: 126, y, width: 228, height: 36, rx: 9, fill: '@bg' }, g);
      const ringBg = el('circle', { cx: 144, cy: y + 18, r: 9, fill: 'none', stroke: '@line', 'stroke-width': 2 }, g);
      const spinner = el('circle', { cx: 144, cy: y + 18, r: 9, fill: 'none', stroke: '@accent', 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': '0.3 0.7', 'stroke-linecap': 'round', opacity: 0 }, g);
      const badge = el('circle', { cx: 144, cy: y + 18, r: 0, fill: r.ok ? '@positive' : '@danger' }, g);
      const mark = el('path', {
        d: r.ok ? `M139.5 ${y + 18} l3 3 l6 -6` : `M140 ${y + 14} l8 8 M148 ${y + 14} l-8 8`,
        fill: 'none', stroke: '@surface', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
      }, g);
      el('text', { x: 162, y: y + 22, 'font-size': 11, fill: '@ink', text: trunc(r.label, 16) }, g);
      const val = el('text', { x: 340, y: y + 22, 'font-size': 11, 'font-weight': 650, 'text-anchor': 'end', fill: '@muted', class: 'mg-mono' }, g);
      return { ...r, y, ringBg, spinner, badge, mark, val };
    });
    // quiz pass-mark bar inside row 0
    const QX = 162;
    const QW = 178;
    el('rect', { x: QX, y: 110 + 28, width: QW, height: 3, rx: 1.5, fill: '@surface-2' }, list);
    const qBar = el('rect', { x: QX, y: 110 + 28, width: 0, height: 3, rx: 1.5, fill: '@accent' }, list);
    el('line', { x1: QX + (data.passMark / 100) * QW, y1: 135, x2: QX + (data.passMark / 100) * QW, y2: 143, stroke: '@ink', 'stroke-width': 1.2 }, list);
    const failNote = el('g', { opacity: 0 }, scene);
    el('rect', { x: 150, y: 274, width: 180, height: 26, rx: 13, fill: '@danger-soft' }, failNote);
    el('text', { x: 240, y: 291, 'font-size': 11, 'font-weight': 600, fill: '@danger', 'text-anchor': 'middle', text: trunc(labels.notMet, 28) }, failNote);

    // flying check tokens
    const tokens = rows.map(() => {
      const g = el('g', { opacity: 0 }, scene);
      el('circle', { r: 9, fill: '@positive' }, g);
      el('path', { d: 'M-4.5 0 l3 3 l6 -6', fill: 'none', stroke: '@surface', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      return g;
    });

    // ----- certificate
    const cert = el('g', { opacity: 0 }, scene);
    el('rect', { x: 52, y: 34, width: 376, height: 252, rx: 6, fill: '@surface' }, cert);
    const border1 = el('rect', { x: 62, y: 44, width: 356, height: 232, rx: 3, fill: 'none', stroke: '@accent', 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, cert);
    const border2 = el('rect', { x: 68, y: 50, width: 344, height: 220, rx: 2, fill: 'none', stroke: '@line', 'stroke-width': 1, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, cert);
    // corner ornaments
    const corners = [[62, 44, 1, 1], [418, 44, -1, 1], [62, 276, 1, -1], [418, 276, -1, -1]].map(([x, y, sx, sy]) =>
      el('path', { d: `M${x} ${y + sy * 18} L${x} ${y} L${x + sx * 18} ${y}`, fill: 'none', stroke: '@accent', 'stroke-width': 3, opacity: 0 }, cert),
    );
    const heading = el('text', { x: 240, y: 88, 'font-size': 10, 'letter-spacing': '0.18em', fill: '@muted', 'text-anchor': 'middle', text: trunc(labels.heading, 34).toUpperCase(), opacity: 0 }, cert);
    const awarded = el('text', { x: 240, y: 118, 'font-size': 10, fill: '@muted', 'text-anchor': 'middle', text: labels.awarded, opacity: 0 }, cert);
    const nameFull = trunc(data.learner, 24);
    const nameText = el('text', { x: 240, y: 152, 'font-size': 26, 'font-weight': 650, fill: '@ink', 'text-anchor': 'middle', 'letter-spacing': '-0.01em' }, cert);
    const caret = el('rect', { y: 132, width: 2, height: 24, fill: '@accent', opacity: 0 }, cert);
    const underline = el('line', { x1: 240, y1: 164, x2: 240, y2: 164, stroke: '@line', 'stroke-width': 1 }, cert);
    const course = el('text', { x: 240, y: 188, 'font-size': 12, 'font-weight': 600, fill: '@ink', 'text-anchor': 'middle', text: trunc(data.course, 40), opacity: 0 }, cert);
    const meta = el('text', { x: 92, y: 248, 'font-size': 9, fill: '@muted', class: 'mg-mono', opacity: 0 }, cert);
    el('tspan', { text: `${labels.issued} ` }, meta);
    el('tspan', { fill: '@ink', text: trunc(data.issued, 16) }, meta);
    el('tspan', { x: 92, dy: 13, text: `${fmt(data.score)}% · ${A} · ${fmt(data.hours)}h` }, meta);
    // seal
    const sealG = el('g', { opacity: 0 }, cert);
    const ribbons = [-1, 1].map((s) =>
      el('path', { d: `M${s * 6} 8 L${s * 14} 40 L${s * 8} 34 L${s * 2} 42 L${s * -2} 10 Z`, fill: s < 0 ? '@accent' : '@accent-2' }, sealG),
    );
    const star = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const r = k % 2 ? 24 : 28;
      star.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
    }
    const sealBody = el('g', {}, sealG);
    el('polygon', { points: star.join(' '), fill: '@accent' }, sealBody);
    el('circle', { r: 18, fill: 'none', stroke: '@surface', 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }, sealBody);
    el('path', { d: 'M-7 0 l5 5 l10 -10', fill: 'none', stroke: '@surface', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sealBody);
    const shock = el('circle', { r: 30, fill: 'none', stroke: '@accent', 'stroke-width': 2, opacity: 0 }, sealG);

    // flying tokens sit above the certificate
    tokens.forEach((tk) => scene.appendChild(tk));

    const rowValue = (r, p) => {
      if (r.label === labels.quiz) return `${fmt(lerp(0, data.score, p))}%`;
      if (r.label === labels.assignments) return `${Math.round(lerp(0, A, p))}/${A}`;
      return `${fmt(lerp(0, data.hours, p))}h`;
    };

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });

      // checklist resolution
      rows.forEach((r) => {
        const p = tween(t, r.at - 300, r.at + 500, ease.out);
        const resolved = seg(t, r.at + 450, r.at + 650);
        set(r.spinner, { opacity: p > 0 && resolved < 1 ? 1 : 0, transform: `rotate(${(t / 2.2) % 360} 144 ${r.y + 18})` });
        set(r.badge, { r: tween(t, r.at + 450, r.at + 750, ease.outBack) * 9 });
        set(r.mark, { 'stroke-dashoffset': 1 - tween(t, r.at + 600, r.at + 900, ease.out) });
        set(r.val, { text: rowValue(r, p), fill: resolved > 0 ? (r.ok ? '@positive' : '@danger') : '@muted' });
      });
      set(qBar, { width: (tween(t, rows[0].at - 300, rows[0].at + 500, ease.out) * data.score / 100) * QW, fill: t > rows[0].at + 450 ? (pass ? '@positive' : '@danger') : '@accent' });

      if (!pass) {
        set(failNote, { opacity: seg(t, T.r2 + 900, T.r2 + 1200), transform: `translate(0 ${(1 - tween(t, T.r2 + 900, T.r2 + 1300, ease.outBack)) * 12})` });
        set(list, { opacity: 1, transform: '' });
        set(cert, { opacity: 0 });
        tokens.forEach((tk) => set(tk, { opacity: 0 }));
        return;
      }

      // gather: checklist shrinks away, tokens fly to the seal
      const g = tween(t, T.gather, T.gather + 500, ease.in);
      set(list, { opacity: 1 - g, transform: `translate(${240 * g * 0.15} ${160 * g * 0.15}) scale(${1 - g * 0.15})` });
      tokens.forEach((tk, i) => {
        const start = T.gather + i * 120;
        const p = tween(t, start, start + 1100, ease.inOut);
        const from = [144, rows[i].y + 18];
        const pt = quad(from, [from[0] + 60, from[1] - 120 + i * 30], SEAL, p);
        const on = t > start && p < 1;
        set(tk, { transform: `translate(${pt.x} ${pt.y}) scale(${1 - p * 0.4})`, opacity: on ? 1 : 0 });
      });

      // certificate assembles
      const c = tween(t, T.cert, T.cert + 500, ease.outQuart);
      set(cert, { opacity: seg(t, T.cert, T.cert + 300), transform: `translate(${240 * (1 - (0.94 + c * 0.06))} ${160 * (1 - (0.94 + c * 0.06))}) scale(${0.94 + c * 0.06})` });
      set(border1, { 'stroke-dashoffset': 1 - tween(t, T.border[0], T.border[1], ease.inOut) });
      set(border2, { 'stroke-dashoffset': 1 - tween(t, T.border[0] + 200, T.border[1] + 200, ease.inOut) });
      corners.forEach((cn, i) => set(cn, { opacity: seg(t, T.border[1] - 200 + i * 60, T.border[1] + i * 60) }));
      set(heading, { opacity: seg(t, T.border[0] + 300, T.border[0] + 700) });
      set(awarded, { opacity: seg(t, T.border[0] + 500, T.border[0] + 900) });

      // name types in
      const chars = Math.round(seg(t, T.name[0], T.name[1]) * nameFull.length);
      const typed = nameFull.slice(0, chars);
      set(nameText, { text: typed });
      const halfW = (nameFull.length * 26 * 0.56) / 2;
      const caretX = 240 - halfW + (typed.length / Math.max(1, nameFull.length)) * halfW * 2;
      const typing = t >= T.name[0] && t < T.name[1] + 300;
      set(nameText, { 'text-anchor': 'start', x: 240 - halfW });
      set(caret, { x: caretX + 2, opacity: typing ? (Math.floor(t / 260) % 2 ? 0.2 : 1) : 0 });
      const ul = tween(t, T.name[1] - 200, T.name[1] + 300, ease.out);
      set(underline, { x1: 240 - 120 * ul, x2: 240 + 120 * ul });
      set(course, { opacity: seg(t, T.name[1], T.name[1] + 400) });
      set(meta, { opacity: seg(t, T.name[1] + 200, T.name[1] + 600) });

      // seal stamps
      const s = seg(t, T.seal, T.seal + 380);
      const sc = lerp(1.9, 1, ease.in(s));
      const rot = lerp(-40, 0, ease.out(s));
      set(sealG, { opacity: clamp(s * 3), transform: `translate(${SEAL[0]} ${SEAL[1]})` });
      set(sealBody, { transform: `rotate(${rot}) scale(${sc})` });
      const drop = tween(t, T.seal + 380, T.seal + 800, ease.outBack);
      ribbons.forEach((rb, i) => set(rb, { transform: `translate(0 ${-30 + drop * 30}) rotate(${(i ? 1 : -1) * (1 - drop) * 12})`, opacity: seg(t, T.seal + 340, T.seal + 420) }));
      const sh = seg(t, T.seal + 380, T.seal + 900);
      set(shock, { r: 28 + sh * 26, opacity: sh > 0 && sh < 1 ? (1 - sh) * 0.7 : 0 });
    }

    return { render };
  },
});
