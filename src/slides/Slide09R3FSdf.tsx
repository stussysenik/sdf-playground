import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'
import { useSdfStore } from '@/store/sdfStore'
import styles from './Slide09R3FSdf.module.scss'

/** Primary SDF shape: a distorted sphere that reacts to fieldStrength */
function SdfSphere() {
  const meshRef  = useRef<THREE.Mesh>(null)
  const fs       = useSdfStore(s => s.fieldStrength)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.elapsedTime * 0.3
    meshRef.current.rotation.x = clock.elapsedTime * 0.15
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[1.2, 128, 128]} />
        <MeshDistortMaterial
          color="#0a0a0a"
          distort={fs * 0.9}
          speed={3}
          roughness={0.1}
          metalness={0.05}
        />
      </mesh>
    </Float>
  )
}

/** Boolean hole: a torus subtracted from the visual space */
function SdfTorus() {
  const ref = useRef<THREE.Mesh>(null)
  const fs  = useSdfStore(s => s.fieldStrength)

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.x = clock.elapsedTime * 0.6
    ref.current.rotation.z = clock.elapsedTime * 0.2
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3} floatingRange={[-0.2, 0.2]}>
      <mesh ref={ref} position={[2.5, 0, 0]}>
        <torusGeometry args={[0.7, 0.25 + fs * 0.2, 64, 64]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.2} wireframe={fs > 0.7} />
      </mesh>
    </Float>
  )
}

/** Boolean cube (SDF union demo) */
function SdfBox() {
  const ref = useRef<THREE.Mesh>(null)
  const fs  = useSdfStore(s => s.fieldStrength)

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.elapsedTime * -0.4
    ref.current.rotation.x = clock.elapsedTime * 0.25
  })

  return (
    <Float speed={1} rotationIntensity={0.6} floatIntensity={0.5} floatingRange={[-0.1, 0.3]}>
      <mesh ref={ref} position={[-2.5, 0.3, 0]}>
        <boxGeometry args={[1 + fs * 0.4, 1 + fs * 0.4, 1 + fs * 0.4]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.4} wireframe={fs > 0.5} />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#fff" />
      <SdfSphere />
      <SdfTorus />
      <SdfBox />
      <OrbitControls makeDefault enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </>
  )
}

export function Slide09R3FSdf() {
  const fs = useSdfStore(s => s.fieldStrength)

  return (
    <section className={styles.root} aria-label="R3F SDF slide">
      <header className={styles.header}>
        <span className="label">09 — React Three Fiber + Drei</span>
        <h2 className={styles.title}>3D SDF Geometry</h2>
        <p className={styles.desc}>
          Sphere: <code>MeshDistortMaterial</code> distortion driven by Field Strength.<br/>
          Box goes wireframe above 50%. Torus changes radius. Drag to orbit.
        </p>
      </header>

      <div className={styles.canvasWrap}>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          shadows
          dpr={[1, 2]}
        >
          <Scene />
        </Canvas>
      </div>

      {/* Stats overlay */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>distort</span>
          <span className={styles.statVal}>{(fs * 0.9).toFixed(2)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>torus radius</span>
          <span className={styles.statVal}>{(0.25 + fs * 0.2).toFixed(2)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>box scale</span>
          <span className={styles.statVal}>{(1 + fs * 0.4).toFixed(2)}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>wireframe</span>
          <span className={styles.statVal}>{fs > 0.5 ? 'ON' : 'OFF'}</span>
        </div>
      </div>
    </section>
  )
}
