import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  drawCalendar,
  drawClockLabel,
  drawCorkboard,
  drawPhoto,
  drawPoster,
  drawWindow,
} from './draw'
import { getIstNow } from './time'
import { useCanvasTexture } from './textures'

function Window({ isLit }) {
  const nightTex = useCanvasTexture(640, 840, (ctx, w, h) => drawWindow(ctx, w, h, { night: true }), [])
  const dayTex = useCanvasTexture(640, 840, (ctx, w, h) => drawWindow(ctx, w, h, { night: false }), [])
  const night = useRef(null)
  const day = useRef(null)

  useFrame((_, dt) => {
    if (!night.current || !day.current) return
    const k = 1 - Math.exp(-dt * 3)
    day.current.opacity = THREE.MathUtils.lerp(day.current.opacity, isLit ? 1 : 0, k)
    night.current.opacity = THREE.MathUtils.lerp(night.current.opacity, isLit ? 0 : 1, k)
  })

  const wood = '#6b4a2f'
  const woodDark = '#543823'

  return (
    <group position={[-3.6, 3.0, -2.94]}>
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[2.3, 2.98]} />
        <meshBasicMaterial ref={night} map={nightTex} transparent opacity={1} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[2.3, 2.98]} />
        <meshBasicMaterial ref={day} map={dayTex} transparent opacity={0} depthWrite={false} />
      </mesh>

      <mesh position={[0, 1.55, 0.06]}>
        <boxGeometry args={[2.62, 0.14, 0.16]} />
        <meshStandardMaterial color={wood} roughness={0.75} />
      </mesh>
      <mesh position={[0, -1.55, 0.06]}>
        <boxGeometry args={[2.62, 0.14, 0.16]} />
        <meshStandardMaterial color={wood} roughness={0.75} />
      </mesh>
      <mesh position={[-1.3, 0, 0.06]}>
        <boxGeometry args={[0.14, 3.2, 0.16]} />
        <meshStandardMaterial color={wood} roughness={0.75} />
      </mesh>
      <mesh position={[1.3, 0, 0.06]}>
        <boxGeometry args={[0.14, 3.2, 0.16]} />
        <meshStandardMaterial color={wood} roughness={0.75} />
      </mesh>

      <mesh position={[0, 0, 0.075]}>
        <boxGeometry args={[0.06, 2.98, 0.08]} />
        <meshStandardMaterial color={woodDark} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.075]}>
        <boxGeometry args={[2.3, 0.06, 0.08]} />
        <meshStandardMaterial color={woodDark} roughness={0.8} />
      </mesh>

      <mesh position={[0, -1.62, 0.12]}>
        <boxGeometry args={[2.95, 0.1, 0.3]} />
        <meshStandardMaterial color={wood} roughness={0.7} />
      </mesh>

      <mesh position={[-1.44, 0.02, 0.13]}>
        <boxGeometry args={[0.2, 3.15, 0.05]} />
        <meshStandardMaterial color="#a0846a" roughness={1} />
      </mesh>
      <mesh position={[1.44, 0.02, 0.13]}>
        <boxGeometry args={[0.2, 3.15, 0.05]} />
        <meshStandardMaterial color="#a0846a" roughness={1} />
      </mesh>
    </group>
  )
}

function Poster() {
  const texture = useCanvasTexture(640, 880, drawPoster, [])
  return (
    <group position={[-1.4, 3.3, -2.92]}>
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[1.38, 1.84, 0.05]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.26, 1.72]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
    </group>
  )
}

function Photo() {
  const texture = useCanvasTexture(640, 560, drawPhoto, [])
  return (
    <group position={[-0.3, 3.12, -2.9]} rotation={[0, 0, -0.05]}>
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[1.05, 0.98, 0.045]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.018]}>
        <planeGeometry args={[0.95, 0.83]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
    </group>
  )
}

function Corkboard() {
  const texture = useCanvasTexture(1024, 680, drawCorkboard, [])
  return (
    <group position={[1.25, 3.55, -2.92]}>
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[2.06, 1.4, 0.06]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[1.96, 1.3]} />
        <meshStandardMaterial map={texture} roughness={0.9} />
      </mesh>
    </group>
  )
}

