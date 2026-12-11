import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Floating code glyphs, connected by faint lines. Ported from the original
// canvas background and made theme-aware.
export default function BackgroundField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let raf = 0
    let palette = { amb: '#FFB000', teal: '#2EC4B6' }
    let currentTheme = ''

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement)
      palette = {
        amb: styles.getPropertyValue('--amb').trim() || '#FFB000',
        teal: styles.getPropertyValue('--teal').trim() || '#2EC4B6',
      }
      currentTheme = document.documentElement.dataset.theme
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    readPalette()
    resize()

    const glyphs = [
      '</>', '{ }', '=>', '( )', '[ ]', 'npm', 'git', 'SQL', 'API', 'AWS',
      'JWT', '&&', '#', 'dart', 'node', '++', ';', 'fn', 'const', 'async',
    ]

    const mouse = { x: -999, y: -999 }
    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -(0.0002 + Math.random() * 0.0005),
      glyph: glyphs[i % glyphs.length],
      size: 11 + Math.random() * 15,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.008,
      sx: 0,
      sy: 0,
    }))

    const draw = () => {
      if (document.documentElement.dataset.theme !== currentTheme) readPalette()
      ctx.clearRect(0, 0, width, height)

      particles.forEach((p, i) => {
        p.x = (p.x + p.vx + 1) % 1
        p.y = (p.y + p.vy + 1) % 1
        p.rot += p.vr

        let px = p.x * width
        let py = p.y * height
        const dist = Math.hypot(px - mouse.x, py - mouse.y) || 1
        if (dist < 170) {
          px += ((px - mouse.x) / dist) * 38
          py += ((py - mouse.y) / dist) * 38
        }
        p.sx = px
        p.sy = py

        ctx.save()
        ctx.translate(px, py)
        ctx.rotate(Math.sin(p.rot) * 0.4)
        ctx.globalAlpha = 0.2
        ctx.fillStyle = i % 3 ? palette.amb : palette.teal
        ctx.font = `700 ${p.size}px "JetBrains Mono", monospace`
        ctx.fillText(p.glyph, 0, 0)
        ctx.restore()
      })

      ctx.globalAlpha = 0.065
      ctx.strokeStyle = palette.teal
      ctx.setLineDash([4, 7])
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const d = Math.hypot(
            particles[i].sx - particles[j].sx,
            particles[i].sy - particles[j].sy,
          )
          if (d < 140) {
            ctx.beginPath()
            ctx.moveTo(particles[i].sx, particles[i].sy)
            ctx.lineTo(particles[i].sx, particles[j].sy)
            ctx.lineTo(particles[j].sx, particles[j].sy)
            ctx.stroke()
          }
        }
      }
      ctx.setLineDash([])
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas id="bg" ref={canvasRef} aria-hidden="true" />
}
