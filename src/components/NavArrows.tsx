import React from 'react'
import { useSdfStore } from '@/store/sdfStore'
import styles from './NavArrows.module.scss'

export function NavArrows() {
  const { goNext, goPrev, activeSlide, totalSlides } = useSdfStore()
  const isFirst = activeSlide === 0
  const isLast  = activeSlide === totalSlides - 1

  return (
    <div className={styles.arrows}>
      <button
        id="nav-prev"
        className={styles.arrow}
        onClick={goPrev}
        disabled={isFirst}
        aria-label="Previous slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        id="nav-next"
        className={styles.arrow}
        onClick={goNext}
        disabled={isLast}
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  )
}