function Calendar({ isLit }) {
  const [date, setDate] = useState(() => getIstNow())
  useEffect(() => {
    const id = setInterval(() => setDate(getIstNow()), 60000)
    return () => clearInterval(id)
  }, [])
  const texture = useCanvasTexture(
    1000,
    800,
    (ctx, w, h) => drawCalendar(ctx, w, h, { date, dark: !isLit }),
    [isLit, date.dateKey],
  )

  return (
    <group position={[0.85, 1.9, -2.9]}>
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[1.62, 1.32, 0.06]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.016]}>
        <planeGeometry args={[1.5, 1.2]} />
        <meshStandardMaterial map={texture} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.71, 0.012]}>
        <boxGeometry args={[1.72, 0.08, 0.09]} />
        <meshStandardMaterial color="#5e4128" roughness={0.65} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.69, 0.055]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.034, 0.012, 8, 20]} />
          <meshStandardMaterial color="#c79a4b" metalness={0.35} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.79, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.14, 6]} />
        <meshStandardMaterial color="#6e5220" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.87, 0]}>
        <sphereGeometry args={[0.024, 12, 12]} />
        <meshStandardMaterial color="#5e4128" roughness={0.7} />
      </mesh>
    </group>
  )
}

function Clock() {
  const [time, setTime] = useState(() => getIstNow())
  useEffect(() => {
    const id = setInterval(() => setTime(getIstNow()), 1000)
    return () => clearInterval(id)
  }, [])
  const label = useCanvasTexture(
    512,
    96,
    (ctx, w, h) => drawClockLabel(ctx, w, h, time.label),
    [time.label],
  )

  const hour = ((time.hours % 12) * 30 + time.minutes * 0.5) * (Math.PI / 180)
  const minute = (time.minutes * 6 + time.seconds * 0.1) * (Math.PI / 180)
  const second = time.seconds * 6 * (Math.PI / 180)

  return (
    <group position={[3.9, 3.4, -2.89]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.09, 48]} />
        <meshStandardMaterial color="#5e4128" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0.046]}>
        <circleGeometry args={[0.38, 48]} />
        <meshStandardMaterial color="#fbf5e8" roughness={0.9} emissive="#fbf5e8" emissiveIntensity={0.05} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <ringGeometry args={[0.38, 0.4, 48]} />
        <meshBasicMaterial color="#6b4a2f" side={THREE.DoubleSide} />
      </mesh>

      {Array.from({ length: 12 }).map((_, index) => {
        const angle = index * 30 * (Math.PI / 180)
        const major = index % 3 === 0
        return (
          <mesh
            key={index}
            position={[Math.sin(angle) * 0.29, Math.cos(angle) * 0.29, 0.056]}
            rotation={[0, 0, -angle]}
          >
            <boxGeometry args={[major ? 0.03 : 0.017, major ? 0.075 : 0.045, 0.008]} />
            <meshStandardMaterial color="#5c5344" roughness={0.8} />
          </mesh>
        )
      })}

      <group rotation={[0, 0, -hour]}>
        <mesh position={[0, 0.06, 0.062]}>
          <boxGeometry args={[0.032, 0.14, 0.012]} />
          <meshStandardMaterial color="#201d17" roughness={0.5} />
        </mesh>
      </group>
      <group rotation={[0, 0, -minute]}>
        <mesh position={[0, 0.09, 0.066]}>
          <boxGeometry args={[0.022, 0.19, 0.012]} />
          <meshStandardMaterial color="#b06400" roughness={0.5} />
        </mesh>
      </group>
      <group rotation={[0, 0, -second]}>
        <mesh position={[0, 0.105, 0.07]}>
          <boxGeometry args={[0.01, 0.23, 0.008]} />
          <meshStandardMaterial color="#c2410c" roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.074]}>
        <circleGeometry args={[0.024, 16]} />
        <meshStandardMaterial color="#c2410c" roughness={0.5} />
      </mesh>

      <mesh position={[0, -0.63, 0.02]}>
        <planeGeometry args={[0.9, 0.17]} />
        <meshBasicMaterial map={label} transparent depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function WallArt({ isLit }) {
  return (
    <>
      <Window isLit={isLit} />
      <Poster />
      <Photo />
      <Corkboard />
      <Calendar isLit={isLit} />
      <Clock />
    </>
  )
}
