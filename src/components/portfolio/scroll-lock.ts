const listeners = new Set<(locked: boolean) => void>();

export function setScrollLocked(locked: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("nav-open", locked);
  }
  listeners.forEach((fn) => fn(locked));
}

export function onScrollLock(fn: (locked: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
