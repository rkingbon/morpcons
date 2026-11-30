import { toast } from './ui';

export async function loadProCatalog<T>(library: HTMLElement, pack: string, register: (...definitions: T[]) => unknown) {
  if (library.dataset.licenseCatalog !== 'unlocked') return false;
  try {
    const url = `/api/library/${encodeURIComponent(pack)}.js`;
    const { default: definitions }: { default: T[] } = await import(/* @vite-ignore */ url);
    register(...definitions);
    return true;
  } catch {
    // The session may have expired between the page and module requests.
    for (const item of library.querySelectorAll('#grid [data-tier="paid"]')) item.remove();
    toast('Pro items could not be loaded. Refresh to check your license again.', 'err');
    return false;
  }
}
