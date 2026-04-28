import React, { useRef, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import { rectSdf, distanceToInfluence } from '@/hooks/useSdfField'
import styles from './Slide08FormLayout.module.scss'

interface FieldProps {
  id: string
  label: string
  type?: string
  placeholder: string
  span?: 'full' | 'half'
}

const FIELDS: FieldProps[] = [
  { id: 'f-name',    label: 'Full Name',     placeholder: 'Ada Lovelace',       span: 'half' },
  { id: 'f-email',   label: 'Email',         placeholder: 'ada@babbage.io',     span: 'half' },
  { id: 'f-title',   label: 'Project Title', placeholder: 'Force-Field Grid',   span: 'full' },
  { id: 'f-stack',   label: 'Stack',         placeholder: 'React, R3F, SCSS…',  span: 'half' },
  { id: 'f-budget',  label: 'Budget',        type: 'number', placeholder: '9000', span: 'half' },
  { id: 'f-message', label: 'Message',       placeholder: 'Describe the field…', span: 'full' },
]

function SdfInput({ field }: { field: FieldProps }) {
  const ref    = useRef<HTMLDivElement>(null)
  const mouseX = useSdfStore(s => s.mouseX)
  const mouseY = useSdfStore(s => s.mouseY)
  const fs     = useSdfStore(s => s.fieldStrength)
  const fr     = useSdfStore(s => s.fieldRadius)
  const scSpring = useSpring(1, { stiffness: 200, damping: 22 })

  useEffect(() => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dist = rectSdf(rect, mouseX, mouseY)
    const inf  = distanceToInfluence(dist, fr) * fs
    scSpring.set(1 + inf * 0.02)
  }, [mouseX, mouseY, fs, fr, scSpring])

  const Tag = field.label === 'Message' ? 'textarea' : 'input'

  return (
    <motion.div
      ref={ref}
      className={`${styles.field} ${field.span === 'full' ? styles.fieldFull : ''}`}
      style={{ scale: scSpring }}
    >
      <label className={styles.label} htmlFor={field.id}>{field.label}</label>
      {Tag === 'textarea' ? (
        <textarea
          id={field.id}
          className={styles.input}
          placeholder={field.placeholder}
          rows={4}
        />
      ) : (
        <input
          id={field.id}
          type={field.type ?? 'text'}
          className={styles.input}
          placeholder={field.placeholder}
        />
      )}
    </motion.div>
  )
}

export function Slide08FormLayout() {
  return (
    <section className={styles.root} aria-label="Form Layout slide">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className="label">08 — Flexbox Form</span>
          <h2 className={styles.title}>Contact Form</h2>
          <p className={styles.desc}>
            Input fields subtly scale up on cursor proximity. The layout uses
            Flex column with a nested 2-col grid for paired fields.
          </p>
        </header>

        <form className={styles.form} onSubmit={e => e.preventDefault()} noValidate>
          <div className={styles.grid}>
            {FIELDS.map(f => <SdfInput key={f.id} field={f} />)}
          </div>

          <div className={styles.actions}>
            <button id="form-reset" type="reset" className={styles.btnSecondary}>
              Reset
            </button>
            <button id="form-submit" type="submit" className={styles.btnPrimary}>
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
