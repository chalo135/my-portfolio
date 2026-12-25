/**
 * The ink splash behind the day / night toggle.
 *
 * The browser takes a picture of the old theme, the page switches underneath,
 * and the new theme is revealed through a growing ink blob: a wavy main blob
 * with droplets that fly out ahead of it and get swallowed.
 *
 * Without View Transitions support, or under reduced motion, the theme just
 * switches.
 */

const DURATION = 950
/** Keyframes the browser blends between. More is smoother but heavier. */
const STEPS = 26
/** Bumps around the blob's edge. */
const POINTS = 68
const DROPS = 28
const TAU = Math.PI * 2

/** Slow start, quick burst, soft landing. */
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 3
const rand = (min: number, max: number) => min + Math.random() * (max - min)
const n = (value: number) => value.toFixed(1)

/** A circle as two arcs, drawn the same way round as the blob. */
function circle(x: number, y: number, r: number) {
  return `M${n(x - r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x + r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x - r)} ${n(y)}Z`
}

/** A smooth closed curve through the points. */
function smooth(points: [number, number][]) {
  const count = points.length
  const at = (i: number) => points[(i + count) % count]
  let d = `M${n(points[0][0])} ${n(points[0][1])}`
  for (let i = 0; i < count; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`
  }
  return `${d}Z`
}

/** One `clip-path: path()` per step. Every step has the same commands in the
 *  same order, which is what lets the browser animate between them. */
function inkFrames(x: number, y: number, width: number, height: number): string[] {
  // Far enough to cover the furthest corner even where the edge dips in.
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) * 1.22

  const bumps = Array.from({ length: POINTS }, (_, i) => ({
    angle: (i / POINTS) * TAU + rand(-0.03, 0.03),
    // Uneven on purpose: a regular in-out pattern looks like a cog, not ink.
    size: rand(-0.045, 0.06) + Math.sin(i * 0.9) * 0.025,
    phase: rand(0, TAU),
  }))

  const drops = Array.from({ length: DROPS }, (_, i) => ({
    angle: (i / DROPS) * TAU + rand(-0.25, 0.25),
    distance: rand(0.12, 0.8) * reach,
    radius: rand(5, 22) * Math.min(1.5, Math.max(0.7, width / 1100)),
    delay: rand(0, 0.12),
  }))

  return Array.from({ length: STEPS + 1 }, (_, step) => {
    const t = step / STEPS
    const radius = 2 + ease(t) * reach
    // Lumpy while small, calmer as it fills the page.
    const lump = 1.6 - t

    const blob = smooth(
      bumps.map(({ angle, size, phase }) => {
        const r = radius * (1 + size * lump + Math.sin(t * 7 + phase) * 0.02)
        return [x + Math.cos(angle) * r, y + Math.sin(angle) * r]
      })
    )

    const splash = drops.map(({ angle, distance, radius: size, delay }) => {
      const flight = Math.min(1, Math.max(0, (t - delay) / 0.55))
      const away = easeOut(flight) * distance
      const r = Math.max(0.1, size * Math.min(1, flight * 4))
      return circle(x + Math.cos(angle) * away, y + Math.sin(angle) * away, r)
    })

    return `path("${blob}${splash.join('')}")`
  })
}

let latest = 0

/**
 * Runs `apply` (which must switch the theme synchronously) behind the splash.
 * `from` is the point it bursts from, normally the middle of the button.
 */
export function wipeTheme(apply: () => void, from?: { x: number; y: number }) {
  const root = document.documentElement
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!from || calm || typeof document.startViewTransition !== 'function') {
    apply()
    return
  }

  const run = ++latest
  // globals.css switches CSS transitions off while this class is on, so the
  // new theme is fully painted before it is revealed.
  root.classList.add('theme-wipe')

  const transition = document.startViewTransition(apply)
  let ink: Animation | undefined

  transition.ready
    .then(() => {
      ink = root.animate(
        { clipPath: inkFrames(from.x, from.y, window.innerWidth, window.innerHeight) },
        { duration: DURATION, easing: 'linear', fill: 'both', pseudoElement: '::view-transition-new(root)' }
      )
    })
    // Skipped (a second click, a hidden tab): the theme has still switched.
    .catch(() => {})

  transition.finished
    .catch(() => {})
    .finally(() => {
      ink?.cancel()
      if (run === latest) root.classList.remove('theme-wipe')
    })
}
