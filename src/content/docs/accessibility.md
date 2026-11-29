---
title: Accessibility
description: Labels, reduced motion and keyboard use.
group: Motion
order: 31
---

## Label the control, not the icon

Icons are decorative by default (`aria-hidden="true"`). Put the accessible name on the button and update it with the state:

```jsx
<button aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted}>
  <MorpCon name="volume" state={muted ? 'muted' : 'on'} />
</button>
```

If an icon stands on its own and carries meaning, give it a `title` (`label` on the web component). It then gets `role="img"` and a `<title>`.

## Reduced motion

When the user turns on reduced motion in their system settings, icons change state instantly and looping states stand still. This follows `prefers-reduced-motion` and updates live.

To animate anyway, for example a progress indicator that would otherwise look stuck, set `reducedMotion="ignore"`.

## Keyboard

`trigger="hover"` also responds to keyboard focus, so a hover preview isn't mouse-only. For `trigger="click"`, place the icon inside a `<button>` so it can be reached and pressed with the keyboard.
