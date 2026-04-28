import React, { Suspense, lazy } from 'react'
import { SlideShell } from '@/components/SlideShell'
import { NavArrows }  from '@/components/NavArrows'
import { SlideCounter } from '@/components/SlideCounter'
import { FieldKnob }  from '@/components/FieldKnob'
import { useMouseTrack } from '@/hooks/useMouseTrack'

import { Slide00Intro }         from '@/slides/Slide00Intro'
import { Slide01MagneticGrid }  from '@/slides/Slide01MagneticGrid'
import { Slide02GooeyNav }      from '@/slides/Slide02GooeyNav'
import { Slide03VariableSpace } from '@/slides/Slide03VariableSpace'
import { Slide04HolyGrail }     from '@/slides/Slide04HolyGrail'
import { Slide05CardMosaic }    from '@/slides/Slide05CardMosaic'
import { Slide06SidebarShell }  from '@/slides/Slide06SidebarShell'
import { Slide07DataTable }     from '@/slides/Slide07DataTable'
import { Slide08FormLayout }    from '@/slides/Slide08FormLayout'

// Lazy-load the heavy R3F slide
const Slide09R3FSdf = lazy(() =>
  import('@/slides/Slide09R3FSdf').then(m => ({ default: m.Slide09R3FSdf }))
)

// Pass components (not instances) so SlideShell renders with its own key
export const SLIDE_COMPONENTS = [
  Slide00Intro,
  Slide01MagneticGrid,
  Slide02GooeyNav,
  Slide03VariableSpace,
  Slide04HolyGrail,
  Slide05CardMosaic,
  Slide06SidebarShell,
  Slide07DataTable,
  Slide08FormLayout,
  // Wrapped lazy component
  function Slide09Wrapped() {
    return (
      <Suspense fallback={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100dvh', fontFamily: 'monospace' }}>
          Loading 3D…
        </div>
      }>
        <Slide09R3FSdf />
      </Suspense>
    )
  },
] as const

export default function App() {
  useMouseTrack()

  return (
    <>
      <SlideShell slideComponents={SLIDE_COMPONENTS} />
      <FieldKnob />
      <SlideCounter />
      <NavArrows />
    </>
  )
}
