// After a new release, a tab opened earlier asks for page files that no longer
// exist. Reloading picks up the new ones. Once a minute at most, so a file that
// is really missing can't cause a reload loop.
const KEY = 'reloadedForNewBuild';

export const reloadOnStaleBuild = (win = window) => {
    win.addEventListener('vite:preloadError', () => {
        const last = Number(win.sessionStorage.getItem(KEY));
        if (Date.now() - last < 60_000) return;
        win.sessionStorage.setItem(KEY, String(Date.now()));
        win.location.reload();
    });
};
