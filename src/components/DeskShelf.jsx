import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { deskObjects } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

const mono = "'JetBrains Mono', monospace"

function MonitorArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="16" width="76" height="52" rx="5" fill="var(--bg-3)" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="18" y="22" width="64" height="40" rx="2" fill="#0C1412" />
      <rect x="22" y="27" width="20" height="3" rx="1.5" fill="var(--teal)" />
      <rect x="22" y="34" width="34" height="2.4" rx="1.2" fill="var(--amb)" opacity="0.8" />
      <rect x="22" y="40" width="28" height="2.4" rx="1.2" fill="#8D9A90" opacity="0.6" />
      <rect x="60" y="34" width="16" height="19" rx="2" fill="var(--teal)" opacity="0.25" />
      <path d="M22 51 l9 9 M38 46 l13 13" stroke="var(--teal)" opacity="0.35" strokeWidth="1.2" />
      <rect x="44" y="68" width="12" height="9" fill="var(--line-strong)" />
      <rect x="31" y="77" width="38" height="4" rx="2" fill="var(--line-strong)" />
      <text x="50" y="90" textAnchor="middle" fontFamily={mono} fontSize="6" letterSpacing="1.5" fill="var(--amb)">
        CRM
      </text>
    </svg>
  )
}

function MugArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M27 40 h41 v27 a11 11 0 0 1 -11 11 h-19 a11 11 0 0 1 -11 -11 Z" fill="var(--bg-3)" stroke="var(--line-strong)" strokeWidth="2.4" />
      <path d="M68 46 h7 a9 9 0 0 1 0 18 h-7" fill="none" stroke="var(--line-strong)" strokeWidth="4" />
      <ellipse cx="47.5" cy="40" rx="20.5" ry="4.5" fill="var(--amb)" opacity="0.22" />
      <text x="47.5" y="64" textAnchor="middle" fontFamily={mono} fontSize="10" fontWeight="700" fill="var(--amb)">
        SK
      </text>
      <path className="steam" d="M38 34 q-5 -7 0 -14 q5 -7 0 -13" stroke="var(--mute)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path className="steam" d="M54 34 q-5 -7 0 -14 q5 -7 0 -13" stroke="var(--mute)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M25 84 h44" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function BooksArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="17" y="67" width="66" height="14" rx="3" fill="var(--red)" />
      <rect x="21" y="54" width="58" height="13" rx="3" fill="var(--amb)" />
      <rect x="15" y="42" width="63" height="12" rx="3" fill="var(--teal)" />
      <rect x="26" y="29" width="51" height="13" rx="3" fill="var(--room-book-4)" />
      <path d="M60 30 v10 l4 -3 4 3 v-10" fill="var(--red)" opacity="0.8" />
      <path d="M24 48 h34 M28 60 h32 M24 73 h36" stroke="var(--bg)" strokeWidth="1.8" opacity="0.5" strokeLinecap="round" />
      <path d="M58 42 h14 M57 54 h12 M62 67 h14" stroke="var(--bg)" strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
    </svg>
  )
}

function PlantArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M37 62 h26 l-3 25 h-20 Z" fill="var(--red)" opacity="0.85" />
      <rect x="33" y="57" width="34" height="8" rx="2.5" fill="var(--red)" />
      <path d="M50 57 C 42 44 33 34 24 27 C 39 28 48 42 52 57" fill="var(--room-plant)" />
      <path d="M50 57 C 56 42 64 30 76 23 C 68 38 58 50 53 58" fill="var(--room-plant)" opacity="0.9" />
      <path d="M50 57 C 46 42 44 26 50 12 C 58 26 56 44 53 57" fill="var(--room-plant)" opacity="0.75" />
      <path d="M50 57 C 40 48 30 48 22 42 C 34 42 44 48 51 57" fill="var(--room-plant)" opacity="0.6" />
      <path d="M62 62 l8 -9 M64 62 l12 -2" stroke="var(--amb)" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}

function FrameArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g transform="rotate(-4 50 52)">
        <rect x="19" y="17" width="62" height="70" rx="4" fill="var(--room-wood-2)" stroke="var(--room-wood)" strokeWidth="2" />
        <rect x="25" y="23" width="50" height="48" fill="#12212B" />
        <circle cx="62" cy="35" r="6" fill="var(--amb)" />
        <path d="M25 71 L37 53 L45 61 L56 45 L75 71 Z" fill="#1B303D" />
        <path d="M25 66 h50" stroke="#0A1218" strokeWidth="2" />
        <text x="50" y="81" textAnchor="middle" fontFamily={mono} fontSize="5.4" letterSpacing="0.8" fill="var(--room-wood)">
          MUMBAI · SK
        </text>
      </g>
    </svg>
  )
}

function TrophyArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M34 24 h32 v14 a16 16 0 0 1 -32 0 Z" fill="var(--amb)" />
      <path d="M34 28 h-8 a8 8 0 0 0 8 8 M66 28 h8 a8 8 0 0 1 -8 8" fill="none" stroke="var(--amb)" strokeWidth="3" />
      <path d="M46 56 h8 v10 h-8 Z" fill="var(--amb)" opacity="0.8" />
      <path d="M36 70 h28 v6 h-28 Z" fill="var(--room-wood-2)" />
      <path d="M32 78 h36 v6 h-36 Z" fill="var(--room-wood)" />
      <text x="50" y="41" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" fill="#16130d">
        8.6
      </text>
      <path d="M50 12 l1.6 3.4 3.7 0.5 -2.7 2.6 0.7 3.7 -3.3 -1.8 -3.3 1.8 0.7 -3.7 -2.7 -2.6 3.7 -0.5 Z" fill="var(--teal)" opacity="0.8" />
    </svg>
  )
}

const art = {
  monitor: MonitorArt,
  mug: MugArt,
  books: BooksArt,
  plant: PlantArt,
  frame: FrameArt,
  trophy: TrophyArt,
}

export default function DeskShelf() {
  const ref = useRef(null)
  const [tip, setTip] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.shelf-item', {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
      gsap.from('.desk__head', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!tip) return undefined
    const hide = () => setTip(null)
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('pointerdown', hide, { passive: true })
    return () => {
      window.removeEventListener('scroll', hide)
      window.removeEventListener('pointerdown', hide)
    }
  }, [tip])

  const showTip = (event, object) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(
      Math.max(rect.left + rect.width / 2, 140),
      window.innerWidth - 140,
    )
    const below = rect.top < 150
    setTip({
      text: object.note,
      x,
      y: below ? rect.bottom + 12 : rect.top - 12,
      below,
      accent: object.accent,
    })
  }

  return (
    <section className="desk wrap" id="desk" ref={ref} aria-label="Objects on Sohan's desk">
      <div className="desk__head">
        <div>
          <span className="eyebrow">on my desk</span>
          <h2>Six objects, six shortcuts.</h2>
        </div>
        <span className="desk__hint">hover or tap to peek · click to jump →</span>
      </div>

      <div className="shelf">
        <div className="shelf__row">
          {deskObjects.map((object) => {
            const Art = art[object.id]
            return (
              <a
                className="shelf-item"
                href={object.href}
                key={object.id}
                aria-label={`${object.label} — ${object.note}`}
                onMouseEnter={(event) => showTip(event, object)}
                onMouseLeave={() => setTip(null)}
                onFocus={(event) => showTip(event, object)}
                onBlur={() => setTip(null)}
              >
                <span className="shelf-item__art">
                  <Art />
                </span>
                <span className="shelf-item__label" style={{ color: object.accent }}>
                  {object.label}
                </span>
              </a>
            )
          })}
        </div>
      </div>

      {tip && (
        <div
          className="shelf-tip"
          data-below={tip.below}
          style={{
            left: `${tip.x}px`,
            top: `${tip.y}px`,
            '--tip-accent': tip.accent,
          }}
          role="status"
        >
          {tip.text}
        </div>
      )}
    </section>
  )
}
