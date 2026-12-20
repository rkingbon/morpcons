/**
 * Brings static MorpCons on the page to life.
 *
 *   <span data-morp="heart" data-size="20"></span>             hover/focus shows the 2nd state
 *   <span data-morp="menu" data-trigger="click"></span>        click cycles states
 *   <span data-morp="eye" data-morp-hover=".group"></span>     hovering the closest .group morphs it
 *
 * Elements are usually server-rendered with toSVG() inside, so nothing shifts when this runs.
 */
import { createMorpCon, getMorpCon } from 'morpcons';
import 'virtual:morpcons-featured/icons';

export function initMorps(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-morp]').forEach((el) => {
    if (el.dataset.morpOn) return;
    const def = getMorpCon(el.dataset.morp!);
    if (!def) return;
    el.dataset.morpOn = '1';
    const zone = el.dataset.morpHover ? el.closest<HTMLElement>(el.dataset.morpHover) : null;
    const ctrl = createMorpCon(el, {
      icon: def,
      size: Number(el.dataset.size) || 24,
      strokeWidth: Number(el.dataset.stroke) || 2,
      trigger: zone ? 'none' : ((el.dataset.trigger as 'hover' | 'click') || 'hover'),
    });
    if (zone) {
      const on = () => ctrl.setState(def.states[1]);
      const off = () => ctrl.setState(def.states[0]);
      zone.addEventListener('mouseenter', on);
      zone.addEventListener('mouseleave', off);
      zone.addEventListener('focusin', on);
      zone.addEventListener('focusout', (e) => { if (!zone.contains(e.relatedTarget as Node)) off(); });
    }
  });
}
