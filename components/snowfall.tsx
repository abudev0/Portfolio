"use client"

import { useEffect, useRef } from "react"

/**
 * Full-viewport canvas snowfall.
 *
 * - Four depth layers (far / mid / near / foreground bokeh) with their own size, speed, opacity and blur.
 * - Per-flake sway plus a slowly drifting global wind with gusts.
 * - Some mid/near flakes are rotating six-armed crystals; the rest are soft round flakes.
 * - Flakes are pre-rendered sprites (drawImage only per frame), frame-rate independent.
 * - Pauses while the tab is hidden; fewer flakes on small / touch screens.
 * - prefers-reduced-motion: draws one light static frame and does not animate.
 * - pointer-events: none, so it never blocks clicks or text selection.
 */

type Layer = {
  sizeMin: number
  sizeMax: number
  speedMin: number
  speedMax: number
  alphaMin: number
  alphaMax: number
  sway: number
  windFactor: number
  share: number
  crystalChance: number
  blur: number
}

const LAYERS: Layer[] = [
  // far: tiny, slow, faint
  { sizeMin: 1, sizeMax: 2.2, speedMin: 20, speedMax: 38, alphaMin: 0.35, alphaMax: 0.6, sway: 8, windFactor: 0.45, share: 0.44, crystalChance: 0, blur: 0.35 },
  // mid
  { sizeMin: 2.2, sizeMax: 3.8, speedMin: 40, speedMax: 68, alphaMin: 0.55, alphaMax: 0.85, sway: 16, windFactor: 0.75, share: 0.32, crystalChance: 0.12, blur: 0.25 },
  // near: big, fast, bright
  { sizeMin: 4.2, sizeMax: 7.5, speedMin: 75, speedMax: 120, alphaMin: 0.7, alphaMax: 0.98, sway: 28, windFactor: 1, share: 0.2, crystalChance: 0.28, blur: 0.2 },
  // foreground bokeh: very large, soft, translucent, fastest
  { sizeMin: 10, sizeMax: 18, speedMin: 120, speedMax: 170, alphaMin: 0.12, alphaMax: 0.28, sway: 36, windFactor: 1.25, share: 0.04, crystalChance: 0, blur: 0.9 },
]

type Flake = {
  x: number
  y: number
  r: number
  vy: number
  alpha: number
  layer: number
  swayAmp: number
  swayFreq: number
  phase: number
  crystal: boolean
  rot: number
  spin: number
}

const SPRITE_SIZE = 64

function makeRoundSprite(blur: number): HTMLCanvasElement {
  const c = document.createElement("canvas")
  c.width = c.height = SPRITE_SIZE
  const g = c.getContext("2d")!
  const h = SPRITE_SIZE / 2
  const grad = g.createRadialGradient(h, h, 0, h, h, h)
  const core = Math.max(0.05, 0.55 - blur * 0.6)
  grad.addColorStop(0, "rgba(255,255,255,1)")
  grad.addColorStop(core, "rgba(250,252,255,0.95)")
  // faint cool rim keeps flakes readable on light/bright areas too
  grad.addColorStop(Math.min(0.9, core + 0.3), "rgba(205,218,235,0.45)")
  grad.addColorStop(1, "rgba(160,180,205,0)")
  g.fillStyle = grad
  g.beginPath()
  g.arc(h, h, h, 0, Math.PI * 2)
  g.fill()
  return c
}

function makeCrystalSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas")
  c.width = c.height = SPRITE_SIZE
  const g = c.getContext("2d")!
  const h = SPRITE_SIZE / 2
  const arm = h * 0.86
  g.translate(h, h)
  g.lineCap = "round"

  const drawArms = (stroke: string, width: number) => {
    g.strokeStyle = stroke
    g.lineWidth = width
    for (let i = 0; i < 6; i++) {
      g.save()
      g.rotate((Math.PI / 3) * i)
      g.beginPath()
      g.moveTo(0, 0)
      g.lineTo(0, -arm)
      // two pairs of side branches
      for (const [at, len] of [
        [0.45, 0.28],
        [0.7, 0.2],
      ]) {
        g.moveTo(0, -arm * at)
        g.lineTo(-arm * len, -arm * (at + len * 0.75))
        g.moveTo(0, -arm * at)
        g.lineTo(arm * len, -arm * (at + len * 0.75))
      }
      g.stroke()
      g.restore()
    }
  }

  // soft cool outline first (contrast on light), then the bright crystal
  drawArms("rgba(150,172,200,0.45)", 7)
  drawArms("rgba(255,255,255,0.95)", 3.6)
  g.fillStyle = "rgba(255,255,255,1)"
  g.beginPath()
  g.arc(0, 0, 4, 0, Math.PI * 2)
  g.fill()
  return c
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const smallQuery = window.matchMedia("(max-width: 768px), (pointer: coarse)")

    const roundSprites = LAYERS.map((l) => makeRoundSprite(l.blur))
    const crystalSprite = makeCrystalSprite()

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let raf = 0
    let last = 0
    let time = 0
    let running = false

    const targetCount = () => {
      const area = width * height
      const reduced = reduceQuery.matches
      const small = smallQuery.matches
      // flakes per million CSS px²
      const density = reduced ? 45 : small ? 380 : 300
      const max = reduced ? 70 : small ? 180 : 480
      const min = reduced ? 20 : 60
      return Math.round(Math.min(max, Math.max(min, (area / 1_000_000) * density)))
    }

    const makeFlake = (anywhere: boolean): Flake => {
      const pick = Math.random()
      let layer = 0
      let acc = 0
      for (let i = 0; i < LAYERS.length; i++) {
        acc += LAYERS[i].share
        if (pick <= acc) {
          layer = i
          break
        }
      }
      const l = LAYERS[layer]
      const crystal = Math.random() < l.crystalChance
      const r = rand(l.sizeMin, l.sizeMax) * (crystal ? 1.9 : 1)
      return {
        x: rand(-20, width + 20),
        y: anywhere ? rand(-20, height) : rand(-60, -10),
        r,
        vy: rand(l.speedMin, l.speedMax),
        alpha: rand(l.alphaMin, l.alphaMax),
        layer,
        swayAmp: l.sway * rand(0.5, 1.2),
        swayFreq: rand(0.35, 1.1),
        phase: rand(0, Math.PI * 2),
        crystal,
        rot: rand(0, Math.PI * 2),
        spin: rand(-0.8, 0.8),
      }
    }

    const resize = () => {
      const dprCap = smallQuery.matches ? 1.5 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const target = targetCount()
      if (flakes.length > target) flakes.length = target
      while (flakes.length < target) flakes.push(makeFlake(true))
      for (const f of flakes) {
        if (f.x > width + 40) f.x = rand(0, width)
      }
    }

    // global wind: slow drift + occasional gusts, in px/s
    const windAt = (t: number) =>
      Math.sin(t * 0.13) * 14 + Math.sin(t * 0.047 + 1.3) * 22 + Math.max(0, Math.sin(t * 0.21 + 2)) ** 6 * 38

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        const sx = f.x + Math.sin(time * f.swayFreq + f.phase) * f.swayAmp
        ctx.globalAlpha = f.alpha
        const d = f.r * 2
        if (f.crystal) {
          ctx.save()
          ctx.translate(sx, f.y)
          ctx.rotate(f.rot)
          ctx.drawImage(crystalSprite, -f.r, -f.r, d, d)
          ctx.restore()
        } else {
          ctx.drawImage(roundSprites[f.layer], sx - f.r, f.y - f.r, d, d)
        }
      }
      ctx.globalAlpha = 1
    }

    const step = (dt: number) => {
      time += dt
      const wind = windAt(time)
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        const l = LAYERS[f.layer]
        f.y += f.vy * dt
        f.x += wind * l.windFactor * dt
        if (f.crystal) f.rot += f.spin * dt
        if (f.y - f.r > height + 10) {
          flakes[i] = makeFlake(false)
          continue
        }
        if (f.x > width + 40) f.x -= width + 80
        else if (f.x < -40) f.x += width + 80
      }
    }

    const frame = (now: number) => {
      // clamp dt so a long frame (tab switch, GC) does not teleport flakes
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running || reduceQuery.matches || document.hidden) return
      running = true
      last = 0
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const applyMotionPreference = () => {
      stop()
      flakes = []
      resize()
      if (reduceQuery.matches) {
        draw() // light, static version
      } else {
        start()
      }
    }

    let resizeTimer: number | undefined
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        resize()
        if (!running) draw()
      }, 120)
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    applyMotionPreference()
    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)
    reduceQuery.addEventListener("change", applyMotionPreference)
    smallQuery.addEventListener("change", onResize)

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
      reduceQuery.removeEventListener("change", applyMotionPreference)
      smallQuery.removeEventListener("change", onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="snowfall-canvas"
    />
  )
}
