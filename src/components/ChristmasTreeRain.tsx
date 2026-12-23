import { MusicNote, MusicNotes, Snowflake } from '@phosphor-icons/react'
import { useReducedMotion } from 'motion/react'
import type { CSSProperties } from 'react'

export type FallingItemKind = 'tree' | 'snow' | 'note' | 'notes'

export interface FallingItem {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  spin: number
  kind: FallingItemKind
  variant: 'navy' | 'amber'
}

interface ChristmasTreeRainProps {
  items: FallingItem[]
}

/**
 * Vintage mini Christmas trees, snowflakes, and jazz music notes that shower
 * across the viewport whenever the visitor clicks or taps the cover / vinyl.
 */
export function ChristmasTreeRain({ items }: ChristmasTreeRainProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion || items.length === 0) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {items.map((item) => {
        const style = {
          left: `${item.left}%`,
          width: item.kind === 'tree' ? `${item.size}px` : undefined,
          animationDuration: `${item.duration}s`,
          animationDelay: `${item.delay}s`,
          '--flake-drift': `${item.drift}px`,
          '--tree-spin': `${item.spin}deg`,
        } as CSSProperties

        const fillBody = item.variant === 'navy' ? '#08034b' : '#1b1560'
        const strokeBody = item.variant === 'navy' ? '#ffecc3' : '#f19c29'
        const iconColor =
          item.variant === 'amber' ? 'text-amber/85' : 'text-ink/55'

        return (
          <div
            key={item.id}
            style={style}
            className="animate-tree-fall absolute top-0 will-change-transform"
          >
            {item.kind === 'tree' && (
              <svg
                viewBox="0 0 64 76"
                className="w-full h-auto drop-shadow-[0_4px_8px_rgba(8,3,75,0.18)]"
              >
                <path
                  d="M32 3 L34.6 9.2 L41.2 9.7 L36.1 14 L37.7 20.5 L32 16.9 L26.3 20.5 L27.9 14 L22.8 9.7 L29.4 9.2 Z"
                  fill="#f19c29"
                  stroke="#08034b"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M32 17 L47 36 L40 36 L52 52 L44 52 L57 67 L7 67 L20 52 L12 52 L24 36 L17 36 Z"
                  fill={fillBody}
                  stroke={strokeBody}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <rect x="28" y="66" width="8" height="7" rx="1.5" fill="#f19c29" />
                <circle cx="28" cy="33" r="2.4" fill="#f19c29" />
                <circle cx="38" cy="44" r="2.4" fill="#ffecc3" />
                <circle cx="24" cy="48" r="2.4" fill="#ffecc3" />
                <circle cx="33" cy="57" r="2.6" fill="#f19c29" />
                <circle cx="44" cy="60" r="2.3" fill="#f19c29" />
                <circle cx="21" cy="60" r="2.3" fill="#ffecc3" />
              </svg>
            )}

            {item.kind === 'snow' && (
              <Snowflake
                size={Math.round(item.size * 0.72)}
                weight="duotone"
                className={`${iconColor} drop-shadow-[0_2px_4px_rgba(8,3,75,0.14)]`}
              />
            )}

            {item.kind === 'note' && (
              <MusicNote
                size={Math.round(item.size * 0.75)}
                weight="fill"
                className={`${iconColor} drop-shadow-[0_2px_4px_rgba(8,3,75,0.14)]`}
              />
            )}

            {item.kind === 'notes' && (
              <MusicNotes
                size={Math.round(item.size * 0.78)}
                weight="fill"
                className={`${iconColor} drop-shadow-[0_2px_4px_rgba(8,3,75,0.14)]`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
