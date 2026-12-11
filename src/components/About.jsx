import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { groups, profile } from '../data/portfolio'
import SplitText from './SplitText'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.about__copy > *', {
        y: 26,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
      gsap.from('.skill-group', {
        x: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
      gsap.from('.section-head h2 .ch', {
        y: 44,
        opacity: 0,
        stagger: 0.025,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.section-head', start: 'top 88%' },
      })
      gsap.from('.code-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.code-card', start: 'top 86%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section wrap" id="about" ref={ref}>
      <div className="section-head">
        <div>
          <span className="eyebrow">whoami</span>
          <h2>
            <SplitText text="About me" />
          </h2>
        </div>
        <span className="section-head__meta">// 3+ years in production</span>
      </div>

      <div className="about__grid">
        <div className="about__copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}

          <div className="about__facts">
            <div className="fact">
              <span>Based in</span>
              <b>Mumbai, India</b>
            </div>
            <div className="fact">
              <span>Experience</span>
              <b>3+ years</b>
            </div>
            <div className="fact">
              <span>Education</span>
              <b>B.E. IT · 8.6 CGPA</b>
            </div>
            <div className="fact">
              <span>Languages</span>
              <b>English · हिंदी · मराठी</b>
            </div>
          </div>

          <div className="code-card">
            <div className="code-card__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>sohan.js</span>
            </div>
            <pre aria-label="Sohan's profile as a JavaScript object">
              <span className="c-key">const</span> sohan <span className="c-punc">=</span> {'{'}
              {'\n  '}name<span className="c-punc">:</span> <span className="c-str">'Sohan Khedekar'</span>
              <span className="c-punc">,</span>
              {'\n  '}role<span className="c-punc">:</span> <span className="c-str">'Full Stack Developer'</span>
              <span className="c-punc">,</span>
              {'\n  '}base<span className="c-punc">:</span> <span className="c-str">'Mumbai, India'</span>
              <span className="c-punc">,</span>
              {'\n  '}experience<span className="c-punc">:</span> <span className="c-str">'3+ years'</span>
              <span className="c-punc">,</span>
              {'\n  '}education<span className="c-punc">:</span> <span className="c-str">'B.E. IT · CGPA 8.6'</span>
              <span className="c-punc">,</span>
              {'\n  '}speaks<span className="c-punc">:</span> [<span className="c-str">'English'</span>
              <span className="c-punc">,</span> <span className="c-str">'Hindi'</span>
              <span className="c-punc">,</span> <span className="c-str">'Marathi'</span>]
              <span className="c-punc">,</span>
              {'\n  '}openTo<span className="c-punc">:</span> [<span className="c-str">'full stack'</span>
              <span className="c-punc">,</span> <span className="c-str">'mobile'</span>]
              <span className="c-punc">,</span>
              {'\n  '}currently<span className="c-punc">:</span> <span className="c-str">'Senior Full Stack Dev @ Being Sevak'</span>
              <span className="c-punc">,</span>
              {'\n'}
              <span className="c-punc">{'}'}</span>
            </pre>
          </div>
        </div>

        <div className="skill-groups" aria-label="Skills grouped by area">
          {groups.map(([title, items]) => (
            <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <div className="pills">
                {items.map((item) => (
                  <span className="pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
