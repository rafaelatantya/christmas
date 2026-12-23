import { ArrowUpRight } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { EP_INFO, STREAMING_PLATFORMS } from '../data/epData'
import { PlatformIcon } from './PlatformIcon'

export function ListenSection() {
  const prefersReducedMotion = useReducedMotion()
  const [embedLoaded, setEmbedLoaded] = useState(false)

  return (
    <section
      id="listen"
      aria-label="Listen on streaming platforms and preview EP setlist"
      className="pt-4 pb-20 sm:pt-6 sm:pb-28 px-5 sm:px-10"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Listen On heading + platform pills */}
        <div className="text-center">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-deco text-3xl sm:text-5xl text-ink tracking-tight"
          >
            Listen on
          </motion.h2>

          <div className="mt-9 sm:mt-11 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {STREAMING_PLATFORMS.map((platform, idx) => (
              <motion.a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-center justify-center gap-3 rounded-full border border-ink/20 bg-ink px-6 py-4 text-base font-semibold text-paper shadow-[0_14px_30px_-12px_rgba(8,3,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-photo hover:shadow-[0_18px_36px_-12px_rgba(8,3,75,0.45)] active:scale-[0.97] whitespace-nowrap"
              >
                <PlatformIcon
                  platform={platform.id}
                  className="h-5 w-5 text-amber transition-transform duration-200 group-hover:scale-110"
                />
                <span>{platform.name}</span>
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  className="text-paper/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber"
                />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Styled Spotify Setlist Preview Frame blended into the vintage navy & cream palette */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 mx-auto max-w-2xl"
        >
          <div className="rounded-2xl border border-ink/20 bg-ink p-3 sm:p-4 shadow-[0_24px_54px_-16px_rgba(8,3,75,0.36)]">
            {/* Minimal vintage sleeve strip above the embed */}
            <div className="flex items-center justify-between px-2 pb-3 text-xs text-paper/80">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-3 items-end gap-[2px]"
                >
                  <span className="eq-bar-1 w-[2px] h-full rounded-full bg-amber origin-bottom" />
                  <span className="eq-bar-2 w-[2px] h-full rounded-full bg-amber origin-bottom" />
                  <span className="eq-bar-3 w-[2px] h-full rounded-full bg-amber origin-bottom" />
                </span>
                <span className="font-deco text-sm tracking-wide text-cream-display">
                  Setlist
                </span>
              </div>
              <span className="font-medium text-paper/65">
                4 Tracks &middot; 13:49
              </span>
            </div>

            {/* Embedded Spotify Album Player (dark theme seamlessly nested in midnight navy frame) */}
            <div className="relative overflow-hidden rounded-xl bg-[#121212] min-h-[352px]">
              {!embedLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 flex flex-col justify-between p-5 bg-ink-photo animate-pulse"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-lg bg-paper/15" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-44 rounded bg-paper/15" />
                      <div className="h-3 w-28 rounded bg-paper/10" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-9 w-full rounded-lg bg-paper/10" />
                    <div className="h-9 w-full rounded-lg bg-paper/10" />
                    <div className="h-9 w-full rounded-lg bg-paper/10" />
                    <div className="h-9 w-full rounded-lg bg-paper/10" />
                  </div>
                </div>
              )}

              <iframe
                title={`${EP_INFO.title} setlist preview on Spotify`}
                src={EP_INFO.spotifyEmbedUrl}
                width="100%"
                height="352"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                onLoad={() => setEmbedLoaded(true)}
                className="relative z-20 block w-full rounded-xl border-0"
                style={{
                  filter: 'sepia(0.14) saturate(0.95) contrast(1.02)',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
