import { expect, it, vi } from 'vitest';
import { reloadOnStaleBuild } from './reloadOnStaleBuild';

it('reloads once when a page file is missing, not in a loop', () => {
    const win = new EventTarget();
    win.location = { reload: vi.fn() };
    win.sessionStorage = window.sessionStorage;
    reloadOnStaleBuild(win);
    win.dispatchEvent(new Event('vite:preloadError'));
    win.dispatchEvent(new Event('vite:preloadError'));
    expect(win.location.reload).toHaveBeenCalledTimes(1);
});
