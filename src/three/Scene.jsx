import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { drawMug, drawRug, drawShadow, drawWood } from './draw'
import { useCanvasTexture } from './textures'
import WallArt from './WallArt'
import Laptop from './Laptop'
import PullCord from './PullCord'

const CLOSE_POSITION = [2.4, 1.55, 1.75]
const CLOSE_TARGET = [2.4, 1.52, 0.5]

function wideCamera(aspect) {
  if (aspect < 1) {
    return { pos: [2.2, 2.85, 9.0], target: [2.0, 2.4, -0.5] }
  }
  return { pos: [0.3, 3.0, 11], target: [0.3, 2.5, -0.7] }
}

function CameraRig({ phase, onReturned }) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const aspect = size.width / Math.max(size.height, 1)
  const base = useMemo(() => wideCamera(aspect), [aspect])
  const target = useRef(new THREE.Vector3(...base.target))
  const timeline = useRef(null)

  useLayoutEffect(() => {
    timeline.current?.kill()
    if (phase === 'returning') {
      camera.position.set(...CLOSE_POSITION)
      target.current.set(...CLOSE_TARGET)
      timeline.current = gsap.timeline({ onComplete: () => onReturned?.() })
      timeline.current
        .to(camera.position, {
          x: base.pos[0],
          y: base.pos[1],
          z: base.pos[2],
          duration: 1.7,
          ease: 'power3.out',
        }, 0)
        .to(target.current, {
          x: base.target[0],
          y: base.target[1],
          z: base.target[2],
          duration: 1.7,
          ease: 'power3.out',
        }, 0)
    } else if (phase === 'entering') {
      timeline.current = gsap.timeline()
      timeline.current
        .to(camera.position, {
          x: CLOSE_POSITION[0],
          y: CLOSE_POSITION[1],
          z: CLOSE_POSITION[2],
          duration: 1.4,
          ease: 'power2.inOut',
        }, 0)
        .to(target.current, {
          x: CLOSE_TARGET[0],
          y: CLOSE_TARGET[1],
          z: CLOSE_TARGET[2],
          duration: 1.4,
          ease: 'power2.inOut',
        }, 0)
    } else {
      camera.position.set(...base.pos)
      target.current.set(...base.target)
    }
    return () => timeline.current?.kill()
  }, [base, camera, onReturned, phase])

  useFrame((state, dt) => {
    if (phase === 'idle') {
      const k = 1 - Math.exp(-dt * 2.5)
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        base.pos[0] + state.pointer.x * 0.16,
        k,
      )
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        base.pos[1] + state.pointer.y * 0.08,
        k,
      )
    }
    camera.lookAt(target.current)
  })

  return null
}

function Backdrop({ isLit }) {
  const scene = useThree((state) => state.scene)
  const color = useRef(new THREE.Color('#0a0908'))
  const dark = useMemo(() => new THREE.Color('#0a0908'), [])
  const light = useMemo(() => new THREE.Color('#e6d6ba'), [])

  useFrame((_, dt) => {
    const target = isLit ? light : dark
    color.current.lerp(target, 1 - Math.exp(-dt * 3))
    scene.background = color.current
  })

  return null
}

function Lights({ isLit }) {
  const ambient = useRef(null)
  const pendant = useRef(null)
  const screen = useRef(null)
  const windowLight = useRef(null)
  const fill = useRef(null)

  const colors = useMemo(
    () => ({
      ambientDark: new THREE.Color('#7d8f9f'),
      ambientLight: new THREE.Color('#ffe2bb'),
      windowDark: new THREE.Color('#7ba7c4'),
      windowLight: new THREE.Color('#d9efff'),
    }),
    [],
  )

  useFrame((_, dt) => {
    if (!ambient.current || !pendant.current || !screen.current || !windowLight.current) return
    const k = 1 - Math.exp(-dt * 3.5)
    ambient.current.intensity = THREE.MathUtils.damp(ambient.current.intensity, isLit ? 0.9 : 0.45, 4, dt)
    ambient.current.color.lerp(isLit ? colors.ambientLight : colors.ambientDark, k)
    pendant.current.intensity = THREE.MathUtils.damp(pendant.current.intensity, isLit ? 24 : 0, 4, dt)
    screen.current.intensity = THREE.MathUtils.damp(screen.current.intensity, isLit ? 0.9 : 3.2, 4, dt)
    windowLight.current.intensity = THREE.MathUtils.damp(windowLight.current.intensity, isLit ? 5 : 1.4, 4, dt)
    windowLight.current.color.lerp(isLit ? colors.windowLight : colors.windowDark, k)
    if (fill.current) {
      fill.current.intensity = THREE.MathUtils.damp(fill.current.intensity, isLit ? 0.1 : 0.5, 4, dt)
    }
  })

  return (
    <>
      <ambientLight ref={ambient} intensity={0.45} color="#7d8f9f" />
      <hemisphereLight args={['#ffe2bb', '#2a2018', isLit ? 0.35 : 0.2]} />
      <pointLight
        ref={pendant}
        position={[2.55, 4.25, 0.3]}
        intensity={0}
        distance={12}
        decay={2}
        color="#ffb35c"
      />
      <pointLight
        ref={screen}
        position={[2.4, 1.9, 1.2]}
        intensity={3.2}
        distance={5.5}
        decay={2}
        color="#2ec4b6"
      />
      <pointLight
        ref={windowLight}
        position={[-3.6, 3.3, -1.2]}
        intensity={1.4}
        distance={12}
        decay={2}
        color="#7ba7c4"
      />
      <pointLight
        ref={fill}
        position={[0.4, 4.0, 2.2]}
        intensity={0.5}
        distance={13}
        decay={2}
        color="#a9b9c7"
      />
    </>
  )
}

