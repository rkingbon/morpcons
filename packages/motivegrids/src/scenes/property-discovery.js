/**
 * MG-03 · Real Estate · Property Discovery
 * An address is typed into search, the map glides and zooms toward it, a pin
 * drops with a bounce, and a listing card assembles: the house illustration
 * builds, then price, beds, baths and floor area reveal in sequence.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { clamp, ease, fmt, lerp, rand, seg, tween } from '../anim.js';

const trunc = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + '…' : String(s));
const CURRENCIES = { USD: '$', EUR: '€', GBP: '£', PHP: '₱', AUD: 'A$', CAD: 'C$' };

export default defineScene({
  id: 'property-discovery',
  title: 'Property Discovery',
  industry: 'real-estate',
  tier: 'paid',
  summary: 'A property is located on the map and its listing details emerge.',
  description:
    'A search for an address pans and zooms a stylised city map to the property. A pin drops with a soft bounce and pulses, and a listing card builds beside it: the home illustration assembles, the asking price counts up, then beds, baths and floor area appear one after another.',
  tags: ['map', 'listing', 'search', 'property', 'pin', 'location', 'marketplace'],
  duration: 6200,
  staticTime: 5800,
  viewBox: [480, 320],
  fields: [
    { key: 'address', label: 'Address', type: 'text', default: '24 Harbor Lane' },
    { key: 'price', label: 'Price', type: 'number', min: 0, max: 100000000, step: 1000, default: 685000 },
    {
      key: 'currency', label: 'Currency', type: 'select', default: 'USD',
      options: Object.keys(CURRENCIES).map((c) => ({ value: c, label: `${c} (${CURRENCIES[c]})` })),
    },
    { key: 'beds', label: 'Bedrooms', type: 'number', min: 0, max: 20, step: 1, default: 3 },
    { key: 'baths', label: 'Bathrooms', type: 'number', min: 0, max: 20, step: 0.5, default: 2 },
    { key: 'area', label: 'Floor area', type: 'number', min: 0, max: 100000, step: 1, default: 1840 },
    { key: 'areaUnit', label: 'Area unit', type: 'select', default: 'sq ft', options: [{ value: 'sq ft', label: 'sq ft' }, { value: 'm²', label: 'm²' }] },
  ],
  labels: {
    search: 'Search homes',
    beds: 'beds',
    baths: 'baths',
    status: 'For sale',
  },
  describe: (d, l) =>
    `Map search finds ${d.address}: ${l.status.toLowerCase()} at ${CURRENCIES[d.currency] || ''}${fmt(d.price)}, ` +
    `${d.beds} ${l.beds}, ${d.baths} ${l.baths}, ${fmt(d.area)} ${d.areaUnit}.`,

  build({ el, set, defs, uid, data, labels }) {
    const sym = CURRENCIES[data.currency] || '';
    const T = { type0: 300, type1: 1400, zoom0: 1100, zoom1: 2500, pin: 2300, card: 2900 };
    const P = { x: 318, y: 168 }; // property location in map coordinates
    const S = { x: 350, y: 196 }; // where the property ends up on screen
    const ZOOM = 1.45;

    const mapClip = uid('map');
    el('rect', { x: 0, y: 0, width: 480, height: 320, rx: 0 }, el('clipPath', { id: mapClip }, defs));
    const photoClip = uid('photo');
    el('rect', { x: 32, y: 66, width: 168, height: 92, rx: 8 }, el('clipPath', { id: photoClip }, defs));

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@surface-2' }, scene);

    // ---- map (in its own coordinate space; transformed for pan/zoom)
    const mapWrap = el('g', { 'clip-path': `url(#${mapClip})` }, scene);
    const map = el('g', {}, mapWrap);
    el('rect', { x: -200, y: -200, width: 880, height: 720, fill: '@surface-2' }, map);
    el('path', { d: 'M-200 250 C 0 220 120 300 260 270 S 520 230 700 260 L700 330 C 520 300 300 350 180 330 S -40 300 -200 320 Z', fill: '@accent-soft' }, map);
    el('rect', { x: 60, y: 40, width: 90, height: 70, rx: 10, fill: '@positive-soft' }, map);
    for (let k = 0; k < 7; k++) el('circle', { cx: 74 + (k % 4) * 20, cy: 58 + Math.floor(k / 4) * 28 + (k % 2) * 6, r: 6, fill: '@positive', opacity: 0.35 }, map);
    // blocks
    const cols = [-120, -40, 40, 120, 200, 280, 360, 440, 520];
    const rows = [-120, -40, 120, 190];
    cols.forEach((x, ci) => rows.forEach((y, ri) => {
      if (x >= 40 && x <= 120 && y === -40) return;
      el('rect', { x: x + 6, y: y + 6, width: 62, height: ri === 2 ? 56 : 62, rx: 5, fill: '@surface', opacity: 0.85 - rand(ci * 7 + ri, 4) * 0.25 }, map);
      const r = rand(ci * 7 + ri, 9);
      el('rect', { x: x + 12, y: y + 12, width: 18 + r * 14, height: 20, rx: 2, fill: '@surface-2', opacity: 0.9 }, map);
      el('rect', { x: x + 40 - r * 6, y: y + 38, width: 20 + r * 6, height: ri === 2 ? 16 : 22, rx: 2, fill: '@surface-2', opacity: 0.9 }, map);
    }));
    // streets
    for (const x of cols) el('line', { x1: x, y1: -200, x2: x, y2: 520, stroke: '@bg', 'stroke-width': 6 }, map);
    for (const y of [...rows, 260]) el('line', { x1: -200, y1: y, x2: 700, y2: y, stroke: '@bg', 'stroke-width': 6 }, map);
    el('path', { d: 'M-200 40 L 700 -60', stroke: '@bg', 'stroke-width': 10 }, map);
    el('path', { d: 'M-200 40 L 700 -60', stroke: '@line', 'stroke-width': 1, 'stroke-dasharray': '6 6' }, map);
    // highlighted parcel
    const parcel = el('rect', { x: P.x - 32, y: P.y - 26, width: 64, height: 50, rx: 5, fill: '@accent', opacity: 0 }, map);
    // nearby other listings (dots)
    const others = [[110, 140], [214, 70], [450, 150], [380, 70], [180, 210], [460, 220]].map(([x, y]) =>
      el('circle', { cx: x, cy: y, r: 4, fill: '@muted', stroke: '@surface', 'stroke-width': 1.5, opacity: 0 }, map));

    // ---- pin (screen space so it doesn't scale)
    const pinShadow = el('ellipse', { cx: S.x, cy: S.y, rx: 9, ry: 3, fill: '@ink', opacity: 0 }, scene);
    const pulse = el('circle', { cx: S.x, cy: S.y, r: 10, fill: 'none', stroke: '@accent', 'stroke-width': 2, opacity: 0 }, scene);
    const pin = el('g', {}, scene);
    el('path', { d: 'M0 0 C -4 -8 -13 -14 -13 -24 A 13 13 0 1 1 13 -24 C 13 -14 4 -8 0 0 Z', fill: '@accent', stroke: '@surface', 'stroke-width': 2 }, pin);
    el('path', { d: 'M-6 -23 L0 -29 L6 -23 L6 -17 L-6 -17 Z', fill: '@surface' }, pin);

    // ---- search bar
    const search = el('g', {}, scene);
    el('rect', { x: 24, y: 18, width: 250, height: 34, rx: 17, fill: '@surface', stroke: '@line' }, search);
    el('circle', { cx: 44, cy: 34, r: 6, fill: 'none', stroke: '@muted', 'stroke-width': 2 }, search);
    el('line', { x1: 48.5, y1: 38.5, x2: 53, y2: 43, stroke: '@muted', 'stroke-width': 2, 'stroke-linecap': 'round' }, search);
    const query = el('text', { x: 62, y: 39, 'font-size': 12, fill: '@ink' }, search);
    const caret = el('rect', { y: 27, width: 1.5, height: 15, fill: '@accent' }, search);
    const address = trunc(data.address, 30);

    // ---- listing card
    const card = el('g', {}, scene);
    el('rect', { x: 22, y: 60, width: 188, height: 242, rx: 14, fill: '@surface', stroke: '@line' }, card);
    const photo = el('g', { 'clip-path': `url(#${photoClip})` }, card);
    el('rect', { x: 32, y: 66, width: 168, height: 92, fill: '@accent-soft' }, photo);
    const sun = el('circle', { cx: 176, cy: 88, r: 10, fill: '@warning', opacity: 0.8 }, photo);
    el('rect', { x: 32, y: 140, width: 168, height: 20, fill: '@positive-soft' }, photo);
    const tree = el('g', {}, photo);
    el('rect', { x: 59, y: 118, width: 4, height: 24, fill: '@ink', opacity: 0.6 }, tree);
    el('circle', { cx: 61, cy: 114, r: 12, fill: '@positive', opacity: 0.8 }, tree);
    const houseBody = el('rect', { x: 92, y: 108, width: 72, height: 36, fill: '@surface' }, photo);
    const roof = el('path', { d: 'M84 110 L128 82 L172 110 Z', fill: '@accent-2' }, photo);
    const door = el('rect', { x: 122, y: 122, width: 12, height: 22, rx: 1, fill: '@ink' }, photo);
    const windows = [100, 144].map((x) => el('rect', { x, y: 116, width: 12, height: 11, rx: 1, fill: '@surface-2', stroke: '@ink', 'stroke-width': 1 }, photo));
    const status = el('g', {}, card);
    el('rect', { x: 38, y: 72, width: 62, height: 18, rx: 9, fill: '@surface' }, status);
    el('circle', { cx: 48, cy: 81, r: 3, fill: '@positive' }, status);
    el('text', { x: 55, y: 84.5, 'font-size': 9, 'font-weight': 600, fill: '@ink', text: trunc(labels.status, 8) }, status);

    const priceText = el('text', { x: 34, y: 188, 'font-size': 20, 'font-weight': 700, fill: '@ink', 'letter-spacing': '-0.02em' }, card);
    const addr = el('text', { x: 34, y: 206, 'font-size': 10.5, fill: '@muted', text: trunc(data.address, 30) }, card);
    el('line', { x1: 34, y1: 220, x2: 198, y2: 220, stroke: '@line' }, card);
    const facts = [
      { icon: 'bed', value: fmt(data.beds), label: labels.beds },
      { icon: 'bath', value: fmt(data.baths, data.baths % 1 ? 1 : 0), label: labels.baths },
      { icon: 'area', value: fmt(data.area), label: data.areaUnit },
    ].map((f, i) => {
      const g = el('g', {}, card);
      const x = 34 + i * 56;
      if (f.icon === 'bed') {
        el('rect', { x, y: 238, width: 16, height: 7, rx: 2, fill: 'none', stroke: '@accent', 'stroke-width': 1.5 }, g);
        el('rect', { x: x + 1, y: 234, width: 6, height: 4, rx: 1, fill: '@accent' }, g);
      } else if (f.icon === 'bath') {
        el('path', { d: `M${x} 240 L${x + 16} 240 L${x + 14} 246 L${x + 2} 246 Z`, fill: 'none', stroke: '@accent', 'stroke-width': 1.5 }, g);
        el('path', { d: `M${x + 3} 240 L${x + 3} 233 Q${x + 3} 231 ${x + 6} 232`, fill: 'none', stroke: '@accent', 'stroke-width': 1.5 }, g);
      } else {
        el('rect', { x, y: 232, width: 14, height: 14, fill: 'none', stroke: '@accent', 'stroke-width': 1.5, 'stroke-dasharray': '3 2' }, g);
      }
      el('text', { x, y: 266, 'font-size': 13, 'font-weight': 650, fill: '@ink', text: f.value }, g);
      el('text', { x, y: 280, 'font-size': 9.5, fill: '@muted', text: f.label }, g);
      return g;
    });

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });

      // typing
      const chars = Math.round(seg(t, T.type0, T.type1) * address.length);
      const typed = chars ? address.slice(0, chars) : '';
      set(query, { text: typed || labels.search, fill: typed ? '@ink' : '@muted' });
      set(caret, { x: 62 + typed.length * 6.6 + 1, opacity: t < T.zoom1 && Math.floor(t / 420) % 2 === 0 ? 1 : 0 });

      // pan + zoom
      const z = tween(t, T.zoom0, T.zoom1, ease.inOut);
      const scale = lerp(1, ZOOM, z);
      // map point P lands at screen S when fully zoomed; starts unscaled and slightly offset
      const sx = lerp(P.x - 40, S.x, z);
      const sy = lerp(P.y + 20, S.y, z);
      set(map, { transform: `translate(${sx} ${sy}) scale(${scale}) translate(${-P.x} ${-P.y})` });
      others.forEach((o, i) => set(o, { opacity: seg(t, 500 + i * 90, 800 + i * 90) * (1 - z * 0.6) }));
      set(parcel, { opacity: seg(t, T.pin + 200, T.pin + 600) * 0.28 });

      // pin drop
      const drop = seg(t, T.pin, T.pin + 700);
      const py = t < T.pin ? -60 : lerp(-60, 0, ease.outElastic(drop));
      set(pin, { transform: `translate(${S.x} ${S.y + py}) scale(${t < T.pin ? 0 : 1})` });
      set(pinShadow, { opacity: drop * 0.2, rx: 4 + drop * 6 });
      const pp = t > T.pin + 600 ? ((t - T.pin - 600) % 1500) / 1500 : 0;
      set(pulse, { r: 8 + pp * 26, opacity: t > T.pin + 600 ? (1 - pp) * 0.7 : 0 });

      // card emerges from the pin's side
      const c = tween(t, T.card, T.card + 600, ease.outQuart);
      set(card, { transform: `translate(${(1 - c) * 60} ${(1 - c) * 10}) scale(${0.92 + c * 0.08})`, opacity: c });
      set(roof, { transform: `translate(0 ${(1 - tween(t, T.card + 300, T.card + 700, ease.outBack)) * -30})`, opacity: seg(t, T.card + 300, T.card + 500) });
      set(houseBody, { opacity: seg(t, T.card + 150, T.card + 450) });
      set(door, { opacity: seg(t, T.card + 500, T.card + 700) });
      windows.forEach((w, i) => set(w, { fill: t > T.card + 750 + i * 150 ? '@warning' : '@surface-2' }));
      set(tree, { transform: `translate(61 142) scale(${tween(t, T.card + 400, T.card + 900, ease.outBack)}) translate(-61 -142)` });
      set(sun, { cy: 98 - tween(t, T.card + 200, T.card + 1200, ease.out) * 10 });
      set(status, { opacity: seg(t, T.card + 900, T.card + 1100) });

      const priceP = tween(t, T.card + 700, T.card + 1600, ease.out);
      set(priceText, { text: `${sym}${fmt(priceP < 1 ? Math.round((data.price * priceP) / 1000) * 1000 : data.price)}`, opacity: seg(t, T.card + 600, T.card + 800) });
      set(addr, { opacity: seg(t, T.card + 900, T.card + 1200) });
      facts.forEach((f, i) => {
        const fp = tween(t, T.card + 1500 + i * 250, T.card + 1900 + i * 250, ease.outBack);
        set(f, { opacity: clamp(fp), transform: `translate(0 ${(1 - fp) * 8})` });
      });
    }

    return { render };
  },
});
