import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useTheme } from '../context/ThemeContext'
import { playGrab, playPull } from '../lib/sound'

const mono = "'JetBrains Mono', monospace"
const SCREEN_X = 945 / 1200
const SCREEN_Y = 394 / 750
const MONTHS = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
]
const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

function istClock(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0)
  const hours = get('hour')
  const minutes = get('minute')
  const seconds = get('second')
  const year = get('year')
  const month = get('month') - 1
  const day = get('day')
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return {
    hours,
    minutes,
    seconds,
    year,
    month,
    day,
    monthName: MONTHS[month] ?? '',
    firstWeekday,
    daysInMonth,
    hourAngle: (hours % 12) * 30 + minutes * 0.5,
    minuteAngle: minutes * 6 + seconds * 0.1,
    secondAngle: seconds * 6,
    label: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
  }
}

/**
 * The clock owns its own 1s ticker so the rest of the room SVG never re-renders.
 * Re-rendering the whole scene every second was what made the intro flicker.
 */
function RoomClock({ mono }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const clock = istClock(now)

  const calendarDays = []
  for (let i = 0; i < 42; i += 1) {
    const dayNumber = i - clock.firstWeekday + 1
    if (dayNumber < 1 || dayNumber > clock.daysInMonth) continue
    const column = i % 7
    const row = Math.floor(i / 7)
    const x = 18 + column * 24
    const y = 49 + row * 13
    const isToday = dayNumber === clock.day
    calendarDays.push(
      <g key={dayNumber}>
        {isToday && (
          <rect x={x - 8} y={y - 7.5} width="16" height="11" rx="2" className="cal-today" />
        )}
        <text
          x={x}
          y={y}
          textAnchor="middle"
          fontFamily={mono}
          fontSize="5.3"
          fontWeight={isToday ? 700 : 500}
          className={isToday ? 'cal-today-text' : 'cal-ink'}
          opacity={isToday ? 1 : 0.82}
        >
          {dayNumber}
        </text>
      </g>,
    )
  }

  return (
    <>
      <g transform="translate(1082 172)">
        <circle r="34" fill="var(--bg-3)" stroke="var(--room-wood-2)" strokeWidth="5" />
        <circle r="27" fill="none" style={{ stroke: 'var(--room-line)' }} strokeWidth="1" />
        <g style={{ stroke: 'var(--ink)' }} strokeWidth="1.6" strokeLinecap="round">
          <path d="M0 -27 V-23" />
          <path d="M27 0 H23" />
          <path d="M0 27 V23" />
          <path d="M-27 0 H-23" />
        </g>
        <line x1="0" y1="0" x2="0" y2="-14" style={{ stroke: 'var(--ink)' }} strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${clock.hourAngle})`} />
        <line x1="0" y1="0" x2="0" y2="-20" style={{ stroke: 'var(--amb)' }} strokeWidth="2" strokeLinecap="round" transform={`rotate(${clock.minuteAngle})`} />
        <line x1="0" y1="7" x2="0" y2="-23" style={{ stroke: 'var(--red)' }} strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${clock.secondAngle})`} />
        <circle r="2.4" fill="var(--red)" />
        <text x="0" y="45" textAnchor="middle" fontFamily={mono} fontSize="5.4" letterSpacing="0.9" fill="var(--mute)">
          IST {clock.label}
        </text>
      </g>

      {/* wall calendar — live month, today highlighted */}
      <g transform="translate(690 278)" className="cal">
        <title>
          {clock.monthName} {clock.year} — today is {clock.day}
        </title>
        <circle cx="90" cy="-24" r="2" className="cal-nail" />
        <line x1="90" y1="-22" x2="90" y2="-8" className="cal-string" strokeWidth="1.4" />
        <rect x="2" y="3" width="180" height="132" rx="3" fill="#000" opacity="0.16" />
        <rect width="180" height="132" rx="3" className="cal-frame" />
        <rect x="6" y="6" width="168" height="120" rx="2" className="cal-paper" />
        <rect x="6" y="6" width="168" height="23" rx="2" className="cal-head" />
        <rect x="-5" y="-8" width="190" height="10" rx="3" className="cal-frame" />
        <circle cx="30" cy="-3" r="2.4" fill="none" strokeWidth="1.4" className="cal-ring" />
        <circle cx="150" cy="-3" r="2.4" fill="none" strokeWidth="1.4" className="cal-ring" />
        <text x="14" y="21.5" fontFamily={mono} fontSize="7.2" fontWeight="700" letterSpacing="0.5" className="cal-head-text">
          {clock.monthName} {clock.year}
        </text>
        <circle cx="141" cy="17.6" r="1.5" fill="#07110F" opacity="0.6" />
        <text x="166" y="21" textAnchor="end" fontFamily={mono} fontSize="4.1" letterSpacing="0.4" className="cal-head-text" opacity="0.72">
          TODAY
        </text>
        {WEEKDAYS.map((label, index) => (
          <text key={`${label}-${index}`} x={18 + index * 24} y="37.5" textAnchor="middle" fontFamily={mono} fontSize="4" fontWeight="700" className="cal-mute">
            {label}
          </text>
        ))}
        {calendarDays}
        <text x="90" y="123" textAnchor="middle" fontFamily={mono} fontSize="3.5" letterSpacing="0.6" className="cal-mute" opacity="0.67">
          MUMBAI · IST
        </text>
      </g>
    </>
  )
}

