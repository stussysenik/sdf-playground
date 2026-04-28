import { create } from 'zustand'

// Immutable state shape — pure data, no methods that mutate in-place
export interface SdfState {
  // ── navigation ──────────────────────────────────────────
  activeSlide: number
  totalSlides: number

  // ── SDF field parameters ─────────────────────────────────
  fieldStrength: number   // 0..1  how strongly cursor field affects layout
  fieldRadius:   number   // px    effective radius of the field

  // ── live cursor position (updated by useMouseTrack) ──────
  mouseX: number
  mouseY: number

  // ── actions (pure transitions, no mutation) ──────────────
  goNext:   () => void
  goPrev:   () => void
  goTo:     (index: number) => void
  setField: (strength: number, radius?: number) => void
  setMouse: (x: number, y: number) => void
}

export const useSdfStore = create<SdfState>((set, _get) => ({
  activeSlide:   0,
  totalSlides:   10,
  fieldStrength: 0.5,
  fieldRadius:   200,
  mouseX:        0,
  mouseY:        0,

  goNext: () =>
    set(s => ({ activeSlide: Math.min(s.activeSlide + 1, s.totalSlides - 1) })),

  goPrev: () =>
    set(s => ({ activeSlide: Math.max(s.activeSlide - 1, 0) })),

  goTo: (index) =>
    set(s => ({ activeSlide: Math.max(0, Math.min(index, s.totalSlides - 1)) })),

  setField: (strength, radius) =>
    set(() => ({
      fieldStrength: Math.max(0, Math.min(1, strength)),
      ...(radius !== undefined ? { fieldRadius: radius } : {}),
    })),

  setMouse: (x, y) => set(() => ({ mouseX: x, mouseY: y })),
}))
