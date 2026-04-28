import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide06SidebarShell.module.scss'

const MENU_ITEMS = [
  { label: 'Dashboard',  icon: '⬛' },
  { label: 'Components', icon: '◻' },
  { label: 'Tokens',     icon: '◈' },
  { label: 'Motion',     icon: '◎' },
  { label: 'SDF Editor', icon: '◉' },
  { label: 'Settings',   icon: '⊞' },
]

export function Slide06SidebarShell() {
  const sidebarRef = useRef<HTMLElement>(null)
  const mouseX     = useSdfStore(s => s.mouseX)
  const mouseY     = useSdfStore(s => s.mouseY)
  const fs         = useSdfStore(s => s.fieldStrength)
  const fr         = useSdfStore(s => s.fieldRadius)

  const widthSpring = useSpring(240, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!sidebarRef.current) return
    const rect = sidebarRef.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    // shrinks toward nav-rail (64px) as cursor moves far away
    widthSpring.set(64 + (240 - 64) * (0.3 + inf * 0.7))
  }, [mouseX, mouseY, fs, fr, widthSpring])

  return (
    <section className={styles.root} aria-label="Sidebar Shell slide">
      {/* ── Sidebar ─────────── */}
      <motion.aside
        ref={sidebarRef}
        className={styles.sidebar}
        style={{ width: widthSpring }}
      >
        <div className={styles.sidebarTop}>
          <div className={styles.logoMark}>S/</div>
        </div>
        <nav aria-label="Sidebar menu">
          <ul className={styles.menu}>
            {MENU_ITEMS.map((item) => (
              <li key={item.label} className={styles.menuItem}>
                <span className={styles.icon}>{item.icon}</span>
                <motion.span
                  className={styles.menuLabel}
                  style={{ opacity: widthSpring }}
                >
                  {item.label}
                </motion.span>
              </li>
            ))}
          </ul>
        </nav>
      </motion.aside>

      {/* ── Main ────────────── */}
      <main className={styles.main}>
        <header className={styles.mainHeader}>
          <span className="label">06 — Flexbox Sidebar Shell</span>
          <h2 className={styles.title}>Proximity Collapse</h2>
        </header>

        <p className={styles.body}>
          The sidebar width is a spring mapped to the SDF influence of your cursor.
          Move the cursor toward the sidebar — it expands. Move away — it collapses
          toward a minimal icon rail. Full width: <strong>240px</strong>, rail: <strong>64px</strong>.
        </p>

        <div className={styles.grid}>
          {['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'].map(l => (
            <div key={l} className={styles.contentCard}>
              <strong>{l}</strong>
              <span className="mono-tag">{Math.round(Math.random() * 900 + 100)}</span>
            </div>
          ))}
        </div>
      </main>
    </section>
  )
}
