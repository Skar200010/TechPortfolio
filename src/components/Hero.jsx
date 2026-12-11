import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../data/portfolio'
import { useMumbaiClock } from '../hooks/useMumbaiClock'
import DevFigure from './DevFigure'
import Terminal from './Terminal'
import SplitText from './SplitText'
import { ArrowUpRight, ClockIcon, MailIcon, MapPinIcon } from './Icons'

export default function Hero({ ready }) {
  const ref = useRef(null)
  const time = useMumbaiClock()

  useEffect(() => {
    if (!ready) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      gsap.set(ref.current, { opacity: 1 })
      return undefined
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero__status', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        .fromTo('.hero__tag', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, '-=0.25')
        .fromTo(
          'h1 .ch',
          { yPercent: 105, rotateX: -80, opacity: 0 },
          { yPercent: 0, rotateX: 0, opacity: 1, stagger: 0.035, duration: 0.75, ease: 'back.out(1.7)' },
          '-=0.2',
        )
        .fromTo(
          '.hero__intro, .hero__actions, .hero__meta',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 },
          '-=0.45',
        )
        .fromTo(
          '.stage__figure, .terminal',
          { y: 26, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, stagger: 0.14, duration: 0.7, ease: 'back.out(1.4)' },
          '-=0.6',
        )

      gsap.to('h1 .ch', {
        y: -7,
        stagger: { each: 0.07, repeat: -1, yoyo: true },
        duration: 1,
        ease: 'sine.inOut',
        delay: 2.2,
      })
    }, ref)

    return () => ctx.revert()
  }, [ready])

  return (
    <header className="hero wrap" id="top" ref={ref}>
      <div className="hero__copy">
        <span className="hero__status">
          <i aria-hidden="true" />
          {profile.availability}
        </span>
        <p className="hero__tag">{profile.tagline}</p>
        <h1>
          <span className="hero__line">
            <SplitText text={profile.first} />
          </span>
          <span className="hero__line hero__last">
            <SplitText text={profile.last} />
          </span>
        </h1>
        <p className="hero__intro">{profile.intro}</p>

        <div className="hero__actions">
          <a className="btn" href="#work">
            See my work <ArrowUpRight />
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            <MailIcon /> Email me
          </a>
        </div>

        <div className="hero__meta">
          <span>
            <MapPinIcon /> {profile.location}
          </span>
          <span>
            <ClockIcon /> IST · {time}
          </span>
          <span className="mono">3+ years shipping</span>
        </div>
      </div>

      <div className="stage">
        <div className="stage__figure">
          <DevFigure />
        </div>
        <Terminal />
      </div>
    </header>
  )
}
