import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { jobs, stats } from '../data/portfolio'
import SplitText from './SplitText'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.section-head h2 .ch', {
        y: 44,
        opacity: 0,
        stagger: 0.025,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.section-head', start: 'top 88%' },
      })

      gsap.from('.timeline__line', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 78%',
          end: 'bottom 65%',
          scrub: true,
        },
      })

      gsap.utils.toArray('.job').forEach((job) => {
        gsap.from(job, {
          x: -34,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: job, start: 'top 88%' },
        })
      })

      gsap.utils.toArray('.stat strong').forEach((el) => {
        const end = parseFloat(el.dataset.value)
        const decimals = Number(el.dataset.decimals || 0)
        const suffix = el.dataset.suffix || ''
        const counter = { value: 0 }
        el.textContent = `${(0).toFixed(decimals)}${suffix}`
        gsap.to(counter, {
          value: end,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 93%', once: true },
          onUpdate: () => {
            el.textContent = `${counter.value.toFixed(decimals)}${suffix}`
          },
        })
      })

      gsap.from('.stat', {
        y: 26,
        opacity: 0,
        stagger: 0.07,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.stats', start: 'top 90%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section wrap" id="experience" ref={ref}>
      <div className="section-head">
        <div>
          <span className="eyebrow">git log --career</span>
          <h2>
            <SplitText text="Experience" />
          </h2>
        </div>
        <span className="section-head__meta">4 roles · 3 companies</span>
      </div>

      <div className="timeline">
        <div className="timeline__line" aria-hidden="true" />
        {jobs.map((job) => (
          <article className="job" key={`${job.role}-${job.period}`}>
            <div className="job__head">
              <h3>{job.role}</h3>
              <span className="job__period">{job.period}</span>
            </div>
            <p className="job__company">{job.company}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="stats">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong
              data-value={stat.value}
              data-suffix={stat.suffix}
              data-decimals={stat.decimals || 0}
            >
              {stat.value.toFixed(stat.decimals || 0)}
              {stat.suffix}
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
