import { useCallback, useEffect, useRef, useState } from 'react'
import Logo from '../Logo/Logo'
import useLanguage from '../../hooks/useLanguage'
import styles from './IntroLoader.module.scss'

const STORAGE_KEY = 'introSeen'
const DURATION = 1.5 // seconds
const FADE_MS = 300
const STAGE_W = 1440
const STAGE_H = 900
const TRAIL_LENGTH = 260 // visible trail behind the plane

function shouldShow() {
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
    return !localStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
}

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3)
const launch = (u: number) => 0.2 * u + 0.8 * u * u // starts gently, accelerates out

// Overlay shown once on the first visit. The page is already rendered underneath,
// so crawlers and screen readers get the real content.
export default function IntroLoader() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(shouldShow)
  const [leaving, setLeaving] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<SVGPathElement>(null)
  const planeRef = useRef<SVGGElement>(null)
  const runwayRef = useRef<SVGPathElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const checkRefs = useRef<(HTMLSpanElement | null)[]>([])

  const finish = useCallback(() => setLeaving(true), [])

  useEffect(() => {
    if (!leaving) return
    const timeout = setTimeout(() => setVisible(false), FADE_MS)
    return () => clearTimeout(timeout)
  }, [leaving])

  useEffect(() => {
    if (!visible) return
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore storage errors
    }

    const stage = stageRef.current
    const trail = trailRef.current
    const plane = planeRef.current
    if (!stage || !trail || !plane) return

    // Scale the 1440x900 scene so it covers any viewport
    const fit = () => {
      stage.style.transform = `scale(${Math.max(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H)})`
    }
    fit()
    window.addEventListener('resize', fit)

    const L = trail.getTotalLength()

    const pop = (el: HTMLElement | null, t: number, start: number, dur: number, fade: number) => {
      if (!el) return
      const v = easeOut(clamp((t - start) / dur))
      el.style.opacity = String(v * fade)
      el.style.transform = `translateY(${(1 - v) * 8}px)`
    }

    // One clock drives the plane, the trail and the text so they never drift apart
    const frame = (t: number) => {
      const span = (a: number, b: number) => clamp((t - a) / (b - a))

      // Flight: 0.08 s to 0.98 s. s runs past the path end so the trail's tail also leaves
      const s = (L + TRAIL_LENGTH) * launch(span(0.08, 0.98))
      const head = Math.min(s, L)
      const tail = Math.max(0, s - TRAIL_LENGTH)

      if (head - tail > 0.5) {
        trail.setAttribute('stroke-dasharray', `${head - tail} ${L * 3}`)
        trail.setAttribute('stroke-dashoffset', String(-tail))
        trail.setAttribute('opacity', '1')
      } else {
        trail.setAttribute('opacity', '0')
      }

      if (s < L) {
        const at = Math.min(s, L - 1)
        const a = trail.getPointAtLength(at)
        const b = trail.getPointAtLength(at + 1)
        const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
        plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${angle}) scale(2.4) translate(-12 -12)`)
        plane.setAttribute('opacity', String(easeOut(span(0, 0.08))))
      } else {
        plane.setAttribute('opacity', '0')
      }

      // Everything else fades out together at the end: 1.25 s to 1.5 s
      const fade = 1 - span(1.25, 1.5)
      checkRefs.current.forEach((el, i) => pop(el, t, 0.15 + i * 0.15, 0.18, fade))
      pop(wordRef.current, t, 0.62, 0.28, fade)
      runwayRef.current?.setAttribute('opacity', String(fade))
    }

    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const elapsed = (now - t0) / 1000
      frame(Math.min(elapsed, DURATION))
      if (elapsed < DURATION) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fit)
    }
  }, [visible, finish])

  if (!visible) return null

  return (
    <div className={`${styles.loader} ${leaving ? styles.leaving : ''}`}>
      <button type="button" className={styles.skip} onClick={finish}>
        {t.loader.skip}
      </button>

      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        <div className={styles.center}>
          <div ref={wordRef} className={styles.word}>
            <Logo size="lg" />
            <p className={styles.tagline}>{t.loader.tagline}</p>
          </div>
        </div>

        <div className={styles.checks}>
          {t.loader.checks.map((check, i) => (
            <span key={check} ref={el => { checkRefs.current[i] = el }}>
              {check}
            </span>
          ))}
        </div>

        <svg className={styles.scene} width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}>
          <path ref={runwayRef} className={styles.runway} d="M 200 660 L 330 660" />
          <path ref={trailRef} className={styles.trail} d="M 260 660 C 620 660, 900 520, 1560 -80" opacity="0" />
          <g ref={planeRef} opacity="0" transform="translate(260 660) scale(2.4) translate(-12 -12)">
            <path className={styles.planeBody} d="M2 5 L22 12 L2 19 L6.5 12 Z" />
            <path className={styles.planeLine} d="M6.5 12 L22 12" />
            <path className={styles.planeWing} d="M6.5 12 L2 19 L10 13.5 Z" />
          </g>
        </svg>
      </div>
    </div>
  )
}
