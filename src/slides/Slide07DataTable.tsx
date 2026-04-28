import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide07DataTable.module.scss'

const ROWS = [
  { id: 1,  name: 'rectSdf',          type: 'fn',    returns: 'number', perf: '< 1µs' },
  { id: 2,  name: 'distanceToInfl',   type: 'fn',    returns: 'number', perf: '< 1µs' },
  { id: 3,  name: 'useSdfInfluence',  type: 'hook',  returns: 'fn',     perf: 'rAF'   },
  { id: 4,  name: 'useMouseTrack',    type: 'hook',  returns: 'void',   perf: 'rAF'   },
  { id: 5,  name: 'SdfStore',         type: 'store', returns: 'state',  perf: 'sync'  },
  { id: 6,  name: 'SlideShell',       type: 'comp',  returns: 'JSX',    perf: '16ms'  },
  { id: 7,  name: 'MagneticItem',     type: 'comp',  returns: 'JSX',    perf: '16ms'  },
  { id: 8,  name: 'GooeyNavItem',     type: 'comp',  returns: 'JSX',    perf: '16ms'  },
  { id: 9,  name: 'MosaicCard',       type: 'comp',  returns: 'JSX',    perf: '16ms'  },
  { id: 10, name: 'R3F SdfPlane',     type: 'mesh',  returns: 'THREE',  perf: 'GPU'   },
]

function TableRow({ row }: { row: typeof ROWS[0] }) {
  const ref    = useRef<HTMLTableRowElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)
  const pySpring = useSpring(10, { stiffness: 100, damping: 20 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    pySpring.set(10 + inf * 32)
  }, [mouseX, mouseY, fs, fr, pySpring])

  return (
    <motion.tr ref={ref} className={styles.row} style={{ paddingTop: pySpring, paddingBottom: pySpring }}>
      <td className={styles.cellNum}>{String(row.id).padStart(2, '0')}</td>
      <td className={styles.cellName}><code>{row.name}</code></td>
      <td className={styles.cellType}>
        <span className={`${styles.badge} ${styles[`badge_${row.type}`]}`}>{row.type}</span>
      </td>
      <td className={styles.cellReturns}><code>{row.returns}</code></td>
      <td className={styles.cellPerf}>{row.perf}</td>
    </motion.tr>
  )
}

export function Slide07DataTable() {
  return (
    <section className={styles.root} aria-label="Data Table slide">
      <header className={styles.header}>
        <span className="label">07 — CSS Grid Table</span>
        <h2 className={styles.title}>API Surface</h2>
        <p className={styles.desc}>
          Rows "breathe" — vertical padding expands as cursor approaches via SDF field.
        </p>
      </header>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.thead}>
              <th>#</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Returns</th>
              <th>Perf</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(row => <TableRow key={row.id} row={row} />)}
          </tbody>
        </table>
      </div>
    </section>
  )
}