function RoomShell() {
  const floor = useCanvasTexture(1024, 1024, drawWood, [], { repeat: [4, 6] })
  const rug = useCanvasTexture(512, 320, drawRug, [])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]}>
        <planeGeometry args={[12, 14]} />
        <meshStandardMaterial map={floor} roughness={0.92} />
      </mesh>
      <mesh position={[0, 3, -3]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#8a7460" roughness={1} />
      </mesh>
      <mesh position={[-6, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#7d6854" roughness={1} />
      </mesh>
      <mesh position={[6, 3, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#7d6854" roughness={1} />
      </mesh>
      <mesh position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#b6a184" roughness={1} />
      </mesh>

      <mesh position={[0, 0.08, -2.94]}>
        <boxGeometry args={[12, 0.16, 0.1]} />
        <meshStandardMaterial color="#5e4128" roughness={0.8} />
      </mesh>
      <mesh position={[-5.95, 0.08, 0]}>
        <boxGeometry args={[0.1, 0.16, 6]} />
        <meshStandardMaterial color="#5e4128" roughness={0.8} />
      </mesh>
      <mesh position={[5.95, 0.08, 0]}>
        <boxGeometry args={[0.1, 0.16, 6]} />
        <meshStandardMaterial color="#5e4128" roughness={0.8} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.4, 0.012, 0.55]}>
        <planeGeometry args={[4.9, 2.9]} />
        <meshStandardMaterial map={rug} transparent depthWrite={false} roughness={0.95} />
      </mesh>
    </group>
  )
}

function Desk() {
  const wood = '#7a5532'
  return (
    <group position={[2.4, 0, 0.3]}>
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[4.6, 0.12, 1.7]} />
        <meshStandardMaterial color={wood} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.875, 0]}>
        <boxGeometry args={[4.42, 0.04, 1.58]} />
        <meshStandardMaterial color="#5e4128" roughness={0.8} />
      </mesh>
      {[
        [-2.14, -0.68],
        [2.14, -0.68],
        [-2.14, 0.68],
        [2.14, 0.68],
      ].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.475, z]}>
          <boxGeometry args={[0.13, 0.95, 0.13]} />
          <meshStandardMaterial color="#5e4128" roughness={0.72} />
        </mesh>
      ))}
      <mesh position={[0, 0.84, 0.76]}>
        <boxGeometry args={[1.3, 0.16, 0.08]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.7} />
      </mesh>
    </group>
  )
}

function Mug() {
  const texture = useCanvasTexture(256, 256, drawMug, [])
  return (
    <group position={[1.0, 1.01, 0.72]}>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.14, 0.12, 0.26, 28]} />
        <meshStandardMaterial color="#f2e4c8" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.258, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 24]} />
        <meshStandardMaterial color="#3b2416" roughness={0.4} />
      </mesh>
      <mesh position={[0.15, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.085, 0.025, 10, 24]} />
        <meshStandardMaterial color="#f2e4c8" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.15, 0.118]}>
        <planeGeometry args={[0.18, 0.13]} />
        <meshBasicMaterial map={texture} transparent depthWrite={false} />
      </mesh>
    </group>
  )
}

