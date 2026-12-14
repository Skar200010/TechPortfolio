import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ThemeProvider } from './context/ThemeContext'
import { useReducedMotion } from './hooks/useMumbaiClock'
import BackgroundField from './components/BackgroundField'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Nav from './components/Nav'
import LampToggle from './components/LampToggle'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import DeskShelf from './components/DeskShelf'
import About from './components/About'
import Work from './components/Work'
import Automation from './components/Automation'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import RoomIntro from './components/RoomIntro'
import Room3D from './three/Room3D'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch (e) {
    return false
  }
}

function Site() {
  const [introOpen, setIntroOpen] = useState(true)
  const [introMode, setIntroMode] = useState('boot')
  const [ready, setReady] = useState(false)
  const [webgl] = useState(supportsWebGL)
  const reducedMotion = useReducedMotion()
  const use3D = webgl && !reducedMotion

  useEffect(() => {
    document.body.classList.toggle('locked', introOpen)
    document.body.classList.toggle('intro-open', introOpen)
  }, [introOpen])

  useEffect(() => {
    if (introOpen) return undefined
    setReady(true)
    const id = setTimeout(() => ScrollTrigger.refresh(), 260)
    return () => clearTimeout(id)
  }, [introOpen])

  // Warm spotlight following the pointer.
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight * 0.3

    const onMove = (event) => {
      x = event.clientX
      y = event.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const root = document.documentElement
        root.style.setProperty('--mx', `${x}px`)
        root.style.setProperty('--my', `${y}px`)
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  const closeIntro = () => {
    setIntroOpen(false)
    setIntroMode('boot')
  }

  const replay = () => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    } catch (e) {
      window.scrollTo(0, 0)
    }
    setIntroMode('return')
    setIntroOpen(true)
  }

  return (
    <>
      <BackgroundField />
      <div className="spotlight" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <LampToggle />

      <main>
        <Hero ready={ready} />
        <Marquee />
        <DeskShelf />
        <About />
        <Work />
        <Automation />
        <Experience />
        <Contact onReplay={replay} />
        <Footer onReplay={replay} />
      </main>

      {introOpen &&
        (use3D ? (
          <Room3D mode={introMode} onEnter={closeIntro} onSkip={closeIntro} />
        ) : (
          <RoomIntro mode={introMode} onEnter={closeIntro} onSkip={closeIntro} />
        ))}
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Site />
    </ThemeProvider>
  )
}
