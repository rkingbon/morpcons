/**
 * MG-09 · Ecommerce · Order Journey
 * "Add to cart" is pressed and the product boxes arc into a shopping cart.
 * The cart rolls to the checkout terminal, the line items and total appear on
 * screen, a card taps to pay, and a receipt prints out as the order
 * confirmation with its order number. Totals are computed from the data.
 * @mg-source
 */
import { defineScene } from '../core.js';
import { ease, fmt, lerp, quad, seg, tween } from '../anim.js';

const trunc = (s, n) => {
  const v = String(s ?? '');
  return v.length > n ? v.slice(0, n - 1) + '…' : v;
};

const CURRENCIES = {
  USD: { symbol: '$', decimals: 2 },
  EUR: { symbol: '€', decimals: 2 },
  GBP: { symbol: '£', decimals: 2 },
  PHP: { symbol: '₱', decimals: 2 },
  JPY: { symbol: '¥', decimals: 0 },
};

export default defineScene({
  id: 'order-journey',
  title: 'Order Journey',
  industry: 'ecommerce',
  tier: 'free',
  summary: 'A product goes from cart to checkout to a confirmed order.',
  description:
    'Add to cart is pressed and each unit arcs into the cart. The cart rolls to the checkout terminal, which lists the line item, shipping and total. A card taps to pay, the terminal approves, and a receipt prints out as the order confirmation with its order number. Quantity, prices, currency and order number all come from your data.',
  tags: ['cart', 'checkout', 'payment', 'order', 'receipt', 'shop', 'conversion'],
  duration: 6000,
  staticTime: 5700,
  viewBox: [480, 320],
  fields: [
    { key: 'product', label: 'Product name', type: 'text', default: 'Trail Runner 2' },
    { key: 'quantity', label: 'Quantity', type: 'number', min: 1, max: 9, step: 1, default: 2 },
    { key: 'price', label: 'Unit price', type: 'number', min: 0, max: 100000, step: 0.01, default: 64 },
    { key: 'shipping', label: 'Shipping', type: 'number', min: 0, max: 10000, step: 0.01, default: 4.99 },
    {
      key: 'currency', label: 'Currency', type: 'select', default: 'USD',
      options: [
        { value: 'USD', label: 'USD ($)' },
        { value: 'EUR', label: 'EUR (€)' },
        { value: 'GBP', label: 'GBP (£)' },
        { value: 'PHP', label: 'PHP (₱)' },
        { value: 'JPY', label: 'JPY (¥)' },
      ],
    },
    { key: 'orderNumber', label: 'Order number', type: 'text', default: 'MG-10482' },
  ],
  labels: {
    add: 'Add to cart',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total',
    tap: 'Tap to pay',
    approved: 'Approved',
    confirmed: 'Order confirmed',
    order: 'Order',
  },
  describe: (d, l) => {
    const c = CURRENCIES[d.currency] || CURRENCIES.USD;
    const total = d.quantity * d.price + d.shipping;
    return `${d.quantity} × ${d.product} added to cart, paid at checkout; ${l.confirmed.toLowerCase()} ${d.orderNumber}, ${l.total.toLowerCase()} ${c.symbol}${fmt(total, c.decimals)}.`;
  },

  build({ el, set, defs, uid, data, labels }) {
    const cur = CURRENCIES[data.currency] || CURRENCIES.USD;
    const money = (n) => `${cur.symbol}${fmt(n, cur.decimals)}`;
    const Q = Math.round(data.quantity);
    const subtotal = Q * data.price;
    const total = subtotal + data.shipping;
    const T = { press: 500, drop0: 650, roll: [2000, 3000], screen: 3000, tap: [3700, 4300], receipt: [4500, 5400] };
    const dropGap = Math.min(220, 1100 / Q);
    const FLOOR = 276;
    const CART0 = 92;
    const CART1 = 236;

    const scene = el('g');
    el('rect', { x: 0, y: 0, width: 480, height: 320, fill: '@bg' }, scene);
    el('line', { x1: 16, y1: FLOOR + 10, x2: 464, y2: FLOOR + 10, stroke: '@line', 'stroke-width': 2 }, scene);

    // ---- product tile
    const tile = el('g', {}, scene);
    el('rect', { x: 20, y: 28, width: 144, height: 112, rx: 12, fill: '@surface', stroke: '@line' }, tile);
    el('rect', { x: 32, y: 40, width: 44, height: 44, rx: 8, fill: '@accent-soft' }, tile);
    el('path', { d: 'M40 70 L48 56 L56 64 L62 58 L70 70 Z', fill: '@accent' }, tile);
    el('text', { x: 84, y: 56, 'font-size': 11, 'font-weight': 600, fill: '@ink', text: trunc(data.product, 13) }, tile);
    el('text', { x: 84, y: 72, 'font-size': 11, fill: '@muted', class: 'mg-mono', text: money(data.price) }, tile);
    const btn = el('g', {}, tile);
    const btnBg = el('rect', { x: 32, y: 98, width: 120, height: 28, rx: 8, fill: '@ink' }, btn);
    el('text', { x: 92, y: 116, 'font-size': 11, 'font-weight': 600, fill: '@surface', 'text-anchor': 'middle', text: trunc(labels.add, 18) }, btn);
    const ripple = el('circle', { cx: 92, cy: 112, r: 0, fill: '@surface', opacity: 0 }, tile);

    // ---- checkout terminal (counter + device)
    el('rect', { x: 196, y: 196, width: 104, height: 90, rx: 6, fill: '@surface-2', stroke: '@line' }, scene);
    el('rect', { x: 238, y: 172, width: 20, height: 26, fill: '@line' }, scene);
    const term = el('g', {}, scene);
    el('rect', { x: 188, y: 64, width: 120, height: 112, rx: 12, fill: '@ink' }, term);
    const screen = el('rect', { x: 194, y: 70, width: 108, height: 82, rx: 7, fill: '@surface' }, term);
    const lines = [
      el('text', { x: 200, y: 86, 'font-size': 8, fill: '@ink', text: `${Q}× ${trunc(data.product, 11)}` }, term),
      el('text', { x: 200, y: 99, 'font-size': 8, fill: '@muted', text: trunc(labels.shipping, 10) }, term),
      el('text', { x: 200, y: 118, 'font-size': 8, 'font-weight': 700, fill: '@ink', text: trunc(labels.total, 10) }, term),
    ];
    const amounts = [
      el('text', { x: 296, y: 86, 'font-size': 8, fill: '@ink', 'text-anchor': 'end', class: 'mg-mono', text: money(subtotal) }, term),
      el('text', { x: 296, y: 99, 'font-size': 8, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: data.shipping > 0 ? money(data.shipping) : labels.free }, term),
      el('text', { x: 296, y: 118, 'font-size': 9, 'font-weight': 700, fill: '@ink', 'text-anchor': 'end', class: 'mg-mono', text: money(total) }, term),
    ];
    const rule = el('line', { x1: 200, y1: 106, x2: 200, y2: 106, stroke: '@line' }, term);
    const status = el('text', { x: 248, y: 141, 'font-size': 8, 'font-weight': 600, fill: '@muted', 'text-anchor': 'middle', text: labels.tap }, term);
    const statusBg = el('rect', { x: 214, y: 131, width: 68, height: 14, rx: 7, fill: '@surface-2' }, term);
    term.insertBefore(statusBg, status);
    const led = el('circle', { cx: 248, cy: 164, r: 3, fill: '@muted' }, term);
    const waves = [0, 1, 2].map(() => el('path', { d: 'M-8 0 Q 0 -8 8 0', fill: 'none', stroke: '@accent', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0 }, scene));

    // ---- payment card
    const card = el('g', { opacity: 0 }, scene);
    el('rect', { x: -26, y: -16, width: 52, height: 32, rx: 5, fill: '@accent' }, card);
    el('rect', { x: -18, y: -8, width: 10, height: 8, rx: 1.5, fill: '@warning' }, card);
    el('rect', { x: -18, y: 6, width: 28, height: 3, rx: 1.5, fill: '@surface', opacity: 0.7 }, card);

    // ---- cart
    const cart = el('g', {}, scene);
    el('path', { d: 'M-48 -58 L-38 -58 L-30 -14 L30 -14 L38 -46 L-34 -46', fill: 'none', stroke: '@ink', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, cart);
    el('path', { d: 'M-32 -30 L34 -30', stroke: '@ink', 'stroke-width': 1.5, opacity: 0.4 }, cart);
    const wheels = [-22, 22].map((x) => {
      const g = el('g', { transform: `translate(${x} -2)` }, cart);
      el('circle', { r: 7, fill: '@surface', stroke: '@ink', 'stroke-width': 3 }, g);
      el('line', { x1: -4, y1: 0, x2: 4, y2: 0, stroke: '@ink', 'stroke-width': 1.5 }, g);
      return g;
    });
    const badge = el('g', { transform: 'translate(40 -62)', opacity: 0 }, cart);
    el('circle', { r: 10, fill: '@accent-2' }, badge);
    const badgeNum = el('text', { y: 3.5, 'font-size': 10, 'font-weight': 700, fill: '@surface', 'text-anchor': 'middle' }, badge);

    // boxes (drawn at world coords while flying, then parented visually in cart coords)
    const VIS = Math.min(Q, 5);
    const boxes = Array.from({ length: Q }, (_, i) => {
      const g = el('g', { opacity: 0 }, scene);
      el('rect', { x: -10, y: -9, width: 20, height: 18, rx: 2.5, fill: '@accent-soft', stroke: '@accent', 'stroke-width': 1.5 }, g);
      el('line', { x1: -10, y1: -3, x2: 10, y2: -3, stroke: '@accent', 'stroke-width': 1.5 }, g);
      const slot = i % VIS;
      return { g, at: T.drop0 + i * dropGap, slot, stackY: Math.floor(i / VIS) };
    });
    const slotPos = (slot, stack) => [-20 + (slot % 3) * 20 + (slot >= 3 ? 10 : 0), -24 - (slot >= 3 ? 16 : 0) - stack * 4];

    // ---- receipt / confirmation
    const receiptClip = el('clipPath', { id: uid('receipt') }, defs);
    el('rect', { x: 310, y: 0, width: 170, height: 320 }, receiptClip);
    const receipt = el('g', { 'clip-path': `url(#${receiptClip.id})` }, scene);
    const paper = el('g', {}, receipt);
    el('path', { d: 'M0 0 L136 0 L136 196 L128 190 L120 196 L112 190 L104 196 L96 190 L88 196 L80 190 L72 196 L64 190 L56 196 L48 190 L40 196 L32 190 L24 196 L16 190 L8 196 L0 190 Z', fill: '@surface', stroke: '@line' }, paper);
    el('circle', { cx: 68, cy: 30, r: 14, fill: '@positive' }, paper);
    const rCheck = el('path', { d: 'M61 30 l5 5 l9 -9', fill: 'none', stroke: '@surface', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, paper);
    el('text', { x: 68, y: 62, 'font-size': 11, 'font-weight': 650, fill: '@ink', 'text-anchor': 'middle', text: trunc(labels.confirmed, 20) }, paper);
    el('text', { x: 68, y: 77, 'font-size': 9, fill: '@muted', 'text-anchor': 'middle', class: 'mg-mono', text: `${labels.order} #${trunc(data.orderNumber, 12)}` }, paper);
    el('line', { x1: 12, y1: 90, x2: 124, y2: 90, stroke: '@line', 'stroke-dasharray': '3 3' }, paper);
    el('text', { x: 12, y: 108, 'font-size': 9, fill: '@ink', text: `${Q}× ${trunc(data.product, 11)}` }, paper);
    el('text', { x: 124, y: 108, 'font-size': 9, fill: '@ink', 'text-anchor': 'end', class: 'mg-mono', text: money(subtotal) }, paper);
    el('text', { x: 12, y: 124, 'font-size': 9, fill: '@muted', text: trunc(labels.shipping, 12) }, paper);
    el('text', { x: 124, y: 124, 'font-size': 9, fill: '@muted', 'text-anchor': 'end', class: 'mg-mono', text: data.shipping > 0 ? money(data.shipping) : labels.free }, paper);
    el('line', { x1: 12, y1: 136, x2: 124, y2: 136, stroke: '@line' }, paper);
    el('text', { x: 12, y: 156, 'font-size': 11, 'font-weight': 700, fill: '@ink', text: trunc(labels.total, 10) }, paper);
    el('text', { x: 124, y: 156, 'font-size': 12, 'font-weight': 700, fill: '@ink', 'text-anchor': 'end', class: 'mg-mono', text: money(total) }, paper);
    for (let k = 0; k < 14; k++) el('rect', { x: 26 + k * 6, y: 168, width: k % 3 ? 2 : 3.5, height: 12, fill: '@ink', opacity: 0.75 }, paper);

    function cartX(t) {
      return lerp(CART0, CART1 - 6, tween(t, T.roll[0], T.roll[1], ease.inOut));
    }

    function render(t) {
      set(scene, { opacity: tween(t, 0, 400, ease.out) });

      // button press
      const press = Math.sin(seg(t, T.press, T.press + 260) * Math.PI);
      set(btn, { transform: `translate(${92 * press * 0.04} ${112 * press * 0.04}) scale(${1 - press * 0.04})` });
      const rp = seg(t, T.press, T.press + 600);
      set(ripple, { r: rp * 70, opacity: rp > 0 && rp < 1 ? (1 - rp) * 0.25 : 0 });
      set(btnBg, { fill: t > T.press && t < T.roll[0] ? '@accent' : '@ink' });

      // cart + wheels
      const cx = cartX(t);
      const rolling = tween(t, T.roll[0], T.roll[1], ease.inOut);
      set(cart, { transform: `translate(${cx} ${FLOOR}) rotate(${Math.sin(seg(t, T.roll[0], T.roll[1]) * Math.PI) * -2})` });
      wheels.forEach((w, i) => set(w, { transform: `translate(${i ? 22 : -22} -2) rotate(${rolling * (CART1 - CART0) * 4})` }));

      // boxes drop in
      let inCart = 0;
      boxes.forEach((b) => {
        const p = tween(t, b.at, b.at + 520, ease.in);
        const [sx, sy] = slotPos(b.slot, b.stackY);
        const target = [cx + sx, FLOOR + sy];
        const pt = quad([54, 62], [70, 20], target, p);
        const landed = t >= b.at + 520;
        if (landed) inCart++;
        const squash = landed ? 1 - Math.sin(seg(t, b.at + 520, b.at + 700) * Math.PI) * 0.18 : 1;
        set(b.g, {
          transform: `translate(${landed ? target[0] : pt.x} ${landed ? target[1] : pt.y}) rotate(${landed ? 0 : (1 - p) * -30}) scale(${1 / squash} ${squash})`,
          opacity: t > b.at ? 1 : 0,
        });
      });
      set(badge, { opacity: inCart > 0 ? 1 : 0, transform: `translate(40 -62) scale(${inCart > 0 ? 1 + Math.sin(seg(t, boxes[inCart - 1]?.at + 520, boxes[inCart - 1]?.at + 800) * Math.PI) * 0.25 : 1})` });
      set(badgeNum, { text: inCart });

      // terminal screen fills in
      lines.forEach((ln, i) => set(ln, { opacity: seg(t, T.screen + i * 160, T.screen + i * 160 + 220) }));
      amounts.forEach((am, i) => set(am, { opacity: seg(t, T.screen + i * 160 + 80, T.screen + i * 160 + 300) }));
      const rl = tween(t, T.screen + 250, T.screen + 550, ease.out);
      set(rule, { x2: 200 + 96 * rl });
      set(screen, { stroke: t > T.screen && t < T.receipt[0] ? '@accent' : 'none', 'stroke-width': 1.5 });

      // tap to pay
      const tIn = tween(t, T.tap[0] - 300, T.tap[0] + 200, ease.outQuart);
      const tOut = tween(t, T.tap[1], T.tap[1] + 400, ease.in);
      const tapBob = t > T.tap[0] && t < T.tap[1] ? Math.sin(seg(t, T.tap[0], T.tap[1]) * Math.PI) * 6 : 0;
      set(card, { transform: `translate(${lerp(340, 248, tIn) + tOut * 90} ${lerp(196, 160, tIn) + tapBob + tOut * 30}) rotate(${lerp(-18, -6, tIn)})`, opacity: seg(t, T.tap[0] - 300, T.tap[0] - 100) * (1 - tOut) });
      waves.forEach((w, i) => {
        const p = ((t - T.tap[0]) / 600 + i / 3) % 1;
        const on = t > T.tap[0] && t < T.tap[1];
        set(w, { transform: `translate(248 ${60 - p * 18}) scale(${0.6 + p * 0.8})`, opacity: on ? (1 - p) * 0.9 : 0 });
      });
      const approved = t > T.tap[1] - 100;
      set(status, { text: approved ? labels.approved : labels.tap, fill: approved ? '@positive' : '@muted' });
      set(statusBg, { fill: approved ? '@positive-soft' : '@surface-2', opacity: seg(t, T.screen + 400, T.screen + 700) });
      set(status, { opacity: seg(t, T.screen + 400, T.screen + 700) });
      set(led, { fill: approved ? '@positive' : t > T.tap[0] ? '@accent' : '@muted' });

      // receipt prints and slides out
      const pr = tween(t, T.receipt[0], T.receipt[1], ease.out);
      set(paper, { transform: `translate(${lerp(180, 324, pr)} ${lerp(80, 40, pr)})`, opacity: seg(t, T.receipt[0], T.receipt[0] + 150) });
      set(rCheck, { 'stroke-dashoffset': 1 - tween(t, T.receipt[1] - 100, T.receipt[1] + 250, ease.out) });
      set(tile, { opacity: 1 - seg(t, T.roll[0], T.roll[1]) * 0.55 });
    }

    return { render };
  },
});
