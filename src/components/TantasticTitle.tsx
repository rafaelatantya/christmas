import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

type AnimStage = 'fantastic' | 'scribble' | 'tantastic'

/** Quantizes a 0..1 progress value into discrete stop-motion frames (hand-drawn 18-24fps feel) */
const steppedEase = (frames: number) => (t: number) =>
  t >= 1 ? 1 : Math.floor(t * frames) / frames

/** Overshooting drop-in curve quantized to ~20fps stop-motion frames */
const steppedDropBounce = (t: number) => {
  const q = t >= 1 ? 1 : Math.floor(t * 7) / 7
  // Classic hand-drawn overshoot bounce
  const c1 = 1.9
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(q - 1, 3) + c1 * Math.pow(q - 1, 2)
}

/**
 * Auto-looping hand-drawn kinetic EP title (~18-24fps stop-motion feel + subtle ink boil):
 * "A Fantastic Christmas" -> sketchy marigold brush strokes cross out "F" ->
 * navy "T" wearing a mini Santa hat drops in frame-by-frame -> repeats smoothly.
 */
export function TantasticTitle() {
  const prefersReducedMotion = useReducedMotion()
  const [stage, setStage] = useState<AnimStage>(
    prefersReducedMotion ? 'tantastic' : 'fantastic',
  )

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage('tantastic')
      return
    }

    let timers: number[] = []

    const runCycle = () => {
      setStage('fantastic')
      const t1 = window.setTimeout(() => setStage('scribble'), 1100)
      const t2 = window.setTimeout(() => setStage('tantastic'), 1640)
      const t3 = window.setTimeout(runCycle, 4050)
      timers = [t1, t2, t3]
    }

    runCycle()

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [prefersReducedMotion])

  const isScribbled = stage === 'scribble' || stage === 'tantastic'
  const showT = stage === 'tantastic'

  return (
    <div className="select-none">
      <h1 className="flex flex-col items-center lg:items-start">
        {/* Top handwritten Caveat Brush line with subtle ink-boil animation */}
        <span className="font-brush relative inline-flex items-baseline text-[3.35rem] sm:text-[4.8rem] lg:text-[5.4rem] xl:text-[5.9rem] leading-[0.95] text-ink pt-[1.16em] pb-1">
          <span className="animate-hand-boil mr-[0.2em] inline-block">A</span>

          {/* F slot with stepped hand-drawn marigold scribble + stepped dropping Santa-hat T */}
          <span className="relative inline-block">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={
                showT
                  ? { opacity: 1, y: 0, scale: 1, rotate: -6 }
                  : { opacity: 0, y: -44, scale: 1.32, rotate: -18 }
              }
              transition={
                showT
                  ? { duration: 0.34, ease: steppedDropBounce }
                  : { duration: 0.2, ease: steppedEase(4) }
              }
              className="font-brush absolute left-1/2 -translate-x-1/2 -top-[0.88em] text-[1.06em] leading-none text-ink pointer-events-none"
            >
              <span className="animate-hand-boil inline-block relative">
                T
                {/* Mini hand-drawn Santa hat perched on the T */}
                <svg
                  viewBox="0 0 64 46"
                  aria-hidden="true"
                  style={{ transform: 'rotate(-10deg)' }}
                  className="pointer-events-none absolute -top-[0.42em] left-[0.02em] w-[0.68em] h-auto overflow-visible"
                >
                  <path
                    d="M10 34 C 16 14, 34 4, 52 14 C 46 18, 43 24, 42 33 Z"
                    fill="#f19c29"
                    stroke="#08034b"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="6"
                    y="30"
                    width="39"
                    height="10"
                    rx="5"
                    fill="#ffecc3"
                    stroke="#08034b"
                    strokeWidth="3.2"
                  />
                  <circle
                    cx="54"
                    cy="16"
                    r="6"
                    fill="#ffecc3"
                    stroke="#08034b"
                    strokeWidth="3.2"
                  />
                </svg>
              </span>
            </motion.span>

            <motion.span
              initial={false}
              animate={{
                opacity: isScribbled ? 0.88 : 1,
                rotate: showT ? -3 : isScribbled ? 2 : 0,
              }}
              transition={{ duration: 0.24, ease: steppedEase(4) }}
              className="relative inline-block"
            >
              F
            </motion.span>

            {/* Sketchy stepped marigold brush scribble (#f19c29) with hand-drawn line boil */}
            <svg
              viewBox="0 0 88 112"
              aria-hidden="true"
              className="animate-hand-boil pointer-events-none absolute -left-[22%] -top-[8%] w-[148%] h-[116%] overflow-visible"
            >
              <motion.path
                d="M12 36 C 28 24, 48 16, 72 14 C 52 30, 26 44, 8 56"
                fill="none"
                stroke="#f19c29"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={
                  isScribbled
                    ? { pathLength: 1, opacity: 0.95 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={
                  isScribbled
                    ? { duration: 0.22, ease: steppedEase(5) }
                    : { duration: 0.16, ease: steppedEase(3) }
                }
              />
              <motion.path
                d="M14 58 C 36 46, 56 38, 76 34 C 54 52, 30 66, 10 80"
                fill="none"
                stroke="#f19c29"
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={
                  isScribbled
                    ? { pathLength: 1, opacity: 0.96 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={
                  isScribbled
                    ? { duration: 0.22, delay: 0.15, ease: steppedEase(5) }
                    : { duration: 0.16, ease: steppedEase(3) }
                }
              />
              <motion.path
                d="M18 84 C 38 72, 56 64, 70 58 C 52 76, 36 90, 22 102"
                fill="none"
                stroke="#f19c29"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={
                  isScribbled
                    ? { pathLength: 1, opacity: 0.92 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={
                  isScribbled
                    ? { duration: 0.2, delay: 0.3, ease: steppedEase(5) }
                    : { duration: 0.16, ease: steppedEase(3) }
                }
              />
            </svg>
          </span>

          <span className="ml-[0.02em]">antastic</span>
        </span>

        {/* Limelight "Christmas" display */}
        <span className="font-deco block text-[2.95rem] sm:text-[4.25rem] lg:text-[4.75rem] xl:text-[5.25rem] leading-[0.94] tracking-[-0.015em] text-ink drop-shadow-[0_3px_0_rgba(241,156,41,0.32)]">
          Christmas
        </span>
      </h1>

      <p className="mt-5 text-center lg:text-left font-deco text-lg sm:text-xl tracking-wide text-ink/80">
        Rafael Atantya
      </p>
    </div>
  )
}
