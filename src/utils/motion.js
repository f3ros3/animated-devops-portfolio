import anime from 'animejs/lib/anime.es.js';
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export function makeTimeline(opts = {}) {
  if (prefersReducedMotion()) return { add: () => {}, pause: () => {}, play: () => {}, seek: () => {} };
  return anime.timeline(opts);
}
