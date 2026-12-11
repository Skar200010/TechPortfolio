// Tiny synthesised switch click — no audio files, no dependencies.
let audioCtx = null
let enabled = true

try {
  enabled = localStorage.getItem('sk-sound') !== 'off'
} catch (e) {
  /* ignore */
}

export function isSoundOn() {
  return enabled
}

export function setSound(next) {
  enabled = next
  try {
    localStorage.setItem('sk-sound', next ? 'on' : 'off')
  } catch (e) {
    /* ignore */
  }
}

export function playGrab() {
  if (!enabled) return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    audioCtx = audioCtx || new Ctx()
    if (audioCtx.state === 'suspended') audioCtx.resume()
    const t = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(190, t)
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.05)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.025, t + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
    osc.connect(gain).connect(audioCtx.destination)
    osc.start(t)
    osc.stop(t + 0.07)
  } catch (e) {
    /* audio is a bonus, never a blocker */
  }
}

export function playPull() {
  if (!enabled) return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    audioCtx = audioCtx || new Ctx()
    if (audioCtx.state === 'suspended') audioCtx.resume()
    const t = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(340, t)
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.1)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
    osc.connect(gain).connect(audioCtx.destination)
    osc.start(t)
    osc.stop(t + 0.16)
  } catch (e) {
    /* audio is a bonus, never a blocker */
  }
}
