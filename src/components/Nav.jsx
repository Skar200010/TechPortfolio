import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { useMumbaiClock } from '../hooks/useMumbaiClock'
import { isSoundOn, setSound } from '../lib/sound'
import { MuteIcon, VolumeIcon } from './Icons'

function SoundToggle() {
  const [on, setOn] = useState(isSoundOn)

  const toggle = () => {
    const next = !on
    setOn(next)
    setSound(next)
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={on ? 'Mute the lamp click sound' : 'Enable the lamp click sound'}
      title={on ? 'Sound on' : 'Sound off'}
    >
      {on ? <VolumeIcon /> : <MuteIcon />}
    </button>
  )
}

export default function Nav() {
  const time = useMumbaiClock()
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.55) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className="nav">
      <div className="nav__pill">
        <a className="brand" href="#top" aria-label="Sohan Khedekar — back to top">
          <span className="brand__mark">SK</span>
          <span className="brand__name">{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={`nav__link${active === link.href ? ' is-active' : ''}`}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="nav__pill nav__right">
        <span className="nav__clock" title="Live time in Mumbai">
          <i aria-hidden="true" />
          Mumbai <b>{time}</b>
        </span>
        <SoundToggle />
      </div>
    </header>
  )
}
