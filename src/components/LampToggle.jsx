import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useTheme } from '../context/ThemeContext'
import { playPull } from '../lib/sound'

// A hanging pendant lamp. Pulling the cord switches the whole site between
// dark mode (room lights off) and light mode (room lights on).
export default function LampToggle() {
  const { isLit, toggle } = useTheme()
  const ropeRef = useRef(null)
  const shadeRef = useRef(null)
  const busy = useRef(false)
  const dragRef = useRef({ active: false, startY: 0, delta: 0, moved: false })
  const suppress = useRef(false)
  const suppressTimer = useRef(null)

  useEffect(() => () => clearTimeout(suppressTimer.current), [])

  const suppressClick = () => {
    suppress.current = true
    clearTimeout(suppressTimer.current)
    suppressTimer.current = setTimeout(() => {
      suppress.current = false
    }, 450)
  }

  const settle = () => {
    gsap.to(ropeRef.current, { y: 0, scaleY: 1, duration: 0.9, ease: 'elastic.out(1.1, 0.35)' })
    gsap.to(shadeRef.current, { rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
  }

  const onWindowMove = (event) => {
    const drag = dragRef.current
    if (!drag.active) return
    const dy = Math.max(0, Math.min(72, event.clientY - drag.startY))
    if (dy > 3) drag.moved = true
    drag.delta = dy
    gsap.set(ropeRef.current, { y: dy * 0.8, scaleY: 1 + dy / 240 })
    gsap.set(shadeRef.current, { rotation: Math.min(3, dy / 22) })
  }

  const onWindowUp = () => {
    window.removeEventListener('pointermove', onWindowMove)
    window.removeEventListener('pointerup', onWindowUp)
    window.removeEventListener('pointercancel', onWindowUp)

    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false

    if (drag.delta >= 26) {
      suppressClick()
      pull()
    } else if (drag.moved) {
      // a small tug that was not a real pull: bounce back, do not toggle
      suppressClick()
      settle()
    } else {
      // a tap: toggle, and stop the browser's click from toggling it twice
      suppressClick()
      pull()
    }
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (busy.current) return
    event.preventDefault()
    dragRef.current = { active: true, startY: event.clientY, delta: 0, moved: false }
    gsap.killTweensOf([ropeRef.current, shadeRef.current])
    window.addEventListener('pointermove', onWindowMove, { passive: true })
    window.addEventListener('pointerup', onWindowUp)
    window.addEventListener('pointercancel', onWindowUp)
  }

  const onClick = (event) => {
    if (suppress.current) {
      event.preventDefault()
      return
    }
    pull()
  }

  const pull = () => {
    if (busy.current) return
    busy.current = true
    playPull()
    toggle()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      busy.current = false
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false
      },
    })
    tl.to(ropeRef.current, {
      y: 17,
      scaleY: 1.22,
      duration: 0.16,
      ease: 'power2.out',
    })
      .to(shadeRef.current, { rotation: 2.6, duration: 0.16, ease: 'power2.out' }, 0)
      .to(ropeRef.current, {
        y: 0,
        scaleY: 1,
        duration: 1.15,
        ease: 'elastic.out(1.15, 0.32)',
      })
      .to(
        shadeRef.current,
        { rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)' },
        '-=1.15',
      )
  }

  return (
    <button
      type="button"
      className="lamp-toggle"
      onClick={onClick}
      onPointerDown={onPointerDown}
      aria-pressed={isLit}
      aria-label={isLit ? 'Click or pull the cord to turn the lights off' : 'Click or pull the cord to turn the lights on'}
    >
      <svg viewBox="0 0 120 230" aria-hidden="true">
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="0%" r="85%">
            <stop offset="0%" stopColor="var(--amb)" stopOpacity="0.5" />
            <stop offset="60%" stopColor="var(--amb)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--amb)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--amb)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--amb)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="lamp-toggle__glow">
          <circle cx="60" cy="98" r="54" fill="url(#lampGlow)" />
          <polygon points="38,104 82,104 116,220 4,220" fill="url(#lampCone)" />
        </g>

        <ellipse cx="60" cy="7" rx="16" ry="5" fill="var(--bg-3)" stroke="var(--line-strong)" />
        <line x1="60" y1="6" x2="60" y2="38" stroke="var(--room-shade-2)" strokeWidth="2.5" strokeLinecap="round" />

        <g className="lamp-toggle__shade" ref={shadeRef}>
          <path
            d="M26 80 Q60 34 94 80 L86 90 Q60 98 34 90 Z"
            fill="var(--room-shade)"
            stroke="var(--room-shade-2)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="60" cy="90" rx="26" ry="6.5" fill="var(--room-shade-2)" opacity="0.8" />
        </g>

        <circle
          className="lamp-toggle__bulb"
          cx="60"
          cy="98"
          r="10"
          fill="var(--room-bulb)"
          stroke="var(--room-shade-2)"
          strokeWidth="1.5"
        />

        <g className="lamp-toggle__rope" ref={ropeRef}>
          <path
            d="M60 94 C 57 122, 63 146, 59 170"
            fill="none"
            stroke="var(--room-shade-2)"
            strokeWidth="2"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
          <circle cx="59" cy="174" r="11" fill="var(--amb)" opacity="0.16" />
          <circle
            cx="59"
            cy="174"
            r="6.5"
            fill="var(--amb)"
            stroke="var(--room-shade-2)"
            strokeWidth="1.4"
          />
        </g>
      </svg>
      <span className="lamp-toggle__tip">
        {isLit ? 'Lights on' : 'Lights off'} · click to switch
      </span>
    </button>
  )
}
