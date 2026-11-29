/**
 * <morp-con> custom element.
 *
 *   <morp-con name="copy" state="done"></morp-con>
 *   <morp-con name="menu" trigger="click" size="28" stroke-width="1.75"></morp-con>
 *
 * Icons are looked up by name, so import them first: `import 'morpcons/icons/copy'`.
 * An element whose icon isn't registered yet waits and mounts when it is.
 */
import { createMorpCon, getMorpCon, onRegister } from './core.js';

const ATTRS = ['name', 'state', 'trigger', 'size', 'stroke-width', 'color', 'duration', 'label', 'reduced-motion'];
const waiting = new Set();
onRegister(() => [...waiting].forEach((el) => el._mount()));

export function defineElement(tag = 'morp-con') {
  if (typeof window === 'undefined' || !window.customElements || window.customElements.get(tag)) return;

  class MorpConElement extends HTMLElement {
    static get observedAttributes() {
      return ATTRS;
    }
    constructor() {
      super();
      this._ctrl = null;
      this._icon = null;
    }
    connectedCallback() {
      if (!this.style.display) this.style.display = 'inline-flex';
      this.style.lineHeight = '0';
      this._mount();
    }
    disconnectedCallback() {
      waiting.delete(this);
      this._ctrl?.destroy();
      this._ctrl = null;
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.isConnected || oldValue === value) return;
      if (!this._ctrl) return this._mount();
      try {
        if (name === 'state') this._ctrl.setState(value);
        else this._ctrl.update(this._options());
      } catch (err) {
        console.warn(err.message);
      }
    }
    _options() {
      const a = (n) => this.getAttribute(n);
      const num = (v, d) => (v != null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : d);
      return {
        icon: this._icon ?? a('name'),
        state: a('state') || undefined,
        trigger: a('trigger') || 'none',
        size: num(a('size'), 24),
        strokeWidth: num(a('stroke-width'), 2),
        color: a('color') || null,
        duration: num(a('duration'), null),
        title: a('label') || null,
        reducedMotion: a('reduced-motion') === 'ignore' ? 'ignore' : 'instant',
      };
    }
    _mount() {
      if (this._ctrl) return;
      const o = this._options();
      if (!o.icon) return;
      if (typeof o.icon === 'string' && !getMorpCon(o.icon)) {
        waiting.add(this);
        return;
      }
      waiting.delete(this);
      try {
        this._ctrl = createMorpCon(this, o);
      } catch (err) {
        console.warn(err.message);
      }
    }
    /** Set an icon definition directly instead of a registered name. */
    get icon() { return this._icon; }
    set icon(def) {
      this._icon = def;
      if (this._ctrl) this._ctrl.update({ icon: def });
      else if (this.isConnected) this._mount();
    }
    get state() { return this._ctrl ? this._ctrl.state : this.getAttribute('state'); }
    set state(s) { this.setAttribute('state', s); }
    get controller() { return this._ctrl; }
    next() { this._ctrl?.next(); }
  }

  window.customElements.define(tag, MorpConElement);
}
