import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { drawKeyboard, drawLaptop } from './draw'
import { useCanvasTexture } from './textures'

const screenTexture = (isLit) => (ctx, w, h) => drawLaptop(ctx, w, h, { isLit })

export default function Laptop({ isLit, interactive, onEnter }) {
  const screen = useCanvasTexture(1024, 640, screenTexture(isLit), [isLit])
  const keyboard = useCanvasTexture(768, 420, drawKeyboard, [])
  const [hovered, setHovered] = useState(false)
  const group = useRef(null)

  useEffect(() => () => {
    document.body.style.cursor = ''
  }, [])

  useFrame((_, dt) => {
    if (!group.current) return
    const target = hovered && interactive ? 1.018 : 1
    const scale = THREE.MathUtils.damp(group.current.scale.x, target, 8, dt)
    group.current.scale.setScalar(scale)
  })

  const enter = (event) => {
    event.stopPropagation()
    if (!interactive) return
    document.body.style.cursor = ''
    onEnter?.()
  }

  return (
    <group
      ref={group}
      position={[2.4, 1.01, 0.5]}
      onClick={enter}
      onPointerOver={(event) => {
        event.stopPropagation()
        if (!interactive) return
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = ''
      }}
    >
      {/* base */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[1.5, 0.06, 1.0]} />
        <meshStandardMaterial color="#2b2c29" roughness={0.45} metalness={0.25} />
      </mesh>

      {/* keyboard + trackpad */}
      <mesh position={[0, 0.062, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.3, 0.72]} />
        <meshStandardMaterial map={keyboard} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.063, 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.34, 0.2]} />
        <meshStandardMaterial color="#33362f" roughness={0.7} />
      </mesh>

      {/* screen */}
      <group position={[0, 0.06, -0.02]} rotation={[-0.08, 0, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.46, 0.9, 0.045]} />
          <meshStandardMaterial color="#191c19" roughness={0.5} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.45, 0.025]}>
          <planeGeometry args={[1.36, 0.8]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.45, 0.03]}>
          <planeGeometry args={[1.36, 0.8]} />
          <meshBasicMaterial
            color="#2ec4b6"
            transparent
            opacity={isLit ? 0.035 : 0.015}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* hinge */}
      <mesh position={[0, 0.07, -0.04]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.3, 16]} />
        <meshStandardMaterial color="#555550" roughness={0.4} metalness={0.5} />
      </mesh>

      <pointLight
        position={[0, 1.0, 0.4]}
        intensity={isLit ? 1.15 : 2.4}
        distance={4.5}
        decay={2}
        color="#2ec4b6"
      />
    </group>
  )
}
