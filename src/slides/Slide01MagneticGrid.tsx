import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide01MagneticGrid.module.scss'

const ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  label: `Component ${String(i + 1).padStart(2, '0')}`,
  sub:   ['Flexbox', 'Grid', 'SDF', 'Motion', 'Layout', 'Hook'][i % 6],
}))

function MagneticItem({ item }: { item: typeof ITEMS[0] }) {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)

  const tx = useSpring(0, { stiffness: 120, damping: 18 })
  const ty = useSpring(0, { stiffness: 120, damping: 18 })
  const sc = useSpring(1, { stiffness: 120, damping: 18 })
  const radSpring = useSpring(0, { stiffness: 80, damping: 20 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs

    // Push direction: normalise vector from mouse to item centre
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const vx = cx - mouseX
    const vy = cy - mouseY
    const mag = Math.sqrt(vx * vx + vy * vy) || 1

    const push = inf * 40
    tx.set((vx / mag) * push)
    ty.set((vy / mag) * push)
    sc.set(1 + inf * 0.08)
    radSpring.set(inf * 24) // px border-radius
  }, [mouseX, mouseY, fs, fr, tx, ty, sc, radSpring])

  return (
    <motion.div
      ref={ref}
      className={styles.item}
      style={{ x: tx, y: ty, scale: sc, borderRadius: radSpring }}
    >
      <span className={styles.num}>{String(item.id + 1).padStart(2, '0')}</span>
      <strong className={styles.name}>{item.label}</strong>
      <span className={styles.sub}>{item.sub}</span>
    </motion.div>
  )
}

export function Slide01MagneticGrid() {
  return (
    <section className={styles.root} aria-label="Magnetic Grid slide">
      <header className={styles.header}>
        <span className="label">01 — CSS Grid</span>
        <h2 className={styles.title}>Magnetic Grid</h2>
        <p className={styles.desc}>
          Items are "SDF objects" — they repel the cursor proportional to distance.
          Try the <strong>Field Strength</strong> slider.
        </p>
      </header>

      <div className={styles.grid}>
        {ITEMS.map(item => <MagneticItem key={item.id} item={item} />)}
      </div>
    </section>
  )
}
