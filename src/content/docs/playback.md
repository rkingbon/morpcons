---
title: Playback & events
description: Autoplay, looping, speed, seeking, and reacting to scene events.
group: Customize
order: 21
---

## How playback works

A scene is a pure function of time: `render(t)` draws the frame for `t` milliseconds. The runtime advances `t` with `requestAnimationFrame`, multiplied by `speed`. This gives exact seeking and frame-perfect pausing, and every frame is reproducible.

- **Autoplay** (`autoplay: true`): the scene starts at `0` as soon as it mounts.
- **Looping** (`loop: true`): at the end the scene emits `complete`, holds the final frame for about 0.9s, then emits `loop` and restarts.
- **No loop**: the scene stops on its last frame after `complete`. `play()` restarts it from the beginning.
- **Off-screen**: with `pauseWhenHidden: true` (the default), no frames render while the scene is outside the viewport. Its playing state is kept, and rendering resumes when it scrolls back into view.

## Controls

```js
scene.pause();
scene.play();
scene.replay();               // from 0
scene.seek(2500);             // render t = 2.5s (does not change playing state)
scene.update({ speed: 2 });   // double speed
scene.update({ loop: false });
scene.showStatic();           // pause on the meaningful static frame
```

`state` reports `{ playing, time, duration, iteration, reducedMotion }`, which is useful for scrubbers:

```js
const range = document.querySelector('input[type=range]');
range.max = scene.state.duration;
range.addEventListener('input', () => scene.pause().seek(+range.value));
```

## Events

Subscribe on the controller, through options, or with DOM listeners:

```js
// controller
const off = scene.on('complete', ({ iteration }) => console.log('finished loop', iteration));
off(); // unsubscribe

// options
createScene(el, { scene: def, onLoop: () => track('scene_loop') });

// DOM (also works on <motive-scene>)
el.addEventListener('mg-complete', (e) => console.log(e.detail.scene));
```

| Event | Fires |
| --- | --- |
| `ready` | Once, after the first render |
| `play` / `pause` | When playback state changes |
| `complete` | Each time the timeline reaches its end |
| `loop` | Each time a new loop starts |

## Patterns

**Play once, when the user acts.**

```js
const s = createScene(el, { scene: certificateEarned, autoplay: false, loop: false });
submit.addEventListener('click', () => s.replay());
s.on('complete', () => showNextStep());
```

**Tie a scene to your data.**

```js
socket.on('pond:update', (reading) => {
  pond.update({ data: { oxygen: reading.dissolvedOxygen } }).replay();
});
```

**Pause all scenes in a region.**

```js
document.querySelectorAll('motive-scene').forEach((el) => el.pause());
```
