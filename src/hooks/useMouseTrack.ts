import { useEffect } from 'react'
import { useSdfStore } from '@/store/sdfStore'

/**
 * Attaches a global mousemove listener and syncs coordinates into the Zustand
 * store. Mount this once at the application root.
 */
export function useMouseTrack() {
  const setMouse = useSdfStore(s => s.setMouse)

  useEffect(() => {
    const handler = (e: MouseEvent) => setMouse(e.clientX, e.clientY)
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [setMouse])
}
