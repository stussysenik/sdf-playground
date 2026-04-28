import React from 'react'
import styles from './Slide04HolyGrail.module.scss'

const NAV_LINKS = ['Overview', 'Flexbox', 'Grid', 'Motion', 'SDF', 'R3F']

export function Slide04HolyGrail() {
  return (
    <section className={styles.root} aria-label="Holy Grail layout slide">
      {/* ── Header ─────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.logo}>SDF/</div>
        <nav className={styles.topNav} aria-label="Top navigation">
          {NAV_LINKS.map(l => (
            <a key={l} href="#" className={styles.topLink}>{l}</a>
          ))}
        </nav>
        <span className="label" style={{ display: 'flex', alignItems: 'center' }}>04</span>
      </header>

      {/* ── Body: sidebar + main + aside ───── */}
      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <span className="label" style={{ marginBottom: 'var(--space-6)', display: 'block' }}>
            Sidebar
          </span>
          <nav aria-label="Sidebar navigation">
            <ul className={styles.sideLinks}>
              {['Introduction', 'Layout Model', 'Flow', 'Stacking', 'Writing Mode'].map(l => (
                <li key={l}><a href="#" className={styles.sideLink}>{l}</a></li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className={styles.main}>
          <h2 className={styles.mainTitle}>Holy Grail Layout</h2>
          <p className={styles.mainBody}>
            The canonical web layout: header · sidebar · main · aside · footer.
            Here realised with pure Flexbox—no CSS Grid hacks, no absolute
            positioning. This is the chassis for every serious document UI.
          </p>
          <div className={styles.codeBadge}>
            <code>display: flex; flex-direction: row;</code>
          </div>
          <div className={styles.featGrid}>
            {['Accessible', 'Responsive', 'No JS', 'Semantic', 'WCAG AA', 'SEO-ready'].map(f => (
              <div key={f} className={styles.feat}>{f}</div>
            ))}
          </div>
        </main>

        <aside className={styles.rightAside}>
          <span className="label" style={{ marginBottom: 'var(--space-6)', display: 'block' }}>
            TOC
          </span>
          <ul className={styles.toc}>
            {['Overview', 'Structure', 'Flex model', 'Gotchas', 'References'].map(t => (
              <li key={t} className={styles.tocItem}><a href="#">{t}</a></li>
            ))}
          </ul>
        </aside>
      </div>

      {/* ── Footer ─────────────────────────── */}
      <footer className={styles.footer}>
        <span className="mono-tag">SDF Playground · Holy Grail Layout · Flexbox</span>
        <span className="mono-tag">© 2026</span>
      </footer>
    </section>
  )
}
