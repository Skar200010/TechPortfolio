import { useMemo } from 'react'

export default function SplitText({ text, className = '' }) {
  const chars = useMemo(() => Array.from(text), [text])
  return (
    <span className={className} aria-label={text}>
      {chars.map((char, i) => (
        <span className="ch" aria-hidden="true" key={`${char}-${i}`}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}