function Books() {
  const stack = [
    { w: 0.95, h: 0.075, d: 0.6, color: '#2ec4b6', y: 0.037, rot: 0.06 },
    { w: 0.9, h: 0.07, d: 0.58, color: '#ffb000', y: 0.11, rot: -0.04 },
    { w: 0.82, h: 0.085, d: 0.54, color: '#ff6b4a', y: 0.19, rot: 0.08 },
    { w: 0.7, h: 0.06, d: 0.48, color: '#bdb4a2', y: 0.265, rot: -0.03 },
  ]
  return (
    <group position={[3.55, 1.01, 0.58]}>
      {stack.map((book, index) => (
        <group key={index} rotation={[0, book.rot, 0]} position={[0, book.y, 0]}>
          <mesh>
            <boxGeometry args={[book.w, book.h, book.d]} />
            <meshStandardMaterial color={book.color} roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.002, book.d / 2 + 0.001]}>
            <boxGeometry args={[book.w - 0.06, book.h * 0.55, 0.008]} />
            <meshStandardMaterial color="#f6efdf" roughness={0.95} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.05, 0.315, 0]} rotation={[0, -0.06, 0]}>
        <boxGeometry args={[0.52, 0.02, 0.36]} />
        <meshStandardMaterial color="#f6efdf" roughness={0.9} />
      </mesh>
      <mesh position={[0.42, 0.31, 0.12]} rotation={[0, 0.3, 0.5]}>
        <cylinderGeometry args={[0.008, 0.008, 0.24, 6]} />
        <meshStandardMaterial color="#ffb000" roughness={0.6} />
      </mesh>
    </group>
  )
}

function Phone() {
  return (
    <group position={[4.05, 1.022, 0.72]} rotation={[0, -0.18, 0]}>
      <mesh>
        <boxGeometry args={[0.2, 0.018, 0.34]} />
        <meshStandardMaterial color="#141716" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.011, 0]}>
        <boxGeometry args={[0.16, 0.004, 0.28]} />
        <meshStandardMaterial color="#2ec4b6" emissive="#2ec4b6" emissiveIntensity={0.25} transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function Plant() {
  const leaves = Array.from({ length: 8 }, (_, index) => ({
    angle: (index / 8) * Math.PI * 2 + 0.2,
    tilt: 0.38 + (index % 3) * 0.13,
    height: 0.7 + (index % 4) * 0.14,
    scale: 0.8 + (index % 2) * 0.2,
  }))

  return (
    <group position={[-0.8, 0, 0.72]}>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.3, 0.24, 0.48, 24]} />
        <meshStandardMaterial color="#a65e3a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.485, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.26, 24]} />
        <meshStandardMaterial color="#3b2416" roughness={1} />
      </mesh>
      {leaves.map((leaf, index) => (
        <group key={index} rotation={[0, leaf.angle, 0]}>
          <group position={[0.08, 0.49, 0]} rotation={[0, 0, leaf.tilt]}>
            <mesh position={[0, leaf.height / 2, 0]} scale={[leaf.scale, 1, 0.4]}>
              <coneGeometry args={[0.075, leaf.height, 6]} />
              <meshStandardMaterial
                color={index % 2 ? '#2f7d63' : '#3c9676'}
                roughness={0.8}
              />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}

function Cushion() {
  return (
    <mesh position={[-2.9, 0.22, 1.15]} scale={[0.85, 0.32, 0.62]}>
      <sphereGeometry args={[0.7, 24, 18]} />
      <meshStandardMaterial color="#2f7d63" roughness={0.95} />
    </mesh>
  )
}

function ShadowBlobs() {
  const texture = useCanvasTexture(256, 256, drawShadow, [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.4, 0.014, 0.3]} scale={[5.2, 2.3, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.8, 0.008, 0.72]} scale={[0.85, 0.85, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.0, 1.016, 0.72]} scale={[0.36, 0.36, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent opacity={0.35} depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function Scene({ phase, isLit, onToggle, onEnter, onReturned, onPullingChange }) {
  return (
    <>
      <CameraRig phase={phase} onReturned={onReturned} />
      <Backdrop isLit={isLit} />
      <Lights isLit={isLit} />
      <RoomShell />
      <WallArt isLit={isLit} />
      <Desk />
      <Laptop isLit={isLit} interactive={phase === 'idle'} onEnter={onEnter} />
      <Mug />
      <Books />
      <Phone />
      <Plant />
      <Cushion />
      <PullCord
        isLit={isLit}
        interactive={phase === 'idle'}
        onToggle={onToggle}
        onPullingChange={onPullingChange}
      />
      <ShadowBlobs />
    </>
  )
}
