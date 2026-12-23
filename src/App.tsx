import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChristmasTreeRain,
  type FallingItem,
  type FallingItemKind,
} from './components/ChristmasTreeRain'
import { FilmGrainOverlay } from './components/FilmGrainOverlay'
import { ListenSection } from './components/ListenSection'
import { TantasticTitle } from './components/TantasticTitle'
import { VinylShowcase } from './components/VinylShowcase'

const KIND_PATTERN: FallingItemKind[] = [
  'tree',
  'snow',
  'note',
  'tree',
  'notes',
  'snow',
  'tree',
  'note',
]

export function App() {
  const [items, setItems] = useState<FallingItem[]>([])
  const [burstCount, setBurstCount] = useState(0)
  const nextIdRef = useRef(1)
  const cleanupTimersRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      cleanupTimersRef.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const handleTriggerTreeRain = useCallback(() => {
    setBurstCount((c) => c + 1)

    const batchSize = 24
    const batchIds = new Set<number>()
    const newItems: FallingItem[] = Array.from({ length: batchSize }, (_, i) => {
      const id = nextIdRef.current++
      batchIds.add(id)
      const kind = KIND_PATTERN[i % KIND_PATTERN.length]
      const baseLeft = (i / batchSize) * 92 + 2
      const left = Math.min(95, Math.max(2, baseLeft + (Math.random() - 0.5) * 6))
      return {
        id,
        left,
        size:
          kind === 'tree'
            ? 28 + Math.round(Math.random() * 18)
            : 24 + Math.round(Math.random() * 14),
        duration: 3.0 + Math.random() * 1.9,
        delay: Math.random() * 0.7,
        drift: (Math.random() > 0.5 ? 1 : -1) * (18 + Math.random() * 34),
        spin: (Math.random() > 0.5 ? 1 : -1) * (120 + Math.round(Math.random() * 220)),
        kind,
        variant: i % 2 === 0 ? 'navy' : 'amber',
      }
    })

    // Cap total simultaneous items for smooth 60fps on desktop and mobile
    setItems((prev) => [...prev.slice(-48), ...newItems])

    const timer = window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => !batchIds.has(item.id)))
      cleanupTimersRef.current = cleanupTimersRef.current.filter((t) => t !== timer)
    }, 5800)

    cleanupTimersRef.current.push(timer)
  }, [])

  return (
    <div className="relative min-h-[100dvh] bg-paper text-ink">
      {/* Subtle analog paper grain cycling from Rafael's uploaded textures */}
      <FilmGrainOverlay />

      {/* Falling Christmas trees, snowflakes, and music notes triggered on cover/vinyl click */}
      <ChristmasTreeRain items={items} />

      <main className="relative z-10">
        {/* Spacious hero sized so "Listen on" naturally peeks near the bottom of the viewport */}
        <section className="min-h-[68dvh] sm:min-h-[72dvh] flex items-center justify-center px-6 sm:px-10 pt-14 pb-8 sm:pt-16 sm:pb-10">
          <div className="mx-auto w-full max-w-5xl grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex justify-center lg:justify-start">
              <TantasticTitle />
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <VinylShowcase
                onTriggerTreeRain={handleTriggerTreeRain}
                burstCount={burstCount}
              />
            </div>
          </div>
        </section>

        {/* Listen On + styled Spotify setlist preview */}
        <ListenSection />
      </main>
    </div>
  )
}

export default App
