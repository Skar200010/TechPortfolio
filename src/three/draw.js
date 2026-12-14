const MONO = "'JetBrains Mono', monospace"

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return value / 2147483647
  }
}

export function drawCalendar(ctx, w, h, { date, dark }) {
  const paper = dark ? '#1d1a14' : '#fffbf2'
  const ink = dark ? '#f2ebdc' : '#201d17'
  const mute = dark ? '#a79e8c' : '#5c5344'
  const line = dark ? 'rgba(242,235,220,.16)' : 'rgba(32,29,23,.14)'
  const teal = dark ? '#2ec4b6' : '#0e7c72'
  const amber = dark ? '#ffb000' : '#b06400'

  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = line
  ctx.lineWidth = 3
  roundRect(ctx, 14, 14, w - 28, h - 28, 16)
  ctx.stroke()

  ctx.fillStyle = teal
  roundRect(ctx, 16, 16, w - 32, 136, 12)
  ctx.fill()

  ctx.fillStyle = '#07110f'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.font = `700 56px ${MONO}`
  ctx.fillText(`${date.monthName} ${date.year}`, 48, 90)

  ctx.textAlign = 'right'
  ctx.font = `700 22px ${MONO}`
  ctx.globalAlpha = 0.72
  ctx.fillText('TODAY', w - 48, 86)
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(w - 158, 86, 6, 0, Math.PI * 2)
  ctx.fillStyle = '#07110f'
  ctx.fill()

  const left = 58
  const right = w - 58
  const colW = (right - left) / 7
  const weekdays = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']
  ctx.fillStyle = mute
  ctx.font = `700 22px ${MONO}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  weekdays.forEach((label, index) => {
    ctx.fillText(label, left + colW * index + colW / 2, 214)
  })

  ctx.strokeStyle = line
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(left, 248)
  ctx.lineTo(right, 248)
  ctx.stroke()

  const startY = 300
  const rowH = 80
  for (let i = 0; i < 42; i += 1) {
    const number = i - date.firstWeekday + 1
    if (number < 1 || number > date.daysInMonth) continue
    const column = i % 7
    const row = Math.floor(i / 7)
    const x = left + colW * column + colW / 2
    const y = startY + row * rowH
    const today = number === date.day
    if (today) {
      ctx.fillStyle = amber
      roundRect(ctx, x - 47, y - 30, 94, 60, 10)
      ctx.fill()
      ctx.fillStyle = '#16130d'
      ctx.font = `700 30px ${MONO}`
      ctx.globalAlpha = 1
    } else {
      ctx.fillStyle = ink
      ctx.font = `500 30px ${MONO}`
      ctx.globalAlpha = 0.84
    }
    ctx.fillText(String(number), x, y + 1)
    ctx.globalAlpha = 1
  }

  ctx.fillStyle = mute
  ctx.globalAlpha = 0.62
  ctx.font = `600 17px ${MONO}`
  ctx.fillText('MUMBAI · IST', w / 2, h - 40)
  ctx.globalAlpha = 1
}

export function drawLaptop(ctx, w, h, { isLit }) {
  ctx.fillStyle = '#0a100e'
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = '#131a16'
  ctx.fillRect(0, 0, w, 58)
  const dots = ['#ff6b4a', '#ffb000', '#2ec4b6']
  dots.forEach((color, index) => {
    ctx.beginPath()
    ctx.arc(30 + index * 26, 29, 6, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  })
  ctx.fillStyle = '#7e8a7d'
  ctx.font = `500 19px ${MONO}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('sohan.js', 112, 30)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#46524a'
  ctx.font = `500 17px ${MONO}`
  ctx.fillText(isLit ? 'live' : 'offline', w - 28, 30)

  const reflection = ctx.createLinearGradient(0, 0, w, h)
  reflection.addColorStop(0, 'rgba(255,255,255,.035)')
  reflection.addColorStop(0.45, 'rgba(255,255,255,0)')
  reflection.addColorStop(1, 'rgba(255,255,255,.02)')
  ctx.fillStyle = reflection
  ctx.fillRect(0, 58, w, h - 58)

  if (!isLit) {
    ctx.strokeStyle = '#4e5650'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(512, 280, 72, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(512, 226)
    ctx.lineTo(512, 286)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(512, 286, 52, -0.7, 1.9)
    ctx.stroke()

    ctx.fillStyle = '#89948b'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 30px ${MONO}`
    ctx.fillText('CLICK TO ENTER', 512, 430)
    ctx.fillStyle = '#5c6660'
    ctx.font = `400 20px ${MONO}`
    ctx.fillText('pull the cord for light', 512, 472)
  } else {
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    const lines = [
      [['const ', '#ffb000'], ['sohan', '#e9e2d0'], [' = {', '#8a948c']],
      [['  role', '#2ec4b6'], [": 'full stack'", '#ffb000'], [',', '#e9e2d0']],
      [['  exp', '#2ec4b6'], [": '3+ yrs'", '#ffb000'], [',', '#e9e2d0']],
      [['  stack', '#2ec4b6'], [": 'mern + flutter'", '#ffb000'], [',', '#e9e2d0']],
      [['  open', '#2ec4b6'], [': true', '#ff6b4a'], [',', '#e9e2d0']],
      [['}', '#e9e2d0']],
    ]
    ctx.font = `500 30px ${MONO}`
    lines.forEach((segments, lineIndex) => {
      let x = 58
      const y = 132 + lineIndex * 46
      segments.forEach(([text, color]) => {
        ctx.fillStyle = color
        ctx.fillText(text, x, y)
        x += ctx.measureText(text).width
      })
    })

    ctx.fillStyle = '#6f7b72'
    ctx.font = `400 18px ${MONO}`
    ctx.fillText('// ready when you are', 58, 438)

    ctx.fillStyle = '#2ec4b6'
    roundRect(ctx, w - 356, h - 104, 300, 60, 30)
    ctx.fill()
    ctx.fillStyle = '#07110f'
    ctx.textAlign = 'center'
    ctx.font = `700 24px ${MONO}`
    ctx.fillText('ENTER PORTFOLIO ↗', w - 206, h - 73)

    ctx.fillStyle = '#2ec4b6'
    ctx.fillRect(58, 438, 13, 24)
  }
}

export function drawPoster(ctx, w, h) {
  ctx.fillStyle = '#0f1b24'
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = 'rgba(255,176,0,.2)'
  ctx.lineWidth = 2
  ctx.strokeRect(20, 20, w - 40, h - 40)

  ctx.strokeStyle = 'rgba(46,196,182,.1)'
  ctx.lineWidth = 1
  for (let x = 40; x < w; x += 48) {
    ctx.beginPath()
    ctx.moveTo(x, 40)
    ctx.lineTo(x, h - 40)
    ctx.stroke()
  }
  for (let y = 40; y < h; y += 48) {
    ctx.beginPath()
    ctx.moveTo(40, y)
    ctx.lineTo(w - 40, y)
    ctx.stroke()
  }

  ctx.fillStyle = '#ffb000'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `700 200px ${MONO}`
  ctx.fillText('</>', w / 2, h * 0.44)

  ctx.strokeStyle = 'rgba(46,196,182,.55)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(w * 0.28, h * 0.63)
  ctx.lineTo(w * 0.72, h * 0.63)
  ctx.stroke()

  ctx.fillStyle = '#bdb4a2'
  ctx.font = `500 26px ${MONO}`
  ctx.fillText('BUILD · SHIP', w / 2, h * 0.72)
  ctx.fillText('REPEAT', w / 2, h * 0.775)
}

export function drawPhoto(ctx, w, h) {
  ctx.fillStyle = '#101b22'
  ctx.fillRect(0, 0, w, h)

  const glow = ctx.createRadialGradient(w * 0.78, h * 0.2, 4, w * 0.78, h * 0.2, 90)
  glow.addColorStop(0, 'rgba(255,233,176,.9)')
  glow.addColorStop(1, 'rgba(255,233,176,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)
  ctx.beginPath()
  ctx.arc(w * 0.78, h * 0.2, 34, 0, Math.PI * 2)
  ctx.fillStyle = '#ffe9b0'
  ctx.fill()

  const rand = seeded(4)
  for (let i = 0; i < 18; i += 1) {
    const bw = 28 + rand() * 46
    const bh = 40 + rand() * 190
    ctx.fillStyle = i % 3 === 0 ? '#213b48' : '#1b303b'
    ctx.fillRect(20 + i * 33, h - 30 - bh, bw, bh)
    if (rand() > 0.45) {
      ctx.fillStyle = 'rgba(255,176,0,.55)'
      ctx.fillRect(28 + i * 33, h - 44 - bh * 0.4, 5, 8)
    }
  }

  ctx.fillStyle = '#ffb000'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.font = `700 30px ${MONO}`
  ctx.fillText('SK', 26, 44)
  ctx.fillStyle = 'rgba(189,180,162,.75)'
  ctx.font = `500 15px ${MONO}`
  ctx.fillText('MUMBAI', 26, h - 30)
}

export function drawCorkboard(ctx, w, h) {
  ctx.fillStyle = '#8a6a4a'
  ctx.fillRect(0, 0, w, h)
  const rand = seeded(9)
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = `rgba(50,32,18,${0.03 + rand() * 0.08})`
    ctx.fillRect(rand() * w, rand() * h, 2 + rand() * 4, 2 + rand() * 4)
  }
  ctx.strokeStyle = 'rgba(60,38,20,.35)'
  ctx.lineWidth = 4
  ctx.strokeRect(12, 12, w - 24, h - 24)

  const note = ({ x, y, nw, nh, rot, color, ink, title, sub, titleSize = 38 }) => {
    ctx.save()
    ctx.translate(x + nw / 2, y + nh / 2)
    ctx.rotate(rot)
    ctx.shadowColor = 'rgba(30,18,8,.35)'
    ctx.shadowBlur = 16
    ctx.shadowOffsetY = 10
    ctx.fillStyle = color
    ctx.fillRect(-nw / 2, -nh / 2, nw, nh)
    ctx.shadowColor = 'transparent'
    ctx.fillStyle = ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 ${titleSize}px ${MONO}`
    ctx.fillText(title, 0, -nh * 0.03)
    if (sub) {
      ctx.globalAlpha = 0.7
      ctx.font = `500 19px ${MONO}`
      ctx.fillText(sub, 0, nh * 0.25)
      ctx.globalAlpha = 1
    }
    ctx.beginPath()
    ctx.arc(0, -nh / 2 + 16, 7, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(20,12,6,.55)'
    ctx.fill()
    ctx.restore()
  }

  note({ x: 58, y: 64, nw: 198, nh: 182, rot: -0.04, color: '#2ec4b6', ink: '#0f1a18', title: 'CRM', sub: 'leads' })
  note({ x: 304, y: 88, nw: 204, nh: 174, rot: 0.035, color: '#ffb000', ink: '#3d2800', title: 'RBAC', sub: 'roles' })
  note({ x: 560, y: 58, nw: 214, nh: 198, rot: -0.03, color: '#ff6b4a', ink: '#2b0d05', title: 'FLUTTER', sub: 'android', titleSize: 30 })
  note({ x: 148, y: 336, nw: 236, nh: 182, rot: 0.025, color: '#f1eadb', ink: '#1a1916', title: 'AWS', sub: 'deployed' })
  note({ x: 508, y: 342, nw: 252, nh: 176, rot: -0.02, color: '#bdb4a2', ink: '#1a1916', title: '8+ SHIPPED', sub: '3+ years', titleSize: 28 })
}

export function drawWindow(ctx, w, h, { night }) {
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  if (night) {
    sky.addColorStop(0, '#0d1720')
    sky.addColorStop(0.72, '#1b2f3c')
    sky.addColorStop(1, '#223e4e')
  } else {
    sky.addColorStop(0, '#9cc7df')
    sky.addColorStop(0.7, '#cfe4ef')
    sky.addColorStop(1, '#e7f2f7')
  }
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  if (night) {
    const rand = seeded(12)
    for (let i = 0; i < 48; i += 1) {
      ctx.beginPath()
      ctx.arc(rand() * w, rand() * h * 0.55, rand() * 1.8 + 0.4, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(241,234,219,${0.35 + rand() * 0.55})`
      ctx.fill()
    }
    const moonX = w * 0.72
    const moonY = h * 0.18
    const glow = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 110)
    glow.addColorStop(0, 'rgba(255,233,176,.5)')
    glow.addColorStop(1, 'rgba(255,233,176,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)
    ctx.beginPath()
    ctx.arc(moonX, moonY, 42, 0, Math.PI * 2)
    ctx.fillStyle = '#ffe9b0'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(moonX - 16, moonY - 10, 37, 0, Math.PI * 2)
    ctx.fillStyle = '#1b2f3c'
    ctx.fill()
  } else {
    const sunX = w * 0.74
    const sunY = h * 0.17
    const glow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 130)
    glow.addColorStop(0, 'rgba(255,225,150,.8)')
    glow.addColorStop(1, 'rgba(255,225,150,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)
    ctx.beginPath()
    ctx.arc(sunX, sunY, 46, 0, Math.PI * 2)
    ctx.fillStyle = '#ffe09a'
    ctx.fill()
  }

  const rand = seeded(night ? 4 : 7)
  const base = h * 0.86
  let x = -20
  while (x < w + 20) {
    const bw = 34 + rand() * 56
    const bh = 70 + rand() * 260
    ctx.fillStyle = night ? '#081016' : '#7c9aa8'
    ctx.fillRect(x, base - bh, bw, bh + 30)
    if (rand() > 0.35) {
      const wx = x + 8 + rand() * (bw - 20)
      const wy = base - bh + 16 + rand() * 50
      ctx.fillStyle = night ? 'rgba(255,176,0,.8)' : 'rgba(255,255,255,.55)'
      ctx.fillRect(wx, wy, 5, 7)
    }
    x += bw + 5 + rand() * 10
  }

  ctx.fillStyle = night ? 'rgba(4,10,14,.55)' : 'rgba(255,255,255,.06)'
  ctx.fillRect(0, 0, w, h)
}

export function drawKeyboard(ctx, w, h) {
  ctx.fillStyle = '#1b1e1b'
  ctx.fillRect(0, 0, w, h)
  const cols = 14
  const rows = 5
  const gap = 6
  const padX = 18
  const padY = 16
  const keyW = (w - padX * 2 - gap * (cols - 1)) / cols
  const keyH = (h - padY * 2 - gap * (rows - 1)) / rows
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (row === 4 && col > 3 && col < 9) continue
      ctx.fillStyle = row === 0 ? '#2a2d29' : '#252824'
      roundRect(ctx, padX + col * (keyW + gap), padY + row * (keyH + gap), keyW, keyH, 6)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,.035)'
      ctx.fillRect(padX + col * (keyW + gap) + 4, padY + row * (keyH + gap) + 3, keyW - 8, 2)
    }
  }
  ctx.fillStyle = '#2a2d29'
  roundRect(ctx, padX + 4 * (keyW + gap), padY + 4 * (keyH + gap), keyW * 7 + gap * 6, keyH, 6)
  ctx.fill()
}

export function drawMug(ctx, w, h) {
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#b06400'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `700 ${Math.round(w * 0.34)}px ${MONO}`
  ctx.fillText('SK', w / 2, h / 2)
}

export function drawShadow(ctx, w, h) {
  ctx.clearRect(0, 0, w, h)
  const gradient = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2)
  gradient.addColorStop(0, 'rgba(0,0,0,.55)')
  gradient.addColorStop(0.55, 'rgba(0,0,0,.22)')
  gradient.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)
}

export function drawRug(ctx, w, h) {
  ctx.clearRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.beginPath()
  ctx.ellipse(0, 0, w * 0.47, h * 0.42, 0, 0, Math.PI * 2)
  ctx.fillStyle = '#5a3b2a'
  ctx.fill()
  ctx.strokeStyle = 'rgba(201,148,106,.6)'
  ctx.lineWidth = 7
  ctx.setLineDash([16, 12])
  ctx.beginPath()
  ctx.ellipse(0, 0, w * 0.4, h * 0.34, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.strokeStyle = 'rgba(255,176,0,.12)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.ellipse(0, 0, w * 0.3, h * 0.24, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

export function drawWood(ctx, w, h) {
  ctx.fillStyle = '#5e4128'
  ctx.fillRect(0, 0, w, h)
  const rand = seeded(3)
  const plankH = h / 7
  for (let i = 0; i < 7; i += 1) {
    ctx.fillStyle = i % 2 ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.025)'
    ctx.fillRect(0, i * plankH, w, plankH)
    ctx.fillStyle = 'rgba(20,10,4,.4)'
    ctx.fillRect(0, i * plankH, w, 3)
    for (let g = 0; g < 22; g += 1) {
      ctx.strokeStyle = `rgba(20,10,4,${0.05 + rand() * 0.1})`
      ctx.lineWidth = 1 + rand() * 2
      const y = i * plankH + 8 + rand() * (plankH - 16)
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(w * 0.3, y + rand() * 8, w * 0.7, y - rand() * 8, w, y + rand() * 6)
      ctx.stroke()
    }
  }
}

export function drawClockLabel(ctx, w, h, text) {
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#a79e8c'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `700 ${Math.round(h * 0.48)}px ${MONO}`
  ctx.fillText(`IST ${text}`, w / 2, h / 2)
}
