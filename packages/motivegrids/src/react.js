/**
 * React wrapper for MotiveGrids. Requires React 18+.
 *
 *   import { MotiveScene } from 'motivegrids/react';
 *   import pondHealth from 'motivegrids/scenes/pond-health';
 *
 *   <MotiveScene scene={pondHealth} data={{ oxygen: 6.2 }} onComplete={...} />
 */
import { createElement, forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createScene } from './core.js';

const EVENTS = ['onReady', 'onPlay', 'onPause', 'onComplete', 'onLoop'];
const key = (v) => (v == null ? '' : JSON.stringify(v));

export const MotiveScene = forwardRef(function MotiveScene(props, ref) {
  const {
    scene, data, labels, theme = 'light', colors, size, autoplay = true, loop = true, speed = 1,
    reducedMotion = 'static', title, className, style, id,
  } = props;
  const host = useRef(null);
  const ctrl = useRef(null);
  const handlers = useRef({});
  handlers.current = props;

  useEffect(() => {
    const events = {};
    for (const name of EVENTS) events[name] = (e) => handlers.current[name]?.(e);
    const c = createScene(host.current, {
      scene, data, labels, theme, colors, size, autoplay, loop, speed, reducedMotion, title, ...events,
    });
    ctrl.current = c;
    return () => {
      c.destroy();
      ctrl.current = null;
    };
    // The scene is rebuilt only when the definition itself changes; other props update in place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  useEffect(() => {
    ctrl.current?.update({ data, labels, title });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key(data), key(labels), title]);

  useEffect(() => {
    ctrl.current?.update({ theme, colors, size, loop, speed, reducedMotion });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, key(colors), size, loop, speed, reducedMotion]);

  useImperativeHandle(ref, () => ({
    play: () => ctrl.current?.play(),
    pause: () => ctrl.current?.pause(),
    replay: () => ctrl.current?.replay(),
    seek: (ms) => ctrl.current?.seek(ms),
    showStatic: () => ctrl.current?.showStatic(),
    get state() {
      return ctrl.current?.state ?? null;
    },
  }));

  return createElement('div', { ref: host, className, style, id });
});

export default MotiveScene;
