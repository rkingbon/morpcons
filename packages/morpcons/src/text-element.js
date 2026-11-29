/**
 * <morp-text> custom element.
 *
 *   <morp-text effect="roll" value="1284"></morp-text>
 *   <morp-text effect="scramble" value="Access granted"></morp-text>
 *   <morp-text effect="count" value="1999.5" currency="USD"></morp-text>
 *
 * Effects are looked up by name, so import them first: `import 'morpcons/effects/roll'`.
 * For number effects a numeric `value` is treated as a number (set `type="text"` to opt out).
 */
import { createTextEffect, getTextEffect, onTextEffectRegister } from './text.js';

const ATTRS = ['effect', 'value', 'duration', 'stagger', 'locale', 'decimals', 'currency', 'percent', 'type', 'reduced-motion'];
const waiting = new Set();
onTextEffectRegister(() => [...waiting].forEach((el) => el._mount()));

export function defineTextElement(tag = 'morp-text') {
  if (typeof window === 'undefined' || !window.customElements || window.customElements.get(tag)) return;

  class MorpTextElement extends HTMLElement {
    static get observedAttributes() {
      return ATTRS;
    }
    connectedCallback() {
      if (this._initial == null) this._initial = this.textContent;
      this._mount();
    }
    disconnectedCallback() {
      waiting.delete(this);
      this._ctrl?.destroy();
      this._ctrl = null;
    }
    attributeChangedCallback(name, oldValue, value) {
      if (!this.isConnected || oldValue === value || !this._ctrl) return;
      if (name === 'value') this._ctrl.set(this._value());
      else if (name === 'effect') this._mount();
      else this._ctrl.update(this._options());
    }
    _value() {
      const raw = this.getAttribute('value') ?? this._initial ?? '';
      const def = getTextEffect(this.getAttribute('effect'));
      const numeric = this.getAttribute('type') !== 'text' && (this.getAttribute('type') === 'number' || def?.category === 'numbers');
      return numeric && raw.trim() !== '' && Number.isFinite(Number(raw)) ? Number(raw) : raw;
    }
    _options() {
      const a = (n) => this.getAttribute(n);
      const num = (v) => (v != null && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null);
      const format = {};
      if (a('currency')) Object.assign(format, { style: 'currency', currency: a('currency') });
      if (this.hasAttribute('percent')) format.style = 'percent';
      if (num(a('decimals')) != null) Object.assign(format, { minimumFractionDigits: num(a('decimals')), maximumFractionDigits: num(a('decimals')) });
      return {
        duration: num(a('duration')),
        stagger: num(a('stagger')),
        locale: a('locale') || undefined,
        format: Object.keys(format).length ? format : null,
        reducedMotion: a('reduced-motion') === 'ignore' ? 'ignore' : 'instant',
      };
    }
    _mount() {
      const effect = this.getAttribute('effect');
      if (!effect || !getTextEffect(effect)) {
        waiting.add(this);
        return;
      }
      waiting.delete(this);
      this._ctrl?.destroy();
      this._ctrl = createTextEffect(this, { effect, value: this._value(), ...this._options() });
    }
    get controller() {
      return this._ctrl;
    }
    get value() {
      return this._ctrl ? this._ctrl.value : this.getAttribute('value');
    }
    set value(v) {
      this.setAttribute('value', String(v));
    }
  }
  window.customElements.define(tag, MorpTextElement);
}
