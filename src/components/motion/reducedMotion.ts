export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function prefersFinePointer(): boolean {
  return window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
}

export function isDesktop(): boolean {
  return window.matchMedia?.('(min-width: 1024px)').matches ?? false;
}
