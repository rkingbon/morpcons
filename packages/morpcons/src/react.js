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

export default MorpCon;
