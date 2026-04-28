import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide02GooeyNav.module.scss'

const NAV_ITEMS = ['Home', 'Work', 'About', 'Process', 'Contact', 'Lab']

function GooeyNavItem({ label }: { label: string }) {
  const ref   = useRef<HTMLLIElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)

  const sc  = useSpring(1,    { stiffness: 200, damping: 22 })
  const rad = useSpring(4,    { stiffness: 100, damping: 20 })
  const pad = useSpring(16,   { stiffness: 100, damping: 20 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    sc.set(1 + inf * 0.15)
    rad.set(4 + inf * 9995)   // approaches pill shape
    pad.set(16 + inf * 24)    // padding expands
  }, [mouseX, mouseY, fs, fr, sc, rad, pad])

  return (
    <motion.li
      ref={ref}
      className={styles.navItem}
      style={{ scale: sc, borderRadius: rad, paddingLeft: pad, paddingRight: pad }}
    >
      {label}
    </motion.li>
  )
}

export function Slide02GooeyNav() {
  return (
    <section className={styles.root} aria-label="Gooey Nav slide">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className="label">02 — Flexbox</span>
          <h2 className={styles.title}>Gooey Navbar</h2>
          <p className={styles.desc}>
            Items near the cursor inflate their padding and morph toward a pill shape.
            At full strength, adjacent items "melt" together via the CSS blob trick.
          </p>
        </header>

        {/* Standard nav */}
        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label="Demo navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map(l => <GooeyNavItem key={l} label={l} />)}
            </ul>
          </nav>
        </div>

        {/* Classic CSS blob filter nav */}
        <div className={styles.blobSection}>
          <span className="label" style={{ marginBottom: '16px', display: 'block' }}>
            blur + contrast blob trick
          </span>
          <div className={styles.blobWrap}>
            <div className={styles.blobContainer}>
              {NAV_ITEMS.map(l => (
                <div key={l} className={styles.blobItem}>{l}</div>
              ))}
            </div>
          </div>
        </div>

        <p className={styles.note} aria-hidden>
          <code>filter: blur(12px) contrast(20)</code> on the wrapper — items merge when close
        </p>
      </div>
    </section>
  )
}
