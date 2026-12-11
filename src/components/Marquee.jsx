import { skills } from '../data/portfolio'

const focus = [
  'CRM PANELS',
  'REST APIs',
  'FLUTTER APPS',
  'AWS DEPLOYS',
  'AUTOMATION',
  'MUMBAI',
]

function Row({ items, alt = false, marquee = false }) {
  const content = (
    <div className="marquee__group">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className={marquee ? 'mono' : ''}>
          {item}
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee${alt ? ' marquee--alt' : ''}`} aria-hidden={marquee ? 'true' : undefined}>
      <div className="marquee__track">
        {content}
        {content}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <>
      <div className="sr-only">
        Skills: {skills.join(', ')}. Focus: {focus.join(', ')}.
      </div>
      <Row items={skills} />
      <Row items={focus} alt marquee />
    </>
  )
}
