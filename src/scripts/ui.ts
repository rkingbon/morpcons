/** Small UI helpers shared by every page: toasts, confirm modal, copy buttons. */
import { icon } from '../lib/icons';

export function toast(message: string, kind: 'ok' | 'err' | 'info' = 'ok', ms = 3600) {
  let host = document.querySelector<HTMLElement>('.toasts');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toasts';
    host.setAttribute('role', 'status');
    host.setAttribute('aria-live', 'polite');
    if ('popover' in HTMLElement.prototype) host.setAttribute('popover', 'manual');
    document.body.appendChild(host);
  }
  // Re-show so the toast stack sits above any open modal dialog (top layer order).
  if (host.hasAttribute('popover')) {
    try { if (host.matches(':popover-open')) host.hidePopover(); host.showPopover(); } catch {}
  }
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.innerHTML = icon(kind === 'err' ? 'alert' : kind === 'ok' ? 'check' : 'info');
  const span = document.createElement('span');
  span.textContent = message;
  el.appendChild(span);
  host.appendChild(el);
  setTimeout(() => {
    el.remove();
    if (host && !host.children.length && host.hasAttribute('popover')) {
      try { host.hidePopover(); } catch {}
    }
  }, ms);
}

/** In-app confirmation modal (never window.confirm). Resolves true when confirmed. */
export function confirmModal(opts: { title: string; body: string; confirm: string; danger?: boolean }): Promise<boolean> {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'modal';
    d.setAttribute('aria-labelledby', 'confirm-title');
    d.innerHTML = `<form method="dialog" class="modal-body">
      <div class="modal-head"><h2 id="confirm-title"></h2></div>
      <p class="confirm-text" style="color:var(--muted);font-size:14.5px"></p>
      <div class="modal-actions">
        <button class="btn" value="cancel">Cancel</button>
        <button class="btn ${opts.danger ? 'btn-signal' : 'btn-primary'}" value="ok"></button>
      </div></form>`;
    d.querySelector('h2')!.textContent = opts.title;
    d.querySelector('.confirm-text')!.textContent = opts.body;
    d.querySelector<HTMLButtonElement>('button[value=ok]')!.textContent = opts.confirm;
    document.body.appendChild(d);
    d.addEventListener('close', () => {
      resolve(d.returnValue === 'ok');
      d.remove();
    });
    d.showModal();
    d.querySelector<HTMLButtonElement>('button[value=cancel]')!.focus();
  });
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** Wire every copy button (button[data-copy]) on the page. `data-copy="block"` copies the sibling <pre>. */
export function initCopyButtons(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((btn) => {
    if (btn.dataset.wired) return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', async () => {
      const block = btn.closest('.code');
      const pre = block?.querySelector('pre');
      const text = btn.dataset.copy && btn.dataset.copy !== 'block' ? btn.dataset.copy : (pre?.textContent ?? '');
      const ok = await copyText(text);
      const label = btn.querySelector('span');
      if (label) {
        const prev = label.textContent;
        label.textContent = ok ? 'Copied' : 'Copy failed';
        setTimeout(() => (label.textContent = prev), 1600);
      }
    });
  });
}
