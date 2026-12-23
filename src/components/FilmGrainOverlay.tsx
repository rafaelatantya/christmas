/**
 * Cycles through Rafael's real paper/film grain overlays at a subtle analog cadence.
 * Automatically freezes on a static frame under prefers-reduced-motion.
 */
export function FilmGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="film-grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.26] mix-blend-multiply"
    />
  )
}
