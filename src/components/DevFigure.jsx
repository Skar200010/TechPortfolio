import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function DevFigure() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to('.dv-l', {
        rotation: -10,
        transformOrigin: '50% 0',
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 0.14,
        ease: 'sine.inOut',
      })
      gsap.to('.dv-r', {
        rotation: 10,
        transformOrigin: '50% 0',
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 0.14,
        delay: 0.07,
        ease: 'sine.inOut',
      })
      gsap.to('.dv-head', {
        rotation: 4,
        transformOrigin: '50% 90%',
        repeat: -1,
        yoyo: true,
        duration: 1.8,
        ease: 'sine.inOut',
      })
      gsap.to('.dv-eyes', {
        scaleY: 0.1,
        transformOrigin: '50% 50%',
        repeat: -1,
        repeatDelay: 3,
        yoyo: true,
        duration: 0.08,
      })
      gsap.to('.dv-bub', {
        opacity: 1,
        y: -6,
        repeat: -1,
        yoyo: true,
        duration: 1,
        repeatDelay: 1.7,
        ease: 'power1.inOut',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <svg
        viewBox="0 0 300 220"
        width="100%"
        role="img"
        aria-label="Cartoon developer typing at a laptop"
      >
        <ellipse cx="150" cy="211" rx="118" ry="7" fill="currentColor" opacity="0.12" />
        <g className="dv-body">
          <path d="M95 200 Q100 130 150 125 Q200 130 205 200Z" fill="var(--teal)" />
          <g className="dv-head">
            <circle cx="150" cy="88" r="34" fill="#C98B5E" />
            <path
              d="M116 82 Q118 48 152 50 Q186 50 184 84 Q172 64 150 68 Q128 66 116 82Z"
              fill="#1A1916"
            />
            <g className="dv-eyes">
              <circle cx="138" cy="92" r="4" fill="#1A1916" />
              <circle cx="162" cy="92" r="4" fill="#1A1916" />
            </g>
            <rect x="128" y="85" width="20" height="14" rx="4" fill="none" stroke="#1A1916" strokeWidth="2.5" />
            <rect x="152" y="85" width="20" height="14" rx="4" fill="none" stroke="#1A1916" strokeWidth="2.5" />
            <line x1="148" y1="91" x2="152" y2="91" stroke="#1A1916" strokeWidth="2.5" />
            <path
              d="M142 108 Q150 114 158 108"
              stroke="#1A1916"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>
        <path className="dv-l" d="M110 170 L118 192" stroke="#C98B5E" strokeWidth="12" strokeLinecap="round" />
        <path className="dv-r" d="M190 170 L182 192" stroke="#C98B5E" strokeWidth="12" strokeLinecap="round" />
        <path d="M80 200 L220 200 L232 210 L68 210Z" fill="var(--bg-3)" />
        <path d="M98 200 L110 150 L190 150 L202 200Z" fill="var(--line)" />
        <circle cx="150" cy="176" r="6" fill="var(--amb)" />
        <g className="dv-bub" opacity="0">
          <rect x="208" y="30" width="78" height="36" rx="10" fill="var(--amb)" />
          <text
            x="247"
            y="54"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="700"
            fontSize="16"
            fill="#1A1916"
          >
            {'{ ok }'}
          </text>
        </g>
      </svg>
    </div>
  )
}
