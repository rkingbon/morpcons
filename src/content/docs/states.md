---
title: States & triggers
description: Control icons from your app, or let them toggle themselves on click or hover.
group: Motion
order: 30
---

Every icon has named states. The first one is the default. Find each icon's states in the [Library](/library) or the [icon list](/docs/icons).

## Controlled

Pass `state` and the icon morphs whenever it changes. This is the right choice when the state belongs to your app: copied, muted, expanded, saving.

```jsx
<MorpCon name="volume" state={muted ? 'muted' : 'on'} />
```

## Triggers

- `trigger="click"` steps through the icon's states on each click.
- `trigger="hover"` shows the second state while the icon is hovered or focused, and returns when it isn't.

```html
<morp-con name="heart" trigger="click"></morp-con>
<morp-con name="download" trigger="hover"></morp-con>
```

## Auto-revert

Some states are momentary. `copy` returns from `done` to `idle` after 1.6 seconds, and `download` returns from `done` after 1.8 seconds. This only happens when a trigger changed the state. In controlled mode, your app decides when to switch back.

Override it per icon:

```jsx
<MorpCon name="copy" trigger="click" revert={{ done: 3000 }} />
```

## Three-state icons

Icons like `download`, `refresh`, `status` and `sparkle` have a working state in the middle:

```js
icon.setState('loading');   // ring spins until you leave this state
icon.setState('done');      // the ring closes and a check draws in
```

## Interrupting

Change the state at any time, even halfway through a transition. The icon reverses from its current shape, and rotations take the shortest way round, so there is never a jump.

## Speed

Each icon has a tuned default (most run 350–500ms). `duration` sets a new length in milliseconds. Transitions that are longer or shorter than the default keep their proportions.

```jsx
<MorpCon name="menu" duration={250} />
```
