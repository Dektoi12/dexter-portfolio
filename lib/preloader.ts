/**
 * Tiny pub/sub so the Hero (and anything else) can wait for the preloader
 * to finish before playing its entrance — without prop-drilling or context.
 */
let done = false;
const listeners = new Set<() => void>();

export function markPreloaderDone() {
  if (done) return;
  done = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}

/** Run `cb` when the preloader finishes (immediately if it already has). */
export function onPreloaderDone(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function isPreloaderDone() {
  return done;
}
