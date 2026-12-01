/** @mc-source  Candlestick Chart: bearish ↔ bullish — the candles step from falling to rising, wicks stretch and the last candle fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const xs = [5, 12, 19];
// [wick top, body top, body bottom, wick bottom]
const bear = [[3, 5, 11, 13], [6.5, 9, 15, 17], [11, 13, 18, 20.5]];
const bull = [[11, 13, 19, 21], [7.5, 9, 15, 18], [3, 6, 11, 13]];

const candle = (x, [wt, bt, bb, wb]) => ({
  top: line(x, wt, x, bt),
  body: rect(x - 1.5, bt, 3, bb - bt, 1),
  bottom: line(x, bb, x, wb),
});

const parts = {};
xs.forEach((x, i) => {
  const a = candle(x, bear[i]);
  const b = candle(x, bull[i]);
  parts[`w${i}`] = { d: a.top, bullish: { d: b.top } };
  parts[`c${i}`] = { d: a.body, bullish: { d: b.body, ...(i === 2 ? { fill: 1 } : {}) } };
  parts[`t${i}`] = { d: a.bottom, bullish: { d: b.bottom } };
});

const stagger = (i, extra = {}) => ({ delay: i * 0.12, span: 0.76, ease: 'inOut', ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'chart-candlestick',
  title: 'Candlestick Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['candlestick', 'stocks', 'trading', 'ohlc', 'market'],
  states: ['bearish', 'bullish'],
  duration: 620,
  parts,
  transitions: {
    'bearish>bullish': Object.fromEntries(xs.flatMap((_, i) => ['w', 'c', 't'].map((p) => [`${p}${i}`, stagger(i, i === 2 ? { ease: 'outBack' } : {})]))),
    'bullish>bearish': Object.fromEntries(xs.flatMap((_, i) => ['w', 'c', 't'].map((p) => [`${p}${i}`, stagger(2 - i)]))),
  },
}));
