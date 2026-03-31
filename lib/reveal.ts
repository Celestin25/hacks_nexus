/** Reveal when in view OR already scrolled past (fixes deep links like /#team leaving content invisible). */
export function shouldReveal(entry: IntersectionObserverEntry): boolean {
  const { isIntersecting, boundingClientRect: r } = entry
  const scrolledPast = r.bottom < 0
  return isIntersecting || scrolledPast
}
