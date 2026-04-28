import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide03VariableSpace.module.scss'

const CELLS = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  label: `Block ${i + 1}`,
}))

function SpaceCell({ id, label }: { id: number; label: string }) {
  const ref    = useRef<HTMLDivElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)

  const padSpring = useSpring(16, { stiffness: 80, damping: 18 })
  const radSpring = useSpring(0,  { stiffness: 80, damping: 18 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    padSpring.set(16 + inf * 64)
    radSpring.set(inf * 32)
  }, [mouseX, mouseY, fs, fr, padSpring, radSpring])

  return (
    <motion.div
      ref={ref}
      className={styles.cell}
      style={{ padding: padSpring, borderRadius: radSpring }}
      data-id={id}
    >
      <span className={styles.cellLabel}>{label}</span>
    </motion.div>
  )
}

export function Slide03VariableSpace() {
  return (
    <section className={styles.root} aria-label="Variable Space slide">
      <header className={styles.header}>
        <span className="label">03 — CSS Grid</span>
        <h2 className={styles.title}>Variable White Space</h2>
        <p className={styles.desc}>
          Padding inside each grid cell is mapped to the SDF field. Cursor proximity
          makes negative space physically <em>breathe</em>.
        </p>
      </header>

      <div className={styles.grid}>
        {CELLS.map(c => <SpaceCell key={c.id} {...c} />)}
      </div>
    </section>
  )
}
