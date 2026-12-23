import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

type AnimStage = 'fantastic' | 'scribble' | 'tantastic'

/** Quantizes a 0..1 animation progress to discrete 15fps frames */
const stepped15 = (durationSec: number) => {
  const frames = Math.max(2, Math.round(durationSec * 15))
  return (t: number) => (t >= 1 ? 1 : Math.floor(t * frames) / frames)
}

/** Natural ease-out quantized to 15fps so the brush feels genuinely hand-drawn */
const naturalBrush15 = (durationSec: number) => {
  const frames = Math.max(3, Math.round(durationSec * 15))
  return (t: number) => {
    const q = t >= 1 ? 1 : Math.floor(t * frames) / frames
    return 1 - Math.pow(1 - q, 2)
  }
}

/** Gentle settling drop for the handwritten "T" at 15fps */
const naturalDrop15 = (t: number) => {
  const q = t >= 1 ? 1 : Math.floor(t * 6) / 6
  const c1 = 1.2
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(q - 1, 3) + c1 * Math.pow(q - 1, 2)
}

/**
 * Natural 15fps handwritten EP title:
 * "A Fantastic Christmas" stays steady like real ink on paper;
 * unhurried marigold brush strokes cross out "F" at 15fps, then "T" (with Santa hat) lands above it.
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
      // Hold "A Fantastic" cleanly (~1.1s), then slowly scribble across "F" (~1.15s)
      const t1 = window.setTimeout(() => setStage('scribble'), 1100)
      // Drop "T" naturally right after the 3rd brush stroke finishes
      const t2 = window.setTimeout(() => setStage('tantastic'), 2300)
      // Let "A Tantastic" rest cleanly before looping again
      const t3 = window.setTimeout(runCycle, 5200)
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
        {/* Static inked "A Fantastic" — only the brush scribble and "T" animate */}
        <span className="font-brush relative inline-flex items-baseline text-[3.35rem] sm:text-[4.8rem] lg:text-[5.4rem] xl:text-[5.9rem] leading-[0.95] text-ink pt-[1.16em] pb-1">
          <span className="mr-[0.2em]">A</span>

          <span className="relative inline-block">
            {/* Handwritten "T" with mini Santa hat dropping naturally at 15fps */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={
                showT
                  ? { opacity: 1, y: 0, scale: 1, rotate: -6 }
                  : { opacity: 0, y: -32, scale: 1.18, rotate: -14 }
              }
              transition={
                showT
                  ? { duration: 0.4, ease: naturalDrop15 }
                  : { duration: 0.27, ease: stepped15(0.27) }
              }
              className="font-brush absolute left-1/2 -translate-x-1/2 -top-[0.88em] text-[1.06em] leading-none text-ink pointer-events-none"
            >
              T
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
            </motion.span>

            {/* Completely steady letter "F" */}
            <span className="relative inline-block">F</span>

            {/* Unhurried, natural 15fps marigold brush scribble (#f19c29) */}
            <svg
              viewBox="0 0 88 112"
              aria-hidden="true"
              className="pointer-events-none absolute -left-[22%] -top-[8%] w-[148%] h-[116%] overflow-visible"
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
                    ? { duration: 0.46, ease: naturalBrush15(0.46) }
                    : { duration: 0.27, ease: stepped15(0.27) }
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
                    ? {
                        duration: 0.46,
                        delay: 0.36,
                        ease: naturalBrush15(0.46),
                      }
                    : { duration: 0.27, ease: stepped15(0.27) }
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
                    ? {
                        duration: 0.44,
                        delay: 0.72,
                        ease: naturalBrush15(0.44),
                      }
                    : { duration: 0.27, ease: stepped15(0.27) }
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
