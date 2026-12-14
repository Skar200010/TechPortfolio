import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme } from '../context/ThemeContext'
import { useMumbaiClock } from '../hooks/useMumbaiClock'
import Scene from './Scene'

export default function Room3D({ mode = 'boot', onEnter, onSkip }) {
  const { isLit, toggle } = useTheme()
  const time = useMumbaiClock()
  const [phase, setPhase] = useState(mode === 'return' ? 'returning' : 'idle')
  const [settled, setSettled] = useState(mode !== 'return')
  const [entering, setEntering] = useState(false)
  const [pulling, setPulling] = useState(false)
  const entered = useRef(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        onSkip?.()
      } else if (event.key.toLowerCase() === 'l') {
        toggle()
      } else if (event.key === 'Enter') {
        const tag = event.target?.tagName
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return
        if (settled) enter()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const enter = () => {
    if (phase !== 'idle' || entered.current) return
    entered.current = true
    setPhase('entering')
    setEntering(true)
    timer.current = setTimeout(() => onEnter?.(), 1900)
  }

  const handleReturned = () => {
    setPhase('idle')
    setSettled(true)
  }

  return (
    <div className={`intro room3d${entering ? ' is-entering' : ''}`}>
      <Canvas
        className="room3d__canvas"
        dpr={[1, 1.8]}
        camera={{ fov: 50, near: 0.1, far: 60, position: [0.3, 3, 11] }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
        }}
      >
        <Scene
          phase={phase}
          isLit={isLit}
          onToggle={toggle}
          onEnter={enter}
          onReturned={handleReturned}
          onPullingChange={setPulling}
        />
      </Canvas>

      <div className="room3d__vignette" aria-hidden="true" />

      <div className="intro__top">
        <div className="intro__brand">
          <b>SK</b>
          <span>{mode === 'return' ? 'welcome back' : 'Sohan Khedekar / portfolio'}</span>
        </div>
        <div className="intro__header-note">
          full stack developer · mumbai, in<br />
          IST {time} · lights {isLit ? 'on' : 'off'} · 3D room
        </div>
      </div>

      {settled && !entering && (
        <>
          {!isLit && !pulling && (
            <span className="intro__rope-hint room3d__rope-hint">grab &amp; pull</span>
          )}
          <div className="intro__bottom">
            <p className={`intro__hint${isLit ? ' is-ready' : ''}`}>
              {isLit ? (
                <>
                  Lights on. <b>Click the laptop</b> to step inside.
                </>
              ) : (
                <>
                  <b>Grab the cord and pull down</b> to switch on the light — or click the laptop.
                </>
              )}{' '}
              <button type="button" className="room3d__enter" onClick={enter}>
                enter →
              </button>
            </p>
          </div>
          <button
            type="button"
            className="room3d__lights"
            onClick={toggle}
            aria-pressed={isLit}
          >
            lights {isLit ? 'off' : 'on'}
          </button>
        </>
      )}

      <button type="button" className="intro__skip" onClick={onSkip}>
        Skip intro
      </button>

      <div className="room3d__fade" aria-hidden="true" />
    </div>
  )
}
