import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/portfolio'
import SplitText from './SplitText'
import { ProjectDoodle } from './Doodles'

gsap.registerPlugin(ScrollTrigger)

export default function Work() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia()
    const headingChars = sectionRef.current.querySelectorAll('.section-head h2 .ch')

    mm.add('(min-width: 761px)', () => {
      const track = trackRef.current
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)

      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84px',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      tween.to(track, { x: () => -distance(), ease: 'none' }, 0)
      const progress = sectionRef.current.querySelector('.work__progress i')
      if (progress) {
        tween.fromTo(
          progress,
          { '--p': '0%' },
          { '--p': '100%', ease: 'none' },
          0,
        )
      }

      gsap.from(headingChars, {
        y: 44,
        opacity: 0,
        stagger: 0.025,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work__intro', start: 'top 88%' },
      })

      gsap.from('.project', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.work__intro', start: 'top 82%' },
      })

      return () => tween.kill()
    })

    mm.add('(max-width: 760px)', () => {
      gsap.from(headingChars, {
        y: 34,
        opacity: 0,
        stagger: 0.02,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.work__intro', start: 'top 88%' },
      })
      gsap.utils.toArray('.project').forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 92%' },
        })
      })
    })

    return () => mm.revert()
  }, [])

  const tilt = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    el.style.setProperty('--px', `${x}px`)
    el.style.setProperty('--py', `${y}px`)
    gsap.to(el, {
      rotateY: (x / rect.width - 0.5) * 7,
      rotateX: -(y / rect.height - 0.5) * 7,
      transformPerspective: 1000,
      duration: 0.4,
      ease: 'power2.out',
    })
  }

  const resetTilt = (event) => {
    gsap.to(event.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
  }

  return (
    <section className="work" id="work" ref={sectionRef}>
      <div className="work__intro section-head">
        <div>
          <span className="eyebrow">ls ./projects</span>
          <h2>
            <SplitText text="Selected work" />
          </h2>
        </div>
        <span className="section-head__meta">scroll sideways →</span>
      </div>

      <div className="track" ref={trackRef} role="list" aria-label="Selected projects">
        {projects.map((project, index) => (
          <article
            className="project"
            key={project.title}
            role="listitem"
            onMouseMove={tilt}
            onMouseLeave={resetTilt}
          >
            <div
              className="project__preview"
              aria-hidden="true"
            >
              <div className="project__preview-bar">
                <i />
                <i />
                <i />
                <span>{project.year}</span>
              </div>
              <div className="project__preview-body">
                <ProjectDoodle variant={index} />
              </div>
            </div>
            <div className="project__top">
              <span className="project__index">{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              <span className="project__year">{project.year}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="project__desc">{project.desc}</p>
            <ul>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="project__tags">
              {project.tags.split(',').map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="work__intro">
        <div className="work__progress" aria-hidden="true">
          <span>01</span>
          <i style={{ '--p': '100%' }} />
          <span>{String(projects.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  )
}
