import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Build a canvas-backed texture. `draw` receives a 2D context plus width and
 * height; rerender by changing one of the `deps` values.
 */
export function useCanvasTexture(width, height, draw, deps = [], options = {}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    draw(ctx, width, height)
    const next = new THREE.CanvasTexture(canvas)
    next.colorSpace = THREE.SRGBColorSpace
    next.anisotropy = options.anisotropy ?? 8
    if (options.repeat) {
      next.wrapS = THREE.RepeatWrapping
      next.wrapT = THREE.RepeatWrapping
      next.repeat.set(options.repeat[0], options.repeat[1])
    }
    next.needsUpdate = true
    return next
    // The draw callback is stable per render; deps intentionally drive redraws.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => () => texture.dispose(), [texture])
  return texture
}