/** Same trick for the header label, which lives outside the SVG. */
function HeaderClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return <>{istClock(now).label}</>
}

function getZoom(el) {
  if (!el) return { scale: 8, x: 0, y: 0 }
  const rect = el.getBoundingClientRect()
  const scale = Math.min(
    12,
    Math.max(6.5, (window.innerWidth * 1.1) / (rect.width * 0.105)),
  )
  const pointX = rect.left + rect.width * SCREEN_X
  const pointY = rect.top + rect.height * SCREEN_Y
  return {
    scale,
    x: window.innerWidth / 2 - pointX,
    y: window.innerHeight / 2 - pointY,
  }
}

export default function RoomIntro({ mode = 'boot', onEnter, onSkip }) {
  const { isLit, toggle } = useTheme()
  const rootRef = useRef(null)
  const svgRef = useRef(null)
  const ropeRef = useRef(null)
  const cordPathRef = useRef(null)
  const shadeRef = useRef(null)
  const toastTimer = useRef(null)
  const drag = useRef({ active: false, startY: 0, delta: 0, pointerId: null })
  const [note, setNote] = useState('')
  const [entering, setEntering] = useState(false)
  const [settled, setSettled] = useState(mode !== 'return')
  const [dragging, setDragging] = useState(false)

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const showNote = (text) => {
    setNote(text)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setNote(''), 2800)
  }

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  // Coming back from the site: start inside the laptop and pull out.
  useLayoutEffect(() => {
    if (mode !== 'return' || reduced) {
      setSettled(true)
      return undefined
    }
    const svg = svgRef.current
    const { scale, x, y } = getZoom(svg)
    const origin = `${SCREEN_X * 100}% ${SCREEN_Y * 100}%`
    gsap.set(svg, { scale, x, y, transformOrigin: origin, force3D: false })
    gsap.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
    const tl = gsap.timeline({
      onComplete: () => {
        // leave no matrix behind — a scaled SVG is rasterised and stays blurry
        gsap.set(svg, { clearProps: 'transform,transform-origin' })
        setSettled(true)
      },
    })
    tl.to(svg, { scale: 1, x: 0, y: 0, duration: 1.6, ease: 'power3.out', force3D: false })
    return () => tl.kill()
  }, [mode, reduced])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onSkip?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onSkip])

  const snapRope = () => {
    if (reduced) {
      gsap.set(ropeRef.current, { y: 0 })
      gsap.set(cordPathRef.current, { scaleY: 1 })
      gsap.set(shadeRef.current, { rotation: 0 })
      return
    }
    gsap.to(ropeRef.current, {
      y: 0,
      duration: 1.2,
      ease: 'elastic.out(1.15, 0.3)',
    })
    gsap.to(cordPathRef.current, {
      scaleY: 1,
      duration: 1.2,
      ease: 'elastic.out(1.15, 0.3)',
    })
    gsap.to(shadeRef.current, {
      rotation: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.3)',
    })
  }

  const onRopeDown = (event) => {
    if (entering) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    drag.current = {
      active: true,
      startY: event.clientY,
      delta: 0,
      pointerId: event.pointerId,
    }
    setDragging(true)
    playGrab()
    gsap.killTweensOf([ropeRef.current, cordPathRef.current, shadeRef.current])
  }

  const onRopeMove = (event) => {
    if (!drag.current.active) return
    const delta = Math.max(0, Math.min(120, event.clientY - drag.current.startY))
    drag.current.delta = delta
    gsap.set(cordPathRef.current, { scaleY: (114 + delta) / 114 })
    gsap.set(ropeRef.current, { y: delta })
    gsap.set(shadeRef.current, { rotation: Math.min(4.5, delta / 24) })
  }

  const finishDrag = (event, cancelled = false) => {
    const state = drag.current
    if (!state.active) return
    state.active = false
    setDragging(false)
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    } catch (e) {
      /* pointer may already be released */
    }

    const switched = !cancelled && state.delta >= 44
    if (switched) {
      playPull()
      toggle()
    } else if (!cancelled && state.delta < 8) {
      showNote('Grab the bead and pull it down.')
    }
    snapRope()
  }

  const enter = () => {
    if (entering) return
    setEntering(true)

    if (reduced) {
      onEnter()
      return
    }

    const { scale, x, y } = getZoom(svgRef.current)
    const origin = `${SCREEN_X * 100}% ${SCREEN_Y * 100}%`
    const tl = gsap.timeline({ onComplete: onEnter })
    tl.to(
      '.intro__bottom, .intro__skip, .intro__top, .intro__rope-hint',
      { opacity: 0, duration: 0.3 },
    )
      .to(
        svgRef.current,
        { scale, x, y, transformOrigin: origin, duration: 1.6, ease: 'power3.in', force3D: false },
        '-=0.1',
      )
      .to(rootRef.current, { opacity: 0, duration: 0.35 }, '-=0.3')
  }

  const skip = () => {
    if (entering) return
    onSkip?.()
  }

  const onRopeKey = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (entering) return
      playPull()
      toggle()
      if (!reduced) {
        gsap.fromTo(
          ropeRef.current,
          { y: 38 },
          { y: 0, duration: 1.2, ease: 'elastic.out(1.2, 0.3)' },
        )
        gsap.fromTo(
          cordPathRef.current,
          { scaleY: (114 + 38) / 114 },
          { scaleY: 1, duration: 1.2, ease: 'elastic.out(1.2, 0.3)' },
        )
        gsap.fromTo(
          shadeRef.current,
          { rotation: 3 },
          { rotation: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)' },
        )
      }
    }
  }

  const onLaptopKey = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      enter()
    }
  }

  return (
    <div className="intro" ref={rootRef}>
      <div className="intro__ambient" aria-hidden="true" />

      <div className="intro__top">
        <div className="intro__brand">
          <b>SK</b>
          <span>{mode === 'return' ? 'welcome back' : 'Sohan Khedekar / portfolio'}</span>
        </div>
        <div className="intro__header-note">
          full stack developer · mumbai, in<br />
          IST <HeaderClock /> · lights {isLit ? 'on' : 'off'}
        </div>
      </div>

      <div className="intro__stage">
        <div className={`room${isLit ? ' is-lit' : ''}`}>
          <svg
            className="room__svg"
            ref={svgRef}
            viewBox="0 0 1200 750"
            role="group"
            aria-label="A warm developer room with a desk, laptop, window and a hanging lamp. Pull the cord to switch on the light."
          >
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" className="sky-stop-1" />
                <stop offset="100%" className="sky-stop-2" />
              </linearGradient>
              <linearGradient id="coneGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFB000" stopOpacity="0.36" />
                <stop offset="55%" stopColor="#FFB000" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#FFB000" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="bulbGlow">
                <stop offset="0%" stopColor="#FFE7A0" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#FFB000" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#FFB000" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="screenGlow">
                <stop offset="0%" stopColor="#2EC4B6" stopOpacity="0.55" />
                <stop offset="60%" stopColor="#2EC4B6" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#2EC4B6" stopOpacity="0" />
              </radialGradient>
              <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
            </defs>

            {/* wall + floor */}
            <rect width="1200" height="580" className="r-wall" />
            <rect y="558" width="1200" height="22" className="r-wall-2" />
            <rect y="580" width="1200" height="170" className="r-floor" />
            <path d="M0 580 H1200" className="r-line" strokeWidth="1.2" />
            <g className="r-line" strokeWidth="1" opacity="0.55">
              <path d="M0 622 H1200" />
              <path d="M0 668 H1200" />
              <path d="M0 718 H1200" />
              <path d="M160 580 V750" />
              <path d="M520 580 V750" />
              <path d="M880 580 V750" />
            </g>

            {/* rug */}
            <ellipse cx="930" cy="700" rx="252" ry="42" className="r-rug" />
            <ellipse
              cx="930"
              cy="700"
              rx="214"
              ry="32"
              fill="none"
              style={{ stroke: 'var(--room-rug-2)' }}
              strokeWidth="2"
              strokeDasharray="8 7"
              opacity="0.65"
            />

            {/* window */}
            <g>
              <rect x="58" y="92" width="306" height="268" rx="10" className="r-wood" />
              <rect x="70" y="104" width="282" height="244" fill="url(#skyGrad)" />
              <g className="sky-night">
                <circle cx="310" cy="150" r="17" fill="#FFE9B0" opacity="0.95" />
                <circle cx="302" cy="145" r="14" fill="url(#skyGrad)" />
                <g fill="#F1EADB">
                  <circle cx="112" cy="140" r="1.6" opacity="0.7" />
                  <circle cx="154" cy="170" r="1.2" opacity="0.5" />
                  <circle cx="198" cy="132" r="1.4" opacity="0.6" />
                  <circle cx="250" cy="164" r="1" opacity="0.45" />
                  <circle cx="276" cy="126" r="1.3" opacity="0.55" />
                  <circle cx="332" cy="176" r="1.1" opacity="0.5" />
                </g>
              </g>
              <g className="sky-day">
                <circle cx="310" cy="150" r="17" fill="#FFD98A" />
                <g stroke="#FFD98A" strokeWidth="2" strokeLinecap="round" opacity="0.75">
                  <path d="M310 124 v-7" />
                  <path d="M310 176 v7" />
                  <path d="M284 150 h-7" />
                  <path d="M336 150 h7" />
                  <path d="M292 132 l-5 -5" />
                  <path d="M328 168 l5 5" />
                  <path d="M328 132 l5 -5" />
                  <path d="M292 168 l-5 5" />
                </g>
              </g>
              <path
                d="M70 348 V300 H92 V286 H110 V310 H132 V270 H150 V296 H166 V258 H188 V292 H204 V276 H226 V310 H244 V282 H262 V300 H282 V266 H300 V322 H320 V292 H336 V348 Z"
                className="r-city"
                opacity="0.92"
              />
              <g fill="#FFB000" opacity="0.8" className="city-lights">
                <rect x="98" y="296" width="5" height="6" />
                <rect x="138" y="282" width="4" height="5" />
                <rect x="172" y="270" width="5" height="5" />
                <rect x="212" y="288" width="4" height="6" />
                <rect x="250" y="286" width="5" height="5" />
                <rect x="270" y="276" width="4" height="5" />
                <rect x="306" y="300" width="5" height="6" />
              </g>
              <rect x="207" y="104" width="7" height="244" className="r-wood" />
              <rect x="70" y="220" width="282" height="7" className="r-wood" />
              <rect x="42" y="360" width="338" height="14" rx="4" className="r-wood-2" />
              <path
                d="M52 92 Q66 210 50 362 L76 362 Q84 210 82 92 Z"
                className="r-wall-2"
                opacity="0.85"
              />
              <path
                d="M370 92 Q356 210 372 362 L346 362 Q338 210 340 92 Z"
                className="r-wall-2"
                opacity="0.85"
              />
            </g>

            {/* poster */}
            <g>
              <line x1="462" y1="104" x2="462" y2="122" className="r-line" strokeWidth="2" />
              <rect x="402" y="120" width="120" height="160" rx="3" className="r-wood-2" />
              <rect x="410" y="128" width="104" height="144" fill="#0F1B24" />
              <text
                x="462"
                y="198"
                textAnchor="middle"
                fontFamily={mono}
                fontSize="33"
                fontWeight="700"
                fill="#FFB000"
                opacity="0.92"
              >
                {'</>'}
              </text>
              <line x1="432" y1="212" x2="492" y2="212" stroke="#2EC4B6" strokeWidth="1" opacity="0.5" />
              <text x="462" y="230" textAnchor="middle" fontFamily={mono} fontSize="6.5" letterSpacing="1.6" fill="#BDB4A2">
                BUILD · SHIP
              </text>
              <text x="462" y="241" textAnchor="middle" fontFamily={mono} fontSize="6.5" letterSpacing="1.6" fill="#BDB4A2">
                REPEAT
              </text>
            </g>

            {/* photo */}
            <g transform="rotate(-3 588 181)">
              <rect x="542" y="140" width="92" height="82" rx="3" className="r-wood-2" />
              <rect x="550" y="148" width="76" height="66" fill="#101B22" />
              <circle cx="606" cy="164" r="7" fill="#FFB000" opacity="0.9" />
              <path
                d="M550 214 V196 H562 V188 H574 V202 H588 V182 H600 V200 H612 V190 H626 V214 Z"
                fill="#1E3540"
              />
              <text x="556" y="160" fontFamily={mono} fontSize="6" fill="#FFB000" opacity="0.9">
                SK
              </text>
            </g>

            {/* corkboard */}
            <g>
              <rect x="686" y="130" width="190" height="120" rx="4" className="r-wood-2" />
              <rect x="694" y="138" width="174" height="104" fill="#8A6A4A" opacity="0.35" />
              <g transform="rotate(-3 719 163)">
                <rect x="700" y="146" width="38" height="34" fill="#2EC4B6" />
                <circle cx="719" cy="148" r="2" fill="#0F1A18" />
                <text x="719" y="167" textAnchor="middle" fontFamily={mono} fontSize="6.5" fontWeight="700" fill="#0F1A18">
                  CRM
                </text>
              </g>
              <g transform="rotate(2 765 169)">
                <rect x="746" y="152" width="38" height="34" fill="#FFB000" />
                <circle cx="765" cy="154" r="2" fill="#5A3A00" />
                <text x="765" y="173" textAnchor="middle" fontFamily={mono} fontSize="6.2" fontWeight="700" fill="#3D2800">
                  RBAC
                </text>
              </g>
              <g transform="rotate(-2 812 163)">
                <rect x="792" y="144" width="40" height="38" fill="#FF6B4A" />
                <circle cx="812" cy="146" r="2" fill="#3D1208" />
                <text x="812" y="166" textAnchor="middle" fontFamily={mono} fontSize="4.8" fontWeight="700" fill="#2B0D05">
                  FLUTTER
                </text>
              </g>
              <g transform="rotate(2 736 214)">
                <rect x="714" y="196" width="44" height="36" fill="#F1EADB" />
                <circle cx="736" cy="198" r="2" fill="#5A5345" />
                <text x="736" y="214" textAnchor="middle" fontFamily={mono} fontSize="6" fill="#1A1916">
                  AWS
                </text>
                <text x="736" y="223" textAnchor="middle" fontFamily={mono} fontSize="4.6" fill="#5A5345">
                  deployed
                </text>
              </g>
              <g transform="rotate(-2 796 211)">
                <rect x="772" y="192" width="48" height="38" fill="#BDB4A2" />
                <circle cx="796" cy="194" r="2" fill="#4A4438" />
                <text x="796" y="209" textAnchor="middle" fontFamily={mono} fontSize="5" fill="#1A1916">
                  8+ SHIPPED
                </text>
                <text x="796" y="219" textAnchor="middle" fontFamily={mono} fontSize="4.6" fill="#4A4438">
                  3+ years
                </text>
              </g>
            </g>

            {/* clock */}
            <RoomClock mono={mono} />

            {/* light cone + dust */}
            <g className="lamp-cone">
              <polygon points="928,128 972,128 1150,706 740,706" fill="url(#coneGrad)" />
              <g fill="#FFD98A">
                <circle className="mote" cx="988" cy="330" r="2" />
                <circle className="mote" cx="1050" cy="390" r="1.6" style={{ animationDelay: '1.4s' }} />
                <circle className="mote" cx="1110" cy="300" r="2.2" style={{ animationDelay: '2.6s' }} />
                <circle className="mote" cx="1160" cy="470" r="1.5" style={{ animationDelay: '3.4s' }} />
              </g>
            </g>

            {/* pendant lamp — kept small and high so the cord clears the laptop */}
            <circle cx="950" cy="132" r="40" fill="url(#bulbGlow)" className="lamp-halo" />
            <rect x="944" y="0" width="12" height="5" rx="2.5" className="r-shade-2" />
            <line x1="950" y1="5" x2="950" y2="96" style={{ stroke: 'var(--room-shade-2)' }} strokeWidth="2.4" />
            <g className="lamp-shade" ref={shadeRef}>
              <path d="M912 106 Q950 78 988 106 L981 118 Q950 126 919 118 Z" className="r-shade" />
              <ellipse cx="950" cy="118" rx="31" ry="6" className="r-shade-2" />
              <circle cx="950" cy="127" r="8.5" className="r-bulb" strokeWidth="1.3" style={{ stroke: 'var(--room-shade-2)' }} />
            </g>

            {/* rope — grab the bead and pull it down */}
            <g
              className={`rope-hit${dragging ? ' is-dragging' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={
                isLit
                  ? 'Grab and pull the cord to turn the lights off'
                  : 'Grab and pull the cord to turn the lights on'
              }
              aria-pressed={isLit}
              onPointerDown={onRopeDown}
              onPointerMove={onRopeMove}
              onPointerUp={(event) => finishDrag(event)}
              onPointerCancel={(event) => finishDrag(event, true)}
              onLostPointerCapture={(event) => finishDrag(event, true)}
              onKeyDown={onRopeKey}
            >
              <title>Grab the bead and pull down</title>
              <rect x="926" y="118" width="48" height="150" fill="transparent" />
              <path
                ref={cordPathRef}
                className="cord-path"
                d="M950 130 C 947 172, 953 208, 950 244"
                fill="none"
                style={{ stroke: 'var(--room-shade-2)' }}
                strokeWidth="2.2"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
              <g className="cord-rope" ref={ropeRef}>
                <circle cx="950" cy="250" r="10" fill="var(--amb)" opacity="0.16" />
                <circle cx="950" cy="250" r="5.5" fill="var(--amb)" strokeWidth="1.3" style={{ stroke: 'var(--room-shade-2)' }} />
                <path
                  d="M946 256 q-4.5 4 0 8 M954 256 q4.5 4 0 8"
                  fill="none"
                  stroke="var(--amb)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </g>
            </g>

            {/* plant */}
            <g>
              <ellipse cx="645" cy="702" rx="56" ry="9" fill="#000" opacity="0.18" />
              <path d="M615 640 h60 l-6 62 h-48 Z" fill="#A65E3A" stroke="#7C4228" strokeWidth="2" />
              <rect x="609" y="632" width="72" height="12" rx="4" fill="#B96E45" />
              <path d="M645 634 C 620 590 600 552 585 520 C 612 540 632 584 648 632" className="r-plant" />
              <path d="M645 634 C 650 580 656 540 682 505 C 672 548 658 596 651 632" className="r-plant" opacity="0.9" />
              <path d="M645 634 C 636 584 628 546 630 500 C 650 546 652 590 649 632" className="r-plant" opacity="0.75" />
            </g>

            {/* cushion */}
            <g>
              <ellipse cx="400" cy="708" rx="82" ry="10" fill="#000" opacity="0.16" />
              <path
                d="M330 692 Q330 646 370 640 L430 640 Q470 646 470 692 Q470 706 452 706 L348 706 Q330 706 330 692 Z"
                fill="var(--room-book-1)"
                opacity="0.32"
                stroke="var(--room-book-1)"
                strokeWidth="2"
              />
              <text x="400" y="686" textAnchor="middle" fontFamily={mono} fontSize="12" fill="var(--room-book-1)" opacity="0.8">
                SK
              </text>
            </g>

            {/* desk */}
            <ellipse cx="930" cy="706" rx="252" ry="16" fill="#000" opacity="0.2" />
            <rect x="700" y="462" width="470" height="18" rx="4" className="r-wood-2" />
            <rect x="700" y="478" width="470" height="8" fill="#000" opacity="0.16" />
            <rect x="718" y="486" width="16" height="212" className="r-wood" />
            <rect x="1136" y="486" width="16" height="212" className="r-wood" />

            {/* desk objects */}
            <g className="obj" onClick={() => showNote('Chai #3 — fuel for the next deploy.')}>
              <title>Chai, fuel for the next deploy</title>
              <path
                d="M760 424 h42 v26 a10 10 0 0 1 -10 10 h-22 a10 10 0 0 1 -10 -10 Z"
                fill="var(--bg-3)"
                strokeWidth="2"
                style={{ stroke: 'var(--line-strong)' }}
              />
              <path d="M802 430 h7 a9 9 0 0 1 0 18 h-7" fill="none" strokeWidth="3" style={{ stroke: 'var(--line-strong)' }} />
              <ellipse cx="781" cy="424" rx="21" ry="4" fill="var(--amb)" opacity="0.25" />
              <text x="781" y="446" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" fill="var(--amb)">
                SK
              </text>
              <path className="steam" d="M772 416 q-4 -7 0 -13 q4 -6 0 -12" fill="none" stroke="var(--mute)" strokeWidth="2" strokeLinecap="round" />
              <path className="steam" d="M788 416 q-4 -7 0 -13 q4 -6 0 -12" fill="none" stroke="var(--mute)" strokeWidth="2" strokeLinecap="round" />
            </g>

            <g className="obj" onClick={() => showNote('Headphones on. Deep work until the build is green.')}>
              <title>Headphones for deep work</title>
              <path d="M716 452 a20 20 0 0 1 40 0" fill="none" strokeWidth="3" style={{ stroke: 'var(--ink)' }} opacity="0.65" />
              <rect x="711" y="448" width="9" height="16" rx="3" fill="var(--room-shade)" />
              <rect x="752" y="448" width="9" height="16" rx="3" fill="var(--room-shade)" />
            </g>

            <g className="obj" onClick={() => showNote('React · Node · Flutter · AWS — the stack on rotation.')}>
              <title>Books: React, Node, Flutter, AWS</title>
              <rect x="1030" y="452" width="88" height="10" rx="2" fill="var(--amb)" />
              <rect x="1036" y="442" width="80" height="10" rx="2" fill="var(--teal)" />
              <rect x="1042" y="432" width="70" height="10" rx="2" fill="var(--red)" />
              <rect x="1050" y="422" width="58" height="10" rx="2" className="r-wall-2" />
              <path d="M1062 423 v8 l3 -2 3 2 v-8" fill="var(--amb)" opacity="0.8" />
            </g>

            <g className="obj" onClick={() => showNote('Two pens, one notebook, a lot of flowcharts.')}>
              <title>Notebook and pen</title>
              <rect x="1034" y="451" width="72" height="11" rx="2" fill="var(--bg-3)" style={{ stroke: 'var(--line)' }} strokeWidth="1.4" />
              <line x1="1040" y1="456" x2="1098" y2="456" strokeWidth="1" style={{ stroke: 'var(--line-strong)' }} />
              <line x1="1004" y1="459" x2="1030" y2="453" strokeWidth="2" style={{ stroke: 'var(--amb)' }} strokeLinecap="round" />
            </g>

            <g className="obj" onClick={() => showNote('Mumbai, India — 19.07°N, 72.87°E.')}>
              <title>Mumbai, India</title>
              <rect x="1122" y="446" width="18" height="16" rx="3" fill="#101418" style={{ stroke: 'var(--line)' }} strokeWidth="1.2" />
              <rect x="1126" y="449" width="10" height="10" rx="1.5" fill="var(--teal)" opacity="0.35" />
            </g>

            {/* laptop */}
            <ellipse cx="945" cy="400" rx="170" ry="120" fill="url(#screenGlow)" className="screen-halo" />
            <g
              className="obj obj--laptop"
              role="button"
              tabIndex={0}
              aria-label="Open Sohan's portfolio"
              onClick={enter}
              onKeyDown={onLaptopKey}
            >
              <title>Click the laptop to enter the portfolio</title>
              <rect x="858" y="338" width="176" height="132" fill="transparent" />
              <ellipse cx="945" cy="472" rx="96" ry="7" fill="#000" opacity="0.28" />
              <rect x="874" y="338" width="142" height="112" rx="8" fill="#1B1E1B" strokeWidth="2" style={{ stroke: 'var(--line-strong)' }} />
              <rect x="882" y="346" width="126" height="96" rx="3" fill="#0A100E" className="screen-frame" />
              <rect x="882" y="346" width="126" height="12" rx="3" fill="#131A16" />
              <circle cx="889" cy="352" r="1.7" fill="#FF6B4A" />
              <circle cx="895" cy="352" r="1.7" fill="#FFB000" />
              <circle cx="901" cy="352" r="1.7" fill="#2EC4B6" />
              <text x="912" y="354.5" fontFamily={mono} fontSize="4.4" fill="#7E8A7D">
                sohan.js
              </text>

              <g className="screen-off">
                <g className="laptop-power">
                  <circle className="laptop-power__ring" cx="945" cy="380" r="19" />
                  <path
                    d="M945 369 v10"
                    stroke="#FFB000"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M936 375 a13 13 0 1 0 18 0"
                    fill="none"
                    stroke="#FFB000"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </g>
                <text x="945" y="411" textAnchor="middle" fontFamily={mono} fontSize="5.6" fontWeight="700" letterSpacing="0.6" fill="#FFD98A">
                  CLICK TO ENTER
                </text>
                <text x="945" y="421" textAnchor="middle" fontFamily={mono} fontSize="4.6" fill="#8A948C">
                  pull the cord for light
                </text>
              </g>

              <g className="screen-code">
                <text className="screen-line" x="888" y="372" fontFamily={mono} fontSize="5.4">
                  <tspan fill="#FFB000">const</tspan>
                  <tspan fill="#E9E2D0"> sohan </tspan>
                  <tspan fill="#8A948C">=</tspan>
                  <tspan fill="#E9E2D0"> {'{'}</tspan>
                </text>
                <text className="screen-line" x="888" y="381" fontFamily={mono} fontSize="5.4">
                  <tspan fill="#2EC4B6">  role</tspan>
                  <tspan fill="#8A948C">: </tspan>
                  <tspan fill="#FFB000">'full stack'</tspan>
                  <tspan fill="#E9E2D0">,</tspan>
                </text>
                <text className="screen-line" x="888" y="390" fontFamily={mono} fontSize="5.4">
                  <tspan fill="#2EC4B6">  exp</tspan>
                  <tspan fill="#8A948C">: </tspan>
                  <tspan fill="#FFB000">'3+ yrs'</tspan>
                  <tspan fill="#E9E2D0">,</tspan>
                </text>
                <text className="screen-line" x="888" y="399" fontFamily={mono} fontSize="5.4">
                  <tspan fill="#2EC4B6">  stack</tspan>
                  <tspan fill="#8A948C">: </tspan>
                  <tspan fill="#FFB000">'mern + flutter'</tspan>
                  <tspan fill="#E9E2D0">,</tspan>
                </text>
                <text className="screen-line" x="888" y="408" fontFamily={mono} fontSize="5.4">
                  <tspan fill="#2EC4B6">  open</tspan>
                  <tspan fill="#8A948C">: </tspan>
                  <tspan fill="#FF6B4A">true</tspan>
                  <tspan fill="#E9E2D0">,</tspan>
                </text>
                <text className="screen-line" x="888" y="417" fontFamily={mono} fontSize="5.4" fill="#E9E2D0">
                  {'}'}
                </text>
              </g>

              <g className="laptop-enter">
                <rect x="902" y="420" width="86" height="16" rx="8" fill="var(--teal)" />
                <text x="945" y="431" textAnchor="middle" fontFamily={mono} fontSize="5.6" fontWeight="700" letterSpacing="0.5" fill="#07110F">
                  ENTER PORTFOLIO ↗
                </text>
              </g>

              <path d="M882 346 L962 442 H1008 L932 346 Z" fill="#FFFFFF" opacity="0.025" />

              <path d="M866 450 H1028 L1042 466 H852 Z" fill="var(--room-wall-2)" strokeWidth="1.5" style={{ stroke: 'var(--line)' }} />
              <rect x="874" y="446" width="142" height="8" rx="4" fill="#3A3833" />
              <rect x="930" y="454" width="30" height="5" rx="2" fill="#555" />
            </g>

            {/* warm room tint */}
            <rect width="1200" height="750" fill="#FFB000" className="room-tint" style={{ pointerEvents: 'none' }} />
          </svg>
          {settled && !isLit && !entering && !dragging && (
            <span className="intro__rope-hint">grab &amp; pull</span>
          )}
        </div>
      </div>

      <div className="intro__bottom">
        <p className={`intro__hint${isLit ? ' is-ready' : ''}`}>
          {isLit ? (
            <>
              Lights on. <b>Click the laptop</b> to step inside.
            </>
          ) : (
            <>
              <b>Pull the cord</b> for light — or <b>click the laptop</b> to step inside.
            </>
          )}
        </p>
      </div>

      <button type="button" className="intro__skip" onClick={skip}>
        Skip intro
      </button>

      {note && (
        <div className="intro__toast" role="status">
          {note}
        </div>
      )}
    </div>
  )
}
