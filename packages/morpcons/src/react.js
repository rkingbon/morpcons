/**
 * React wrapper (React 18+).
 *
 *   import { MorpCon } from 'morpcons/react';
 *   import 'morpcons/icons/copy';
 *   <MorpCon name="copy" state={copied ? 'done' : 'idle'} />
 *
 * The first render outputs static SVG (works with SSR); the live icon mounts in an effect.
 */
import { createElement, forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { createMorpCon, toSVG } from './core.js';
import { createLoader, loaderSVG } from './loader.js';
import { createTextEffect, formatValue } from './text.js';

export const MorpCon = forwardRef(function MorpCon(props, ref) {
  const {
    name, icon, state, trigger = 'none', size = 24, strokeWidth = 2, color, duration, title,
    reducedMotion = 'instant', revert, onStateChange, className, style, ...rest
  } = props;
  const host = useRef(null);
  const ctrl = useRef(null);
  const onChange = useRef(onStateChange);
  onChange.current = onStateChange;
  const target = icon ?? name;
  const [initial] = useState(() => ({ __html: toSVG(target, { state, size, strokeWidth, color, title }) }));

  useEffect(() => {
    const c = createMorpCon(host.current, {
      icon: target, state, trigger, size, strokeWidth, color, duration, title, reducedMotion, revert,
      onChange: (e) => onChange.current?.(e),
    });
    ctrl.current = c;
    return () => c.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useEffect(() => {
    if (state != null) ctrl.current?.setState(state);
  }, [state]);

  useEffect(() => {
    ctrl.current?.update({ trigger, size, strokeWidth, color, duration, title, reducedMotion, revert });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, size, strokeWidth, color, duration, title, reducedMotion]);

  useImperativeHandle(ref, () => ({
    setState: (s, o) => ctrl.current?.setState(s, o),
    next: () => ctrl.current?.next(),
    get state() {
      return ctrl.current?.state ?? null;
    },
  }));

  return createElement('span', {
    ...rest,
    ref: host,
    className,
    style: { display: 'inline-flex', lineHeight: 0, ...style },
    dangerouslySetInnerHTML: initial,
  });
});

/**
 * Looping loader.
 *
 *   import { MorpLoader } from 'morpcons/react';
 *   import 'morpcons/loaders/ring';
 *   <MorpLoader name="ring" />
 */
export const MorpLoader = forwardRef(function MorpLoader(props, ref) {
  const { name, loader, size = 24, strokeWidth = 2, color, speed = 1, paused = false, title, reducedMotion = 'slow', className, style, ...rest } = props;
  const host = useRef(null);
  const ctrl = useRef(null);
  const target = loader ?? name;
  const [initial] = useState(() => ({ __html: loaderSVG(target, { size, strokeWidth, color, title }) }));

  useEffect(() => {
    const c = createLoader(host.current, { loader: target, size, strokeWidth, color, speed, paused, title, reducedMotion });
    ctrl.current = c;
    return () => c.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useEffect(() => {
    ctrl.current?.update({ size, strokeWidth, color, speed, paused, title, reducedMotion });
  }, [size, strokeWidth, color, speed, paused, title, reducedMotion]);

  useImperativeHandle(ref, () => ({
    play: () => ctrl.current?.play(),
    pause: () => ctrl.current?.pause(),
  }));

  return createElement('span', {
    ...rest,
    ref: host,
    className,
    style: { display: 'inline-flex', lineHeight: 0, ...style },
    dangerouslySetInnerHTML: initial,
  });
});

/**
 * Text & number effect.
 *
 *   import { MorpText } from 'morpcons/react';
 *   import 'morpcons/effects/roll';
 *   <MorpText effect="roll" value={total} format={{ style: 'currency', currency: 'USD' }} />
 */
export const MorpText = forwardRef(function MorpText(props, ref) {
  const { effect, value = '', duration, stagger, delay, format, locale, reducedMotion = 'instant', appear = false, className, style, ...rest } = props;
  const host = useRef(null);
  const ctrl = useRef(null);
  const [initial] = useState(() => ({ __html: formatValue(value, { format, locale }).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]) }));

  useEffect(() => {
    const c = createTextEffect(host.current, { effect, value, duration, stagger, delay, format, locale, reducedMotion, appear });
    ctrl.current = c;
    return () => c.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effect]);

  useEffect(() => {
    if (ctrl.current && ctrl.current.value !== value) ctrl.current.set(value);
  }, [value]);

  useEffect(() => {
    ctrl.current?.update({ duration, stagger, delay, reducedMotion });
  }, [duration, stagger, delay, reducedMotion]);

  useImperativeHandle(ref, () => ({ set: (v, o) => ctrl.current?.set(v, o), get value() { return ctrl.current?.value; } }));

  // The effect replaces the children on mount; until then the formatted value is plain text (SSR-safe).
  return createElement('span', { ...rest, ref: host, className, style, dangerouslySetInnerHTML: initial });
});

export default MorpCon;
