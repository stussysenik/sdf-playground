import React from 'react'
import { useSdfStore } from '@/store/sdfStore'
import styles from './FieldKnob.module.scss'

export function FieldKnob() {
  const { fieldStrength, fieldRadius, setField } = useSdfStore()

  return (
    <div className={styles.knob} id="field-knob">
      <div className={styles.row}>
        <label htmlFor="strength-slider" className={styles.labelText}>
          Field Strength
        </label>
        <span className={styles.value}>{(fieldStrength * 100).toFixed(0)}%</span>
      </div>
      <input
        id="strength-slider"
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={fieldStrength}
        onChange={e => setField(parseFloat(e.target.value), fieldRadius)}
        className={styles.slider}
      />

      <div className={styles.row} style={{ marginTop: '8px' }}>
        <label htmlFor="radius-slider" className={styles.labelText}>
          Field Radius
        </label>
        <span className={styles.value}>{fieldRadius}px</span>
      </div>
      <input
        id="radius-slider"
        type="range"
        min={50}
        max={500}
        step={10}
        value={fieldRadius}
        onChange={e => setField(fieldStrength, parseFloat(e.target.value))}
        className={styles.slider}
      />
    </div>
  )
}
