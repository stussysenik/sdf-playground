import React, { useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSdfStore } from '@/store/sdfStore'
import styles from './SlideShell.module.scss'

type SlideComponent = React.ComponentType

interface SlideShellProps {
  slideComponents: readonly SlideComponent[]
}

const variants = {
  enter: (_dir: number) => ({ x: '100vw', opacity: 0 }),
  center:                 { x: 0, opacity: 1 },
  exit:  (_dir: number) => ({ x: '-100vw', opacity: 0 }),
}

const transition = { duration: 0.55, ease: [0.77, 0, 0.175, 1] }

export function SlideShell({ slideComponents }: SlideShellProps) {
  const { activeSlide, goNext, goPrev } = useSdfStore()

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext()
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goPrev()
    },
    [goNext, goPrev]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  const ActiveSlide = slideComponents[activeSlide]

  return (
    <div className={styles.shell}>
      <AnimatePresence mode="wait" custom={1}>
        <motion.div
          key={activeSlide}
          className={styles.slide}
          custom={1}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
        >
          <ActiveSlide />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
