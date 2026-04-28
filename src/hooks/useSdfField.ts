import { useCallback } from 'react'
import { useSdfStore } from '@/store/sdfStore'

/**
 * 2D SDF distance from a point (mouseX, mouseY) to the nearest edge of a rect.
 * Returns 0 when the point is inside the rect.
 */
export function rectSdf(
  rect: { left: number; right: number; top: number; bottom: number },
  px: number,
  py: number
): number {
  const dx = Math.max(rect.left - px, 0, px - rect.right)
  const dy = Math.max(rect.top  - py, 0, py - rect.bottom)
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Given a distance and fieldRadius, returns a 0..1 influence value.
 * 1.0 = cursor is exactly on the element; 0.0 = beyond fieldRadius.
 */
export function distanceToInfluence(dist: number, fieldRadius: number): number {
  if (fieldRadius <= 0) return 0
  return Math.max(0, 1 - dist / fieldRadius)
}

/**
 * Hook: compute a live SDF influence value for a DOM element.
 * Returns a function `measure(el: HTMLElement) => number` — call it inside a
 * requestAnimationFrame loop or a Framer Motion `useAnimationFrame`.
 */
export function useSdfInfluence() {
  const mouseX       = useSdfStore(s => s.mouseX)
  const mouseY       = useSdfStore(s => s.mouseY)
  const fieldStrength = useSdfStore(s => s.fieldStrength)
  const fieldRadius   = useSdfStore(s => s.fieldRadius)

  const measure = useCallback(
    (el: HTMLElement | null): number => {
      if (!el) return 0
      const rect = el.getBoundingClientRect()
      const dist = rectSdf(rect, mouseX, mouseY)
      const raw  = distanceToInfluence(dist, fieldRadius)
      return raw * fieldStrength
    },
    [mouseX, mouseY, fieldStrength, fieldRadius]
  )

  return measure
}
