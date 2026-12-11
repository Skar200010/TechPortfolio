import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { automations } from '../data/portfolio'
import { AutomationDoodle } from './Doodles'
import SplitText from './SplitText'

gsap.registerPlugin(ScrollTrigger)

export default function Automation() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.section-head h2 .ch', {
        y: 40,
        opacity: 0,
        stagger: 0.025,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
      gsap.from('.automation__intro', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: { trigger: ref.current, start: 'top 82%' },
      })
      gsap.from('.auto-card', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.automation__grid', start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section wrap automation" id="automation" ref={ref}>
      <div className="section-head">
        <div>
          <span className="eyebrow">while (true) ship()</span>
          <h2>
            <SplitText text="Automation & ops" />
          </h2>
        </div>
        <span className="section-head__meta">the glue work that runs daily</span>
      </div>

      <p className="automation__intro">
        Beyond the screens: the pipelines, webhooks and deploy lanes that quietly do the boring
        work, plus the guardrails that keep the right people in the right places.
      </p>

      <div className="automation__grid">
        {automations.map((item, index) => (
          <article className="auto-card" key={item.id}>
            <div className="auto-card__art" aria-hidden="true">
              <AutomationDoodle variant={item.id} />
            </div>
            <div className="auto-card__copy">
              <span className="auto-card__num">
                {String(index + 1).padStart(2, '0')} · {item.note}
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="auto-card__tags">
                {item.tags.split(',').map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
