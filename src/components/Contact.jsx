import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/portfolio'
import SplitText from './SplitText'
import { ArrowUpRight, GithubIcon, MailIcon, PowerIcon } from './Icons'

gsap.registerPlugin(ScrollTrigger)

export default function Contact({ onReplay }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.contact__inner', {
        y: 40,
        opacity: 0,
        scale: 0.985,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 82%' },
      })
      gsap.from('h2 .ch', {
        y: 60,
        opacity: 0,
        stagger: 0.03,
        duration: 0.7,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
      gsap.from('.contact__copy, .contact__actions, .contact__note', {
        y: 18,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section wrap contact" id="contact" ref={ref}>
      <div className="contact__inner">
        <span className="eyebrow contact__eyebrow">open to work · 2026</span>
        <h2>
          <SplitText text="Let’s " />
          <span className="accent">
            <SplitText text="build" />
          </span>
        </h2>
        <p className="contact__copy">
          Open to full stack and mobile roles. Send me a note and I’ll reply within a day.
        </p>

        <div className="contact__actions">
          <a className="btn contact__mail" href={`mailto:${profile.email}`}>
            <MailIcon /> {profile.email}
          </a>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            <GithubIcon /> GitHub <ArrowUpRight />
          </a>
          <button className="btn btn--ghost" type="button" onClick={onReplay}>
            <PowerIcon /> Replay the room
          </button>
        </div>

        <p className="contact__note">
          Mumbai, India · IST · usually replies within a day
        </p>
      </div>
    </section>
  )
}
