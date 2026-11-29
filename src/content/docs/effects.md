---
title: Text effects
description: 15 effects that animate numbers and text when their value changes — odometers, counters, split-flap, scramble, typewriter and more.
group: Packs
order: 61
---

Text effects animate a value when it changes. Give one a number or a string; each time the value changes, the effect animates from the old text to the new one. Browse them all in the [effects library](/library/effects).

- **Numbers:** `count`, `roll`, `flip`, `slot`, `ticker`, `segment`
- **Text:** `scramble`, `typewriter`, `fade-words`, `wave`, `split`, `blur`, `highlight`, `shimmer`, `rotate`

## Use an effect

### React

```jsx
import { MorpText } from 'morpcons/react';
import 'morpcons/effects/roll';

<MorpText effect="roll" value={followers} />
```

### Vue

```vue
<script setup>
import { MorpText } from 'morpcons/vue';
import 'morpcons/effects/scramble';
</script>

<template>
  <MorpText effect="scramble" :value="status" />
</template>
```

### Web component

```html
<script type="module">
  import 'morpcons';
  import 'morpcons/effects/count';
</script>

<morp-text effect="count" value="1284"></morp-text>

<script>
  document.querySelector('morp-text').value = 1302; // animates
</script>
```

### Plain JavaScript

```js
import { createTextEffect } from 'morpcons';
import 'morpcons/effects/ticker';

const price = createTextEffect('#price', { effect: 'ticker', value: 184.32 });
price.set(186.05); // slides up and flashes green
```

## Numbers and formatting

Pass a number and it's formatted with `Intl.NumberFormat`, so thousands separators and decimals follow the user's locale. Use `format` for currency, percentages or fixed decimals:

```jsx
<MorpText effect="roll" value={total} format={{ style: 'currency', currency: 'USD' }} />
<MorpText effect="count" value={0.42} format={{ style: 'percent' }} />
<MorpText effect="flip" value={secondsLeft} format={(s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`} />
```

On the web component, use the `currency`, `percent` and `decimals` attributes. Number effects animate digit by digit, lining digits up from the right so units, tens and hundreds stay in place.

## Options

| Prop | Default | Description |
| --- | --- | --- |
| `effect` | — | Effect name. Import it first: `import 'morpcons/effects/roll'` |
| `value` | `''` | A string, or a number for number effects |
| `duration` | effect default | Length of the change in ms |
| `stagger` | effect default | Delay between characters or words in ms |
| `delay` | `0` | Wait before animating, in ms |
| `format` | — | `Intl.NumberFormat` options or a function |
| `locale` | browser | Locale for number formatting |
| `appear` | `false` | Also animate the first value |
| `reducedMotion` | `'instant'` | `'ignore'` to animate even with reduced motion |

Some effects take extra options: `scramble` accepts `chars` (the random characters to use), `typewriter` accepts `caret: false`, `ticker` accepts `flash: false`, `upColor` and `downColor`, and `highlight` accepts `color`.

## Accessibility

Screen readers always get the real value: the animated layer is hidden from assistive technology, and a visually hidden copy holds the current text. Effects don't announce changes on their own; if a change matters, put the element in a region with `aria-live="polite"`.

With reduced motion turned on, values change instantly. The `shimmer` effect's light sweep and the `typewriter` caret stop blinking too.

## Styling

Effects inherit font, size, weight and color from their parent, so style the element like any text. Number effects use tabular figures so digits don't shift while they change.
