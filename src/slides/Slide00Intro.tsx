import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import styles from './Slide00Intro.module.scss'

/**
 * Slide 00 — INTRO
 * Technique: Flexbox centered
 * SDF Twist: letter-spacing of the headline expands/contracts with cursor distance
 *            from the text block.
 */
export function Slide00Intro() {
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)
  const headRef = useRef<HTMLHeadingElement>(null)

  const springLetterSpacing = useSpring(-0.04, { stiffness: 60, damping: 20 })
  const springWordSpacing   = useSpring(0,     { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!headRef.current) return
    const rect = headRef.current.getBoundingClientRect()
    const dx = Math.max(rect.left - mouseX, 0, mouseX - rect.right)
    const dy = Math.max(rect.top  - mouseY, 0, mouseY - rect.bottom)
    const dist = Math.sqrt(dx * dx + dy * dy)
    const influence = Math.max(0, 1 - dist / fr) * fs
    springLetterSpacing.set(-0.04 + influence * 0.3)
    springWordSpacing.set(influence * 0.5)
  }, [mouseX, mouseY, fs, fr, springLetterSpacing, springWordSpacing])

  return (
    <section className={styles.root} aria-label="Intro slide">
      <div className={styles.inner}>
        {/* Grid rule */}
        <div className={styles.rule} />

        <div className={styles.meta}>
          <span className="label">SDF Playground</span>
          <span className="label">v1.0.0</span>
        </div>

        <motion.h1
          ref={headRef}
          className={styles.headline}
          style={{
            letterSpacing: springLetterSpacing,
            wordSpacing:   springWordSpacing,
          }}
        >
          Force-<br />Field<br />Grid
        </motion.h1>

        <p className={styles.sub}>
          A browsable component library where every layout is a<br />
          <strong>Signed Distance Field object</strong>. Move your cursor.
        </p>

        <div className={styles.stack}>
          {['React', 'Framer Motion', 'Zustand', 'TanStack', 'R3F', 'SCSS'].map(t => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>

        <p className={styles.hint}>
          <kbd>→</kbd> next &nbsp;·&nbsp; <kbd>←</kbd> prev &nbsp;·&nbsp;
          adjust <strong>Field Strength</strong> ↗
        </p>
      </div>
    </section>
  )
}
