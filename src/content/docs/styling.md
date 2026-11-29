---
title: Size, color & stroke
description: Make icons match your text, your buttons and your brand.
group: Look
order: 20
---

## Size

Icons are drawn on a 24×24 grid and scale to any size:

```jsx
<MorpCon name="menu" size={20} />
<MorpCon name="menu" size={32} />
```

Sizes from 16 to 64px look good. Below 20px, a slightly thinner stroke reads better.

## Color

By default icons use `currentColor`, so they follow the text color of their button or link, including hover and dark-mode styles:

```css
.icon-button { color: #5d6067; }
.icon-button:hover { color: #121316; }
```

To set a color directly, pass `color`:

```jsx
<MorpCon name="heart" color="#e8542a" />
```

Filled states, like the liked heart, use the same color.

## Stroke width

```jsx
<MorpCon name="bell" strokeWidth={1.5} />
```

`2` matches most UI icon sets. Use `1.5` for a lighter look at large sizes, and `2.5` for bold or very small icons. Stroke width stays proportional when the icon scales.

## Layout

The icon renders an inline SVG inside an `inline-flex` wrapper with `line-height: 0`, so it lines up with text in buttons without extra CSS. The SVG has `overflow: visible`, so small accents (a heart's burst, a bell's swing) can move just outside the 24px box.
