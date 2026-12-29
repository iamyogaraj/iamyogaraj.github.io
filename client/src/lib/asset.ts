/** Resolves a public/ path against the deploy base (GitHub Pages project sites live under a sub-path). */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
