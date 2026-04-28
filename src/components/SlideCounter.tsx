import React from 'react'
import { useSdfStore } from '@/store/sdfStore'
import styles from './SlideCounter.module.scss'

export function SlideCounter() {
  const { activeSlide, totalSlides, goTo } = useSdfStore()

  return (
    <div className={styles.counter}>
      <span className={styles.current}>
        {String(activeSlide + 1).padStart(2, '0')}
      </span>
      <span className={styles.divider} />
      <span className={styles.total}>
        {String(totalSlides).padStart(2, '0')}
      </span>

      {/* Dot nav */}
      <div className={styles.dots} role="tablist" aria-label="Slide navigation">
        {Array.from({ length: totalSlides }, (_, i) => (
          <button
            key={`slide-${i}`}
            id={`dot-${i}`}
            role="tab"
            aria-selected={i === activeSlide}
            aria-label={`Go to slide ${i + 1}`}
            className={`${styles.dot} ${i === activeSlide ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  )
}
