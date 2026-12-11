import { useEffect, useState } from 'react'
import { commands } from '../data/portfolio'

export default function Terminal() {
  const [output, setOutput] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(commands.map(([prefix, text]) => prefix + text).join('\n'))
      return undefined
    }

    let i = 0
    let j = 0
    let buffer = ''
    let timer

    const tick = () => {
      if (i >= commands.length) {
        timer = setTimeout(() => {
          i = 0
          j = 0
          buffer = ''
          setOutput('')
          tick()
        }, 2600)
        return
      }

      const [prefix, text] = commands[i]
      if (j === 0) buffer += prefix

      if (j < text.length) {
        buffer += text[j]
        j += 1
        setOutput(buffer)
        timer = setTimeout(tick, 42)
      } else {
        buffer += '\n'
        i += 1
        j = 0
        setOutput(buffer)
        timer = setTimeout(tick, 520)
      }
    }

    tick()
    return () => clearTimeout(timer)
  }, [])

  const lines = output.split('\n')

  return (
    <div
      className="terminal"
      role="img"
      aria-label="Animated terminal: whoami, npm run build, git push, deploy to AWS, live on production."
    >
      <div className="terminal__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>sohan@portfolio — zsh</span>
      </div>
      <div className="terminal__body" aria-hidden="true">
        {lines.map((line, index) => {
          if (line.startsWith('$')) {
            return (
              <div key={index}>
                <b>$</b>
                {line.slice(1)}
              </div>
            )
          }
          if (line.startsWith('✓')) {
            return (
              <div key={index} className="ok">
                {line}
              </div>
            )
          }
          if (line.startsWith('>')) {
            return (
              <div key={index} style={{ color: '#2ec4b6' }}>
                {line.slice(1)}
              </div>
            )
          }
          return <div key={index}>{line}</div>
        })}
        <span className="terminal__caret" />
      </div>
    </div>
  )
}
