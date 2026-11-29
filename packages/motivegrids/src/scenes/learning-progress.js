/**
 * MG-07 · Education · Learning Progress
 * A learner token hops along a winding lesson path. Each lesson's connector
 * fills, its node pops and a checkmark draws; the overall progress ring, XP
 * counter and streak advance in step with every completed lesson.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, seg, tween, wave } from '../anim.js';

const trunc = (s, n) => {
  const v = String(s ?? '');
  return v.length > n ? v.slice(0, n - 1) + '…' : v;
};
const initials = (name) =>
  String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || '?';

export default defineScene({
  id: 'learning-progress',
  title: 'Learning Progress',
  industry: 'education',
  tier: 'paid',
  summary: 'Lessons complete one by one and overall course progress advances.',
  description:
    'A winding lesson path with one node per lesson. The learner token moves forward, each connector fills, nodes pop with a drawn checkmark, and the progress ring, XP total and streak update with every lesson completed. Lessons already done are shown as complete from the first frame.',
  tags: ['lms', 'course', 'lessons', 'progress', 'xp', 'streak', 'gamification'],
  duration: 6400,
  staticTime: 6100,
  viewBox: [480, 320],
  fields: [
    { key: 'course', label: 'Course name', type: 'text', default: 'Intro to Data Design' },
    { key: 'learner', label: 'Learner name', type: 'text', default: 'Sam Rivera' },
    { key: 'lessons', label: 'Total lessons', type: 'number', min: 3, max: 10, step: 1, default: 8 },
    { key: 'startCompleted', label: 'Already completed', type: 'number', min: 0, max: 10, step: 1, default: 2 },
    { key: 'completed', label: 'Completed at end', type: 'number', min: 0, max: 10, step: 1, default: 6 },
    { key: 'xpPerLesson', label: 'XP per lesson', type: 'number', min: 0, max: 500, step: 5, default: 40, unit: 'XP' },
    { key: 'streak', label: 'Streak before', type: 'number', min: 0, max: 365, step: 1, default: 4, unit: 'days' },
  ],
  labels: {
    complete: 'complete',
    lesson: 'Lesson',
    of: 'of',
    xp: 'XP',
    streak: 'day streak',
    next: 'Next',
  },
  describe: (d, l) => {
    const n = Math.round(d.lessons);
    const end = clamp(Math.round(d.completed), 0, n);
    return `${d.learner} completes lessons in "${d.course}": ${end} ${l.of} ${n} done (${Math.round((end / n) * 100)}% ${l.complete}).`;
  },

  build({ el, set, data, labels }) {
    const N = Math.round(data.lessons);
    const end = clamp(Math.round(data.completed), 0, N);
    const start = clamp(Math.round(data.startCompleted), 0, end);
    const steps = end - start;
    const T0 = 900;
    const T1 = 5200;
    const per = steps > 0 ? (T1 - T0) / steps : 0;
    // completion time of lesson index i (0-based); null when not completed in this run
    const doneAt = (i) => (i < start ? -1 : i < end ? T0 + (i - start + 1) * per : null);

    // node positions along a gentle S-curve
    const pts = Array.from({ length: N }, (_, i) => {
      const p = N === 1 ? 0 : i / (N - 1);
      return [36 + p * 248, 190 + Math.sin(p * Math.PI * 1.6 + 0.4) * 56];
    });
    const segLen = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // header
    el('text', { x: 24, y: 40, 'font-size': 15, 'font-weight': 650, fill: '@ink', text: trunc(data.course, 30) }, scene);
    el('text', { x: 24, y: 58, 'font-size': 10, fill: '@muted', text: trunc(data.learner, 30) }, scene);

    // path connectors
    const connectors = segLen.map((_, i) => {
      const [a, b] = [pts[i], pts[i + 1]];
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '@line', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '1 7' }, scene);
      return el('line', { x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: '@accent', 'stroke-width': 4, 'stroke-linecap': 'round' }, scene);
    });

    // nodes
    const nodes = pts.map(([x, y], i) => {
      const g = el('g', { transform: `translate(${x} ${y})` }, scene);
      const halo = el('circle', { r: 13, fill: 'none', stroke: '@accent', 'stroke-width': 2, opacity: 0 }, g);
      const base = el('circle', { r: 11, fill: '@surface', stroke: '@line', 'stroke-width': 2 }, g);
      const fill = el('circle', { r: 0, fill: '@accent' }, g);
      const num = el('text', { y: 3.5, 'font-size': 10, 'font-weight': 600, fill: '@muted', 'text-anchor': 'middle', text: i + 1 }, g);
      const check = el('path', { d: 'M-4.5 0 l3 3 l6 -6', fill: 'none', stroke: '@surface', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, g);
      const xp = el('text', { y: -20, 'font-size': 9, 'font-weight': 700, fill: '@accent', 'text-anchor': 'middle', opacity: 0, text: `+${fmt(data.xpPerLesson)}` }, g);
      return { g, halo, base, fill, num, check, xp };
    });
    const nextTag = el('g', { opacity: 0 }, scene);
    el('rect', { x: -18, y: 16, width: 36, height: 15, rx: 7.5, fill: '@accent-soft' }, nextTag);
    el('text', { y: 26.5, 'font-size': 8.5, 'font-weight': 600, fill: '@accent', 'text-anchor': 'middle', text: trunc(labels.next, 6) }, nextTag);

    // learner token
    const token = el('g', {}, scene);
    el('path', { d: 'M0 0 L-5 -8 L5 -8 Z', fill: '@ink' }, token);
    el('circle', { cy: -18, r: 11, fill: '@ink' }, token);
    el('text', { y: -14.5, 'font-size': 9, 'font-weight': 700, fill: '@surface', 'text-anchor': 'middle', text: initials(data.learner) }, token);

    // progress panel
    const panel = el('g', {}, scene);
    el('rect', { x: 316, y: 76, width: 144, height: 216, rx: 14, fill: '@surface', stroke: '@line' }, panel);
    const CX = 388;
    const CY = 140;
    el('circle', { cx: CX, cy: CY, r: 40, fill: 'none', stroke: '@surface-2', 'stroke-width': 10 }, panel);
    const ring = el('circle', { cx: CX, cy: CY, r: 40, fill: 'none', stroke: '@accent', 'stroke-width': 10, 'stroke-linecap': 'round', transform: `rotate(-90 ${CX} ${CY})`, pathLength: 100, 'stroke-dasharray': '100 100' }, panel);
    const pctText = el('text', { x: CX, y: CY + 4, 'text-anchor': 'middle', fill: '@ink' }, panel);
    const pctNum = el('tspan', { 'font-size': 22, 'font-weight': 700 }, pctText);
    el('tspan', { 'font-size': 11, 'font-weight': 600, dx: 1, text: '%' }, pctText);
    el('text', { x: CX, y: CY + 18, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', text: labels.complete }, panel);
    const lessonText = el('text', { x: CX, y: 204, 'font-size': 10, fill: '@muted', 'text-anchor': 'middle' }, panel);
    el('tspan', { text: `${labels.lesson} ` }, lessonText);
    const lessonNum = el('tspan', { 'font-weight': 700, fill: '@ink' }, lessonText);
    el('tspan', { text: ` ${labels.of} ${N}` }, lessonText);
    el('line', { x1: 330, y1: 222, x2: 446, y2: 222, stroke: '@line' }, panel);
    // XP
    const xpText = el('text', { x: 332, y: 248, fill: '@ink' }, panel);
    const xpNum = el('tspan', { 'font-size': 15, 'font-weight': 700 }, xpText);
    el('tspan', { 'font-size': 9, fill: '@muted', dx: 3, text: labels.xp }, xpText);
    // streak
    const flame = el('path', { d: 'M0 0 C -6 -2 -7 -9 -3 -14 C -3 -9 0 -9 0 -12 C 4 -9 6 -4 4 -1 C 3 0 1 0.5 0 0 Z', fill: '@accent-2', transform: 'translate(338 276)' }, panel);
    const streakText = el('text', { x: 348, y: 275, fill: '@ink' }, panel);
    const streakNum = el('tspan', { 'font-size': 13, 'font-weight': 700 }, streakText);
    el('tspan', { 'font-size': 9, fill: '@muted', dx: 3, text: labels.streak }, streakText);

    function completedAt(t) {
      let c = start;
      for (let i = start; i < end; i++) if (t >= doneAt(i)) c = i + 1;
      return c;
    }

    function render(t) {
      set(scene, { opacity: tween(t, 0, 500, ease.out) });
      set(panel, { opacity: seg(t, 150, 600), transform: `translate(${(1 - tween(t, 150, 800, ease.outQuart)) * 24} 0)` });

      // smooth "progress" in lesson units, used by the ring and the token
      let prog = start;
      if (steps > 0) prog = start + clamp((t - T0) / per, 0, steps);
      const easedLesson = (k) => {
        const whole = Math.floor(k);
        return whole + ease.inOut(k - whole);
      };
      const lp = steps > 0 ? Math.min(easedLesson(prog), end) : start;

      connectors.forEach((c, i) => {
        // connector i links node i → i+1; it fills while lesson i+2 (index i+1) is being completed
        const f = clamp(lp - i - 1);
        const [a, b] = [pts[i], pts[i + 1]];
        set(c, { x2: lerp(a[0], b[0], f), y2: lerp(a[1], b[1], f), opacity: f > 0 ? 1 : 0 });
      });

      const count = completedAt(t);
      nodes.forEach((n, i) => {
        const at = doneAt(i);
        const p = at === -1 ? 1 : at == null ? 0 : tween(t, at - 120, at + 260, ease.outBack);
        set(n.fill, { r: Math.max(0, clamp(p, 0, 1.25)) * 11 });
        const started = at === -1 || (at != null && t >= at - 120);
        set(n.base, { stroke: started ? '@accent' : '@line' });
        set(n.num, { opacity: 1 - clamp(p * 2) });
        set(n.check, { 'stroke-dashoffset': at === -1 ? 0 : at == null ? 1 : 1 - tween(t, at + 60, at + 360, ease.out) });
        const h = at > 0 ? seg(t, at, at + 600) : 0;
        set(n.halo, { r: 12 + h * 12, opacity: h > 0 && h < 1 ? (1 - h) * 0.8 : 0 });
        const xpP = at > 0 ? seg(t, at, at + 900) : 0;
        set(n.xp, { opacity: xpP > 0 && xpP < 1 ? Math.sin(xpP * Math.PI) : 0, transform: `translate(0 ${-xpP * 10})` });
      });

      // token position: on node `lp` (fractional between nodes)
      const tokenIdx = clamp(lp - 1, 0, N - 1);
      const i0 = Math.min(Math.floor(tokenIdx), N - 1);
      const i1 = Math.min(i0 + 1, N - 1);
      const f = tokenIdx - i0;
      const tx = lerp(pts[i0][0], pts[i1][0], f);
      const ty = lerp(pts[i0][1], pts[i1][1], f);
      const hop = Math.sin(f * Math.PI) * 14;
      set(token, { transform: `translate(${tx} ${ty - 14 - hop + wave(t, 1400) * -2})`, opacity: seg(t, 300, 700) });

      // next lesson tag
      const nextI = end < N ? end : -1;
      if (nextI >= 0) {
        set(nextTag, { transform: `translate(${pts[nextI][0]} ${pts[nextI][1]})`, opacity: seg(t, T1, T1 + 400) });
        set(nodes[nextI].base, { stroke: t > T1 ? '@accent' : '@line', 'stroke-dasharray': t > T1 ? '3 3' : 'none' });
      }

      // panel values
      const pct = (lp / N) * 100;
      set(ring, { 'stroke-dasharray': `${Math.max(0.01, pct)} 100` });
      set(pctNum, { text: fmt(pct) });
      set(lessonNum, { text: Math.min(count + 1, N) });
      set(xpNum, { text: fmt(count * data.xpPerLesson) });
      const streakBump = steps > 0 ? seg(t, T1 - 100, T1 + 300) : 0;
      set(streakNum, { text: fmt(data.streak + (streakBump > 0 ? 1 : 0)) });
      const fl = 1 + Math.sin(streakBump * Math.PI) * 0.35;
      set(flame, { transform: `translate(338 276) scale(${fl})` });
    }

    return { render };
  },
});
