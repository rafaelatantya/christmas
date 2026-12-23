import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useState, type PointerEvent } from 'react'
import { EP_INFO } from '../data/epData'

interface VinylShowcaseProps {
  onTriggerTreeRain: () => void
  burstCount: number
}

/**
 * Interactive 3D Lenticular EP Cover + Playing Turntable Vinyl + Default Christmas Tree Pop-Up:
 * - On load: vinyl slides smoothly out, tonearm drops, record spins, and the vintage Christmas tree peeks out.
 * - Clicking/tapping the cover or vinyl gives a joyful bounce and rains mini Christmas trees across the screen!
 */
export function VinylShowcase({
  onTriggerTreeRain,
  burstCount,
}: VinylShowcaseProps) {
  const prefersReducedMotion = useReducedMotion()
  const [stage, setStage] = useState<'sleeved' | 'sliding' | 'playing'>(
    prefersReducedMotion ? 'playing' : 'sleeved',
  )
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage('playing')
      return
    }

    const slideTimer = window.setTimeout(() => setStage('sliding'), 700)
    const playTimer = window.setTimeout(() => setStage('playing'), 1450)

    return () => {
      window.clearTimeout(slideTimer)
      window.clearTimeout(playTimer)
    }
  }, [prefersReducedMotion])

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 22 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9])
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%'])
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%'])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    setIsHovered(false)
  }

  const isOut = stage === 'sliding' || stage === 'playing'
  const isPlaying = stage === 'playing'

  return (
    <div
      className="relative mx-auto w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[480px] pr-[102px] sm:pr-[148px] lg:pr-[164px]"
      style={{ perspective: 1150 }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
    >
      {/* Vintage Christmas Tree peeking out behind the top-left of the sleeve by default */}
      <motion.div
        key={burstCount}
        aria-hidden="true"
        initial={
          prefersReducedMotion
            ? { opacity: 1, y: 0, scale: 1, rotate: -4 }
            : burstCount > 0
              ? { opacity: 1, y: -12, scale: 1.12, rotate: -9 }
              : { opacity: 0, y: 42, scale: 0.6, rotate: -10 }
        }
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -4 }}
        transition={{
          type: 'spring',
          stiffness: 230,
          damping: 15,
          delay: burstCount === 0 ? 0.55 : 0,
        }}
        className="pointer-events-none absolute -top-16 sm:-top-[5.5rem] left-4 sm:left-6 z-[5] w-24 sm:w-28"
      >
        <svg
          viewBox="0 0 120 132"
          className="w-full h-auto drop-shadow-[0_10px_16px_rgba(8,3,75,0.22)] overflow-visible"
        >
          <motion.path
            d="M60 4 L64.5 15 L76 15.8 L67.2 23.2 L70 34.5 L60 28.2 L50 34.5 L52.8 23.2 L44 15.8 L55.5 15 Z"
            fill="#f19c29"
            stroke="#08034b"
            strokeWidth="2.5"
            strokeLinejoin="round"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.14, 1], rotate: [-4, 6, -4] }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '60px 20px' }}
          />
          <path
            d="M60 28 L86 64 L74 64 L96 94 L82 94 L106 124 L14 124 L38 94 L24 94 L46 64 L34 64 Z"
            fill="#08034b"
            stroke="#ffecc3"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M42 62 Q60 72 78 62 M30 92 Q60 105 90 92"
            fill="none"
            stroke="#fde9be"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="1 5"
          />
          {[
            { cx: 52, cy: 52, r: 4, delay: 0 },
            { cx: 69, cy: 56, r: 3.5, delay: 0.4 },
            { cx: 44, cy: 82, r: 4.2, delay: 0.8 },
            { cx: 62, cy: 78, r: 3.8, delay: 0.2 },
            { cx: 77, cy: 86, r: 4, delay: 0.6 },
            { cx: 36, cy: 110, r: 4.5, delay: 0.3 },
            { cx: 60, cy: 108, r: 4.2, delay: 0.7 },
            { cx: 84, cy: 112, r: 4, delay: 0.1 },
          ].map((dot, i) => (
            <motion.circle
              key={i}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={i % 2 === 0 ? '#f19c29' : '#ffecc3'}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.45, 1, 0.45], scale: [0.85, 1.18, 0.85] }
              }
              transition={{
                duration: 1.4,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Spinning Vinyl Disc sliding out & playing by default */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          x: isOut ? '0%' : '-36%',
          scale: isOut ? 1 : 0.88,
          opacity: isOut ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 95,
          damping: 18,
          mass: 1.05,
        }}
        onClick={onTriggerTreeRain}
        className="absolute top-1/2 right-3 sm:right-5 -translate-y-1/2 w-[66%] sm:w-[68%] aspect-square rounded-full cursor-pointer"
      >
        <div
          className={`relative w-full h-full rounded-full shadow-[0_20px_44px_rgba(8,3,75,0.34)] border border-ink-photo/90 flex items-center justify-center ${
            isPlaying ? 'animate-vinyl-spin-fast' : ''
          }`}
          style={{
            background:
              'repeating-radial-gradient(circle at center, #08034b 0px, #08034b 2.5px, #1b1560 3.5px, #0d084f 5.5px)',
          }}
        >
          <div
            className="absolute inset-0 rounded-full opacity-40"
            style={{
              background:
                'conic-gradient(from 40deg, transparent 0deg, rgba(253,233,190,0.42) 32deg, transparent 68deg, transparent 185deg, rgba(241,156,41,0.34) 220deg, transparent 260deg)',
            }}
          />

          <div className="relative z-10 w-[35%] h-[35%] rounded-full bg-amber border-[3px] sm:border-4 border-paper flex flex-col items-center justify-center text-center shadow-inner">
            <span className="font-deco text-[6.5px] sm:text-[8.5px] leading-none text-ink tracking-wider">
              ATANTYA
            </span>
            <span className="mt-1 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-ink border border-paper/70" />
            <span className="mt-0.5 font-brush text-[7.5px] sm:text-[9.5px] leading-none text-ink">
              33 RPM
            </span>
          </div>
        </div>
      </motion.div>

      {/* Turntable Tonearm resting on the vinyl groove */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isOut ? 1 : 0,
          scale: isOut ? 1 : 0.85,
        }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute -top-2 sm:-top-3 right-0 sm:right-1 z-20 w-16 sm:w-20 h-36 sm:h-48"
      >
        <div className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-ink border-2 border-amber shadow-[0_6px_14px_rgba(8,3,75,0.3)] flex items-center justify-center">
          <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-paper" />
        </div>

        <motion.svg
          viewBox="0 0 80 190"
          className="absolute inset-0 w-full h-full overflow-visible"
          style={{ transformOrigin: '60px 20px' }}
          initial={false}
          animate={{
            rotate: isPlaying ? 18 : -10,
          }}
          transition={{
            type: 'spring',
            stiffness: 110,
            damping: 16,
          }}
        >
          <path
            d="M 60 20 L 58 112 L 42 148"
            fill="none"
            stroke="#08034b"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 60 20 L 58 112 L 42 148"
            fill="none"
            stroke="#f19c29"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <rect
            x="33"
            y="142"
            width="13"
            height="22"
            rx="3"
            transform="rotate(22 40 153)"
            fill="#08034b"
            stroke="#fde9be"
            strokeWidth="1.5"
          />
          <circle cx="36" cy="161" r="2.6" fill="#f19c29" />
        </motion.svg>
      </motion.div>

      {/* 3D Lenticular EP Cover Sleeve: Click/tap triggers falling Christmas trees */}
      <motion.button
        type="button"
        onClick={onTriggerTreeRain}
        aria-label="Drop falling Christmas trees"
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 block aspect-square w-full rounded-xl border border-ink/15 bg-paper shadow-[0_24px_56px_-12px_rgba(8,3,75,0.32)] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
      >
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <img
            src={EP_INFO.coverImage}
            alt="A Tantastic Christmas EP cover art by Rafael Atantya"
            width={1024}
            height={1024}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-ink/15 via-paper-light/25 to-transparent"
          />

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(255,244,218,0.28) 0%, transparent 62%)',
                left: sheenX,
                top: sheenY,
              }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-[95%] w-[95%]"
            />
          )}
        </div>

        {!prefersReducedMotion && (
          <img
            src={EP_INFO.coverChristmasLayer}
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
            style={{
              transform: isHovered ? 'translateZ(12px)' : 'translateZ(2px)',
              transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover rounded-xl"
          />
        )}

        {!prefersReducedMotion && (
          <img
            src={EP_INFO.coverRafaelLayer}
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
            style={{
              transform: isHovered ? 'translateZ(26px)' : 'translateZ(4px)',
              filter: isHovered
                ? 'drop-shadow(0 10px 14px rgba(8, 3, 75, 0.28))'
                : 'drop-shadow(0 0 0 rgba(8, 3, 75, 0))',
              transition:
                'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), filter 320ms ease',
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover rounded-xl"
          />
        )}
      </motion.button>
    </div>
  )
}
