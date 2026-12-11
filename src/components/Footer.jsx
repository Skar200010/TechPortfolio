import { profile } from '../data/portfolio'
import { useTheme } from '../context/ThemeContext'

export default function Footer({ onReplay }) {
  const { isLit, toggle } = useTheme()
  const year = new Date().getFullYear()

  return (
    <footer className="footer wrap">
      <span>
        © {year} <b>{profile.name}</b> · designed &amp; built in Mumbai
      </span>
      <span className="footer__links">
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <button
          type="button"
          className="footer__toggle"
          onClick={toggle}
          aria-pressed={isLit}
        >
          lights {isLit ? 'off' : 'on'}
        </button>
        <button type="button" className="footer__toggle" onClick={onReplay}>
          replay intro
        </button>
        <a href="#top">Back to top ↑</a>
      </span>
    </footer>
  )
}
