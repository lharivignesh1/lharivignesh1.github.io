const listeners = new Set<(locked: boolean) => void>();
let lockCount = 0;

export function setScrollLocked(locked: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("nav-open", locked);
    document.body.style.overflow = locked ? "hidden" : "";
  }
  listeners.forEach((fn) => fn(locked));
}

export function lockPageScroll() {
  lockCount += 1;
  if (lockCount === 1) {
    setScrollLocked(true);
  }
}

export function unlockPageScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    setScrollLocked(false);
  }
}

export function onScrollLock(fn: (locked: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
