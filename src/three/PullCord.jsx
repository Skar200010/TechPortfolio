import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { playGrab, playPull } from '../lib/sound'

const SHADE_Y = 4.62
const ROPE_TOP = 4.42
const BASE_LENGTH = 1.12
const MAX_STRETCH = 0.95

export default function PullCord({ isLit, interactive, onToggle, onPullingChange }) {
  const [hovered, setHovered] = useState(false)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ startY: 0, delta: 0, target: 0 })
  const progress = useRef(0)
  const ropeRef = useRef(null)
  const beadRef = useRef(null)
  const beadHitRef = useRef(null)
  const cordHitRef = useRef(null)
  const shadeRef = useRef(null)

  useEffect(() => () => {
    document.body.style.cursor = ''
  }, [])

  useEffect(() => {
    if (!dragging) return undefined
    const move = (event) => {
      const delta = Math.max(0, Math.min(220, event.clientY - drag.current.startY))
      drag.current.delta = delta
      drag.current.target = Math.min(1, delta / 150)
    }
    const finish = () => {
      const delta = drag.current.delta
      drag.current.target = 0
      drag.current.delta = 0
      setDragging(false)
      onPullingChange?.(false)
      document.body.style.cursor = hovered ? 'grab' : ''
      if (delta >= 44) {
        playPull()
        onToggle?.()
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', finish)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', finish)
    }
  }, [dragging, hovered, onToggle])

  const beginPull = (event) => {
    if (!interactive) return
    event.stopPropagation()
    drag.current.startY = event.clientY
    drag.current.delta = 0
    drag.current.target = 0
    setDragging(true)
    onPullingChange?.(true)
    playGrab()
    document.body.style.cursor = 'grabbing'
    event.target?.setPointerCapture?.(event.pointerId)
  }

  useFrame((_, dt) => {
    if (!ropeRef.current) return
    const damping = dragging ? 18 : 8
    progress.current = THREE.MathUtils.damp(
      progress.current,
      drag.current.target,
      damping,
      Math.min(dt, 0.05),
    )
    const length = BASE_LENGTH + progress.current * MAX_STRETCH
    const beadY = ROPE_TOP - length

    ropeRef.current.scale.y = length
    ropeRef.current.position.y = ROPE_TOP - length / 2
    if (beadRef.current) beadRef.current.position.y = beadY
    if (beadHitRef.current) beadHitRef.current.position.y = beadY
    if (cordHitRef.current) {
      cordHitRef.current.scale.y = length
      cordHitRef.current.position.y = ROPE_TOP - length / 2
    }
    if (shadeRef.current) {
      shadeRef.current.rotation.z = progress.current * 0.075
    }
  })

  const pointer = (enter) => (event) => {
    if (!interactive) return
    event.stopPropagation()
    setHovered(enter)
    if (!dragging) document.body.style.cursor = enter ? 'grab' : ''
  }

  return (
    <group position={[2.55, 0, 0.22]}>
      {/* canopy + fixed cord */}
      <mesh position={[0, 5.985, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.03, 20]} />
        <meshStandardMaterial color="#5e4128" roughness={0.7} />
      </mesh>
      <mesh position={[0, 5.32, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.33, 8]} />
        <meshStandardMaterial color="#6e5220" roughness={0.7} />
      </mesh>

      {/* shade */}
      <group ref={shadeRef} position={[0, SHADE_Y, 0]}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.15, 0.64, 0.36, 32, 1, true]} />
          <meshStandardMaterial
            color="#a8793b"
            roughness={0.5}
            metalness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.62, 0.022, 8, 40]} />
          <meshStandardMaterial color="#7c5a25" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshStandardMaterial
            color="#ffe7a0"
            emissive="#ffb000"
            emissiveIntensity={isLit ? 2.4 : 0.08}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshBasicMaterial
            color="#ffb000"
            transparent
            opacity={isLit ? 0.12 : 0.015}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* light cone */}
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.12, 1.8, 3.6, 32, 1, true]} />
        <meshBasicMaterial
          color="#ffb35c"
          transparent
          opacity={isLit ? 0.075 : 0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* pulldown cord */}
      <mesh ref={ropeRef} position={[0, ROPE_TOP - BASE_LENGTH / 2, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 1, 8]} />
        <meshStandardMaterial color="#6e5220" roughness={0.65} />
      </mesh>

      {/* invisible grab surface around the cord */}
      <mesh
        ref={cordHitRef}
        position={[0, ROPE_TOP - BASE_LENGTH / 2, 0]}
        onPointerDown={beginPull}
        onPointerOver={pointer(true)}
        onPointerOut={pointer(false)}
      >
        <cylinderGeometry args={[0.14, 0.14, 1, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* bead + tassel */}
      <group
        ref={beadRef}
        position={[0, ROPE_TOP - BASE_LENGTH, 0]}
        scale={hovered ? 1.18 : 1}
      >
        <mesh>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial
            color="#ffb000"
            emissive="#ffb000"
            emissiveIntensity={hovered ? 0.45 : 0.18}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0, -0.11, 0]}>
          <coneGeometry args={[0.055, 0.13, 12]} />
          <meshStandardMaterial color="#b06400" roughness={0.7} />
        </mesh>
        <mesh position={[-0.03, -0.15, 0]} rotation={[0, 0, 0.35]}>
          <coneGeometry args={[0.022, 0.1, 8]} />
          <meshStandardMaterial color="#6e5220" roughness={0.8} />
        </mesh>
        <mesh position={[0.03, -0.15, 0]} rotation={[0, 0, -0.35]}>
          <coneGeometry args={[0.022, 0.1, 8]} />
          <meshStandardMaterial color="#6e5220" roughness={0.8} />
        </mesh>
      </group>

      {/* invisible grab sphere around the bead */}
      <mesh
        ref={beadHitRef}
        position={[0, ROPE_TOP - BASE_LENGTH, 0]}
        onPointerDown={beginPull}
        onPointerOver={pointer(true)}
        onPointerOut={pointer(false)}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
