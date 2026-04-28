import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide05CardMosaic.module.scss'

const CARDS = [
  { id: 0, span: 2, label: 'Type System',     sub: 'Foundation',  size: 'large' },
  { id: 1, span: 1, label: 'Color Tokens',    sub: 'OKLCH Palette', size: 'normal' },
  { id: 2, span: 1, label: 'Grid Engine',     sub: 'CSS Grid',      size: 'normal' },
  { id: 3, span: 1, label: 'SDF Distance',    sub: 'Math Core',     size: 'normal' },
  { id: 4, span: 2, label: 'Motion Physics',  sub: 'Framer Springs', size: 'large' },
  { id: 5, span: 1, label: 'Zustand State',   sub: 'MVU Store',     size: 'normal' },
  { id: 6, span: 1, label: 'Hono API',        sub: 'REST Presets',  size: 'normal' },
  { id: 7, span: 1, label: 'R3F Canvas',      sub: '3D SDF',        size: 'normal' },
]

function MosaicCard({ card }: { card: typeof CARDS[0] }) {
  const ref    = useRef<HTMLDivElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)
  const radSpring = useSpring(4, { stiffness: 80, damping: 18 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    radSpring.set(4 + inf * 60)
  }, [mouseX, mouseY, fs, fr, radSpring])

  return (
    <motion.div
      ref={ref}
      className={`${styles.card} ${styles[`span${card.span}`]}`}
      style={{ borderRadius: radSpring }}
    >
      <span className={styles.num}>{String(card.id + 1).padStart(2, '0')}</span>
      <div className={styles.cardBody}>
        <strong className={styles.cardLabel}>{card.label}</strong>
        <span className={styles.cardSub}>{card.sub}</span>
      </div>
    </motion.div>
  )
}

export function Slide05CardMosaic() {
  return (
    <section className={styles.root} aria-label="Card Mosaic slide">
      <header className={styles.header}>
        <span className="label">05 — CSS Grid auto-dense</span>
        <h2 className={styles.title}>Card Mosaic</h2>
        <p className={styles.desc}>
          <code>grid-auto-flow: dense</code> packs smart-spanning cards.
          Cursor proximity morphs border-radius via the SDF field.
        </p>
      </header>

      <div className={styles.mosaic}>
        {CARDS.map(c => <MosaicCard key={c.id} card={c} />)}
      </div>
    </section>
  )
}
