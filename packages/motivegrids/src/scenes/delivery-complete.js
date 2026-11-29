/**
 * MG-12 · Logistics · Delivery Complete
 * The van pulls up, the courier walks the parcel to the door and sets it down,
 * the courier's phone captures proof of delivery (photo and/or signature), and
 * a Delivered receipt confirms recipient, address and time.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { ease, lerp, seg, tween, wave } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));

// phone screen geometry
const S = { x: 342, y: 46, w: 108, h: 236 };

export default defineScene({
  id: 'delivery-complete',
  title: 'Delivery Complete',
  industry: 'logistics',
  tier: 'paid',
  summary: 'A courier arrives, leaves the parcel, captures proof of delivery and confirms it.',
  description:
    'A delivery van pulls up and the courier carries the parcel to the doorstep. The courier app captures proof of delivery — a photo with a flash, a drawn signature, or both — and the screen resolves into a Delivered receipt with the recipient, address, and time.',
  tags: ['delivery', 'courier', 'proof of delivery', 'signature', 'photo', 'last mile', 'receipt', 'shipping'],
  duration: 7000,
  staticTime: 6800,
  viewBox: [480, 320],
  fields: [
    { key: 'recipient', label: 'Recipient', type: 'text', default: 'Maya Alvarez' },
    { key: 'address', label: 'Address', type: 'text', default: '18 Linden Ave' },
    { key: 'time', label: 'Delivered at', type: 'text', default: '2:47 PM' },
    {
      key: 'proof', label: 'Proof type', type: 'select', default: 'both',
      options: [
        { value: 'photo', label: 'Photo' },
        { value: 'signature', label: 'Signature' },
        { value: 'both', label: 'Photo + signature' },
      ],
    },
    { key: 'stop', label: 'Stop number', type: 'number', min: 1, max: 99, step: 1, default: 12 },
  ],
  labels: {
    stop: 'Stop',
    arriving: 'Arriving',
    photo: 'Photo',
    signature: 'Signature',
    signHere: 'Sign here',
    delivered: 'Delivered',
    proof: 'Proof',
  },
  describe: (d, l) =>
    `Courier delivers to ${d.recipient} at ${d.address}; proof captured (${d.proof}); ${l.delivered.toLowerCase()} at ${d.time}.`,

  build({ el, set, uid, defs, data, labels }) {
    const usePhoto = data.proof !== 'signature';
    const useSig = data.proof !== 'photo';
    const T = { vanE: 1500, walkS: 1800, walkE: 2900, drop: 3100, backE: 3700 };
    const photoS = 3400;
    const photoE = usePhoto ? photoS + 1000 : photoS;
    const sigS = photoE;
    const sigE = useSig ? sigS + 1200 : sigS;
    const receiptS = sigE + 150;
    const flashAt = photoS + 550;

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);

    // ---- house
    const house = el('g', {}, scene);
    el('rect', { x: 160, y: 96, width: 150, height: 168, fill: '@surface-2' }, house);
    el('path', { d: 'M150 100 L235 52 L320 100 Z', fill: '@line' }, house);
    el('rect', { x: 176, y: 124, width: 34, height: 30, rx: 2, fill: '@accent-soft', stroke: '@line', 'stroke-width': 2 }, house);
    el('rect', { x: 262, y: 124, width: 34, height: 30, rx: 2, fill: '@accent-soft', stroke: '@line', 'stroke-width': 2 }, house);
    el('rect', { x: 218, y: 178, width: 36, height: 86, rx: 2, fill: '@accent', opacity: 0.9 }, house);
    el('circle', { cx: 248, cy: 224, r: 2.2, fill: '@surface' }, house);
    el('text', { x: 236, y: 172, 'font-size': 8, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono', text: trunc(data.address, 16) }, house);
    el('rect', { x: 206, y: 264, width: 60, height: 8, fill: '@line' }, house);
    // ground
    el('rect', { x: 0, y: 272, width: 480, height: 48, fill: '@surface-2', opacity: 0.6 }, scene);
    el('line', { x1: 0, y1: 272, x2: 480, y2: 272, stroke: '@line', 'stroke-width': 2 }, scene);
    const dash = el('line', { x1: 0, y1: 300, x2: 480, y2: 300, stroke: '@line', 'stroke-width': 2, 'stroke-dasharray': '14 12' }, scene);

    // ---- van
    const van = el('g', {}, scene);
    el('path', { d: 'M0 226 L80 226 L80 232 L104 232 L118 254 L118 284 L0 284 Z', fill: '@surface', stroke: '@ink', 'stroke-width': 2, 'stroke-linejoin': 'round' }, van);
    el('path', { d: 'M86 238 L102 238 L112 254 L86 254 Z', fill: '@accent-soft', stroke: '@ink', 'stroke-width': 1.5 }, van);
    el('rect', { x: 8, y: 244, width: 60, height: 6, rx: 3, fill: '@accent-2' }, van);
    const vanWheels = [24, 92].map((cx) => {
      const g = el('g', {}, van);
      el('circle', { cx, cy: 286, r: 10, fill: '@ink' }, g);
      el('circle', { cx, cy: 286, r: 3.5, fill: '@surface' }, g);
      el('line', { x1: cx, y1: 278, x2: cx, y2: 282, stroke: '@surface', 'stroke-width': 1.5 }, g);
      return { g, cx };
    });

    // ---- courier
    const courier = el('g', {}, scene);
    const legA = el('line', { x1: 0, y1: 0, x2: 0, y2: 22, stroke: '@ink', 'stroke-width': 4, 'stroke-linecap': 'round' }, courier);
    const legB = el('line', { x1: 0, y1: 0, x2: 0, y2: 22, stroke: '@ink', 'stroke-width': 4, 'stroke-linecap': 'round' }, courier);
    el('rect', { x: -8, y: -30, width: 16, height: 32, rx: 6, fill: '@accent-2' }, courier);
    el('circle', { cx: 0, cy: -38, r: 7, fill: '@ink' }, courier);
    el('path', { d: 'M-8 -42 L8 -42 L10 -38 L-6 -38 Z', fill: '@accent-2' }, courier);
    const arm = el('line', { x1: 2, y1: -24, x2: 14, y2: -14, stroke: '@ink', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, courier);

    // ---- parcel (separate object: carried, then set on the step)
    const parcel = el('g', {}, scene);
    el('rect', { x: -11, y: -9, width: 22, height: 18, rx: 2, fill: '@warning' }, parcel);
    el('rect', { x: -2.5, y: -9, width: 5, height: 18, fill: '@surface', opacity: 0.6 }, parcel);

    // scene flash (camera)
    const flash = el('rect', { x: 150, y: 150, width: 180, height: 130, fill: '@surface', opacity: 0 }, scene);

    // ---- phone
    const phone = el('g', {}, scene);
    el('rect', { x: 334, y: 28, width: 124, height: 272, rx: 20, fill: '@ink' }, phone);
    el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, rx: 14, fill: '@surface' }, phone);
    el('rect', { x: 380, y: 34, width: 32, height: 6, rx: 3, fill: '@ink' }, phone);
    const clipId = uid('screen');
    const clip = el('clipPath', { id: clipId }, defs);
    el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, rx: 14 }, clip);
    const screen = el('g', { 'clip-path': `url(#${clipId})` }, phone);
    const cx = S.x + S.w / 2;

    // screen 1: stop card
    const s1 = el('g', {}, screen);
    el('text', { x: S.x + 10, y: S.y + 14, 'font-size': 8.5, fill: '@muted', class: 'mg-mono', text: `${labels.stop} ${Math.round(data.stop)}` }, s1);
    el('rect', { x: S.x + 8, y: S.y + 24, width: S.w - 16, height: 82, rx: 8, fill: '@surface-2' }, s1);
    el('path', { d: `M${S.x + 18} ${S.y + 90} Q ${S.x + 40} ${S.y + 40} ${S.x + 70} ${S.y + 60} T ${S.x + 92} ${S.y + 38}`, fill: 'none', stroke: '@accent', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, s1);
    const pin = el('circle', { cx: S.x + 92, cy: S.y + 38, r: 4.5, fill: '@accent-2' }, s1);
    el('text', { x: S.x + 10, y: S.y + 126, 'font-size': 10.5, 'font-weight': 650, fill: '@ink', text: trunc(data.recipient, 17) }, s1);
    el('text', { x: S.x + 10, y: S.y + 140, 'font-size': 9, fill: '@muted', text: trunc(data.address, 19) }, s1);
    const s1Status = el('g', { transform: `translate(${S.x + 10} ${S.y + 152})` }, s1);
    el('rect', { width: 64, height: 20, rx: 10, fill: '@accent-soft' }, s1Status);
    const s1Dot = el('circle', { cx: 10, cy: 10, r: 3, fill: '@accent' }, s1Status);
    el('text', { x: 18, y: 13.5, 'font-size': 9, 'font-weight': 600, fill: '@ink', text: labels.arriving }, s1Status);

    // screen 2: camera
    const s2 = el('g', {}, screen);
    el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, fill: '@ink' }, s2);
    el('rect', { x: S.x + 8, y: S.y + 30, width: S.w - 16, height: 120, rx: 4, fill: '@surface-2' }, s2);
    el('rect', { x: cx - 18, y: S.y + 74, width: 36, height: 76, fill: '@accent', opacity: 0.85 }, s2);
    el('rect', { x: cx - 26, y: S.y + 146, width: 52, height: 6, fill: '@line' }, s2);
    const camParcel = el('rect', { x: cx - 12, y: S.y + 128, width: 24, height: 18, rx: 2, fill: '@warning' }, s2);
    const brackets = el('g', {}, s2);
    for (const [bx, by, sx, sy] of [[-1, -1, 1, 1], [1, -1, -1, 1], [-1, 1, 1, -1], [1, 1, -1, -1]]) {
      const x = cx + bx * 26;
      const y = S.y + 137 + by * 20;
      el('path', { d: `M${x} ${y + sy * 8} L${x} ${y} L${x + sx * 8} ${y}`, fill: 'none', stroke: '@surface', 'stroke-width': 2 }, brackets);
    }
    el('text', { x: cx, y: S.y + 18, 'font-size': 9, fill: '@surface', 'text-anchor': 'middle', text: labels.photo }, s2);
    const shutter = el('circle', { cx, cy: S.y + 196, r: 14, fill: '@surface', stroke: '@muted', 'stroke-width': 3 }, s2);
    const screenFlash = el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, fill: '@surface', opacity: 0 }, s2);

    // screen 3: signature
    const s3 = el('g', {}, screen);
    el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, fill: '@surface' }, s3);
    el('text', { x: S.x + 10, y: S.y + 18, 'font-size': 10, 'font-weight': 650, fill: '@ink', text: labels.signature }, s3);
    el('text', { x: S.x + 10, y: S.y + 32, 'font-size': 8.5, fill: '@muted', text: trunc(data.recipient, 20) }, s3);
    el('rect', { x: S.x + 8, y: S.y + 48, width: S.w - 16, height: 110, rx: 8, fill: '@surface-2' }, s3);
    el('line', { x1: S.x + 18, y1: S.y + 132, x2: S.x + S.w - 18, y2: S.y + 132, stroke: '@line', 'stroke-dasharray': '3 3' }, s3);
    el('text', { x: S.x + 18, y: S.y + 146, 'font-size': 7.5, fill: '@muted', text: labels.signHere }, s3);
    const sig = el('path', {
      d: `M${S.x + 20} ${S.y + 120} C ${S.x + 26} ${S.y + 80} ${S.x + 34} ${S.y + 80} ${S.x + 32} ${S.y + 116} C ${S.x + 30} ${S.y + 130} ${S.x + 44} ${S.y + 96} ${S.x + 50} ${S.y + 104} C ${S.x + 56} ${S.y + 112} ${S.x + 58} ${S.y + 118} ${S.x + 66} ${S.y + 100} C ${S.x + 72} ${S.y + 86} ${S.x + 76} ${S.y + 124} ${S.x + 88} ${S.y + 108} L ${S.x + 94} ${S.y + 102}`,
      pathLength: 1, fill: 'none', stroke: '@ink', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '0 1',
    }, s3);
    const pen = el('circle', { r: 3, fill: '@accent' }, s3);

    // screen 4: receipt
    const s4 = el('g', {}, screen);
    el('rect', { x: S.x, y: S.y - 8, width: S.w, height: S.h + 14, fill: '@surface' }, s4);
    const badge = el('g', { transform: `translate(${cx} ${S.y + 40})` }, s4);
    el('circle', { r: 20, fill: '@positive' }, badge);
    const tick = el('path', { d: 'M-8 0 L-2 6 L9 -6', pathLength: 1, fill: 'none', stroke: '@surface', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '0 1' }, badge);
    const rings = el('circle', { cx, cy: S.y + 40, r: 20, fill: 'none', stroke: '@positive', 'stroke-width': 2, opacity: 0 }, s4);
    el('text', { x: cx, y: S.y + 84, 'font-size': 13, 'font-weight': 700, fill: '@ink', 'text-anchor': 'middle', text: labels.delivered }, s4);
    el('text', { x: cx, y: S.y + 98, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono', text: trunc(data.time, 14) }, s4);
    const rows = [
      [trunc(data.recipient, 18), '@ink', 650],
      [trunc(data.address, 19), '@muted', 400],
    ].map(([txt, fill, w], i) => el('text', { x: S.x + 12, y: S.y + 126 + i * 15, 'font-size': 9.5, 'font-weight': w, fill, text: txt }, s4));
    el('line', { x1: S.x + 12, y1: S.y + 152, x2: S.x + S.w - 12, y2: S.y + 152, stroke: '@line' }, s4);
    el('text', { x: S.x + 12, y: S.y + 168, 'font-size': 8, fill: '@muted', text: labels.proof }, s4);
    const proofs = [usePhoto && labels.photo, useSig && labels.signature].filter(Boolean).map((p, i) => {
      const g = el('g', { transform: `translate(${S.x + 12} ${S.y + 176 + i * 22})` }, s4);
      el('rect', { width: S.w - 24, height: 18, rx: 9, fill: '@positive-soft' }, g);
      el('path', { d: 'M8 9 L11 12 L16 6', fill: 'none', stroke: '@positive', 'stroke-width': 2, 'stroke-linecap': 'round' }, g);
      el('text', { x: 22, y: 12.5, 'font-size': 8.5, 'font-weight': 600, fill: '@ink', text: p }, g);
      return g;
    });

    const courierX = (t) => {
      if (t < T.walkS) return 104;
      if (t < T.walkE) return lerp(104, 210, tween(t, T.walkS, T.walkE, ease.inOut));
      if (t < T.drop + 200) return 210;
      return lerp(210, 172, tween(t, T.drop + 200, T.backE, ease.inOut));
    };

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });

      // van drive-in
      const vp = tween(t, 0, T.vanE, ease.outQuart);
      const vanX = lerp(-150, 0, vp);
      set(van, { transform: `translate(${vanX} 0)` });
      vanWheels.forEach(({ g, cx: wx }) => set(g, { transform: `rotate(${vanX * 3.2} ${wx} 286)` }));
      set(dash, { 'stroke-dashoffset': -vanX * 0.4 });

      // courier
      const x = courierX(t);
      const walking = (t > T.walkS && t < T.walkE) || (t > T.drop + 200 && t < T.backE);
      const swing = walking ? Math.sin(t / 85) * 22 : 0;
      const bounce = walking ? Math.abs(Math.sin(t / 85)) * -2 : 0;
      const dir = t > T.drop + 200 ? -1 : 1;
      set(courier, { transform: `translate(${x} ${250 + bounce}) scale(${dir} 1)`, opacity: seg(t, T.vanE + 100, T.walkS) });
      set(legA, { transform: `rotate(${swing})` });
      set(legB, { transform: `rotate(${-swing})` });
      const bend = tween(t, T.walkE + 50, T.drop, ease.inOut) * (1 - tween(t, T.drop + 50, T.drop + 300, ease.out));
      set(arm, { x2: 14, y2: -14 + bend * 10 });

      // parcel: in hands, then lowered onto the step
      let px = x + 16;
      let py = 236 + bounce + bend * 14;
      if (t >= T.drop) {
        px = 226;
        py = 255;
      }
      set(parcel, { transform: `translate(${px} ${py})`, opacity: seg(t, T.vanE + 100, T.walkS) });

      // phone screens
      const ph = tween(t, 200, 800, ease.outQuart);
      set(phone, { transform: `translate(${(1 - ph) * 40} 0)`, opacity: seg(t, 200, 600) });
      const show = (g, a, b) => set(g, { opacity: t >= a && t < b ? 1 : 0, transform: `translate(${(1 - tween(t, a, a + 260, ease.outQuart)) * 20} 0)` });
      show(s1, -1, photoS);
      show(s2, photoS, usePhoto ? photoE : photoS);
      show(s3, sigS, useSig ? sigE : sigS);
      show(s4, receiptS, Infinity);
      if (!usePhoto) set(s2, { opacity: 0 });
      if (!useSig) set(s3, { opacity: 0 });
      set(pin, { r: 4.5 + wave(t, 900) * 2 });
      set(s1Dot, { opacity: 0.4 + wave(t, 700) * 0.6 });

      // camera: brackets focus, shutter press, flash
      const focus = tween(t, photoS, flashAt - 80, ease.out);
      set(brackets, { transform: `translate(${cx} ${S.y + 137}) scale(${1.25 - focus * 0.25}) translate(${-cx} ${-(S.y + 137)})` });
      set(shutter, { r: t > flashAt - 120 && t < flashAt + 80 ? 11 : 14 });
      const fl = usePhoto ? Math.max(0, 1 - Math.abs(t - flashAt) / 160) : 0;
      set(screenFlash, { opacity: fl });
      set(flash, { opacity: fl * 0.7 });
      set(camParcel, { opacity: 1 });

      // signature drawing
      const sp = tween(t, sigS + 200, sigE - 150, ease.inOut);
      set(sig, { 'stroke-dasharray': `${sp} 1` });
      try {
        const len = sig.getTotalLength ? sig.getTotalLength() : 0;
        if (len) {
          const pt = sig.getPointAtLength(sp * len);
          set(pen, { cx: pt.x, cy: pt.y, opacity: useSig && sp > 0 && sp < 1 ? 1 : 0 });
        } else set(pen, { opacity: 0 });
      } catch {
        set(pen, { opacity: 0 });
      }

      // receipt
      const bp = tween(t, receiptS + 50, receiptS + 500, ease.outBack);
      set(badge, { transform: `translate(${cx} ${S.y + 40}) scale(${Math.max(0.01, bp)})` });
      set(tick, { 'stroke-dasharray': `${tween(t, receiptS + 300, receiptS + 650, ease.out)} 1` });
      const rr = seg(t, receiptS + 300, receiptS + 1100);
      set(rings, { r: 20 + rr * 16, opacity: t > receiptS + 300 ? (1 - rr) * 0.6 : 0 });
      rows.forEach((r, i) => set(r, { opacity: seg(t, receiptS + 400 + i * 120, receiptS + 650 + i * 120) }));
      proofs.forEach((g, i) => set(g, { opacity: seg(t, receiptS + 650 + i * 150, receiptS + 900 + i * 150) }));
    }

    return { render };
  },
});
