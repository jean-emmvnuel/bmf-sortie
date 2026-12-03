import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Mark from './Mark'
import Countdown from './Countdown'
import { Star, Flower, Squiggle, Blob, Arch } from './Shapes'

// Stickers posés autour du titre : position (%), taille (vw mobile), couleur, profondeur
const stickers = [
  { Shape: Flower, x: 10, y: 16, s: 17, c: 'var(--pink)', depth: 1.3, spin: 1 },
  { Shape: Star, x: 88, y: 13, s: 15, c: 'var(--yellow)', depth: 0.9, spin: -1 },
  { Shape: Blob, x: 92, y: 52, s: 11, c: 'var(--blue)', depth: 1.6, spin: 0 },
  { Shape: Squiggle, x: 8, y: 60, s: 20, c: 'var(--lime)', depth: 0.7, spin: 0 },
  { Shape: Arch, x: 14, y: 88, s: 12, c: 'var(--orange)', depth: 1.1, spin: 0 },
  { Shape: Star, x: 84, y: 86, s: 10, c: 'var(--pink)', depth: 1.4, spin: 1 },
]

export default function Hero({ ready = true }) {
  const root = useRef(null)
  const intro = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.hero-title .w', { type: 'words,chars', mask: 'chars' })
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        tl.from('.hero-mark', { y: -30, autoAlpha: 0, duration: 0.9 })
          .from(split.chars, { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.025 }, 0.1)
          .from('.hero-pill', { y: 30, scale: 0.8, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'back.out(1.6)' }, 0.55)
          .from('.cd-tile', { y: 40, rotate: (i) => (i % 2 ? 6 : -6), autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.7)
          .from('.hero-cta', { y: 20, autoAlpha: 0, duration: 0.8 }, 0.95)
          .from('.sticker', { scale: 0, rotate: -90, duration: 1.2, stagger: { each: 0.08, from: 'random' }, ease: 'back.out(1.7)' }, 0.3)
        intro.current = tl
        if (ready) tl.play()

        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 }
        gsap.utils.toArray('.sticker').forEach((el) => {
          const depth = Number(el.dataset.depth)
          const spin = Number(el.dataset.spin)
          gsap.to(el, {
            y: () => -window.innerHeight * 0.6 * depth,
            scale: 1 + depth * 0.4,
            rotate: `+=${160 * (spin || 0.4)}`,
            ease: 'none',
            scrollTrigger: { ...st, scrub: true },
          })
        })
        // En quittant l'accueil, les mots du titre s'envolent chacun dans sa direction
        split.words.forEach((w, i) => {
          gsap.to(w, {
            x: () => (i % 2 ? 1 : -1) * window.innerWidth * gsap.utils.random(0.25, 0.5),
            y: () => window.innerHeight * gsap.utils.random(-0.15, 0.25),
            rotate: gsap.utils.random(-35, 35),
            ease: 'none',
            scrollTrigger: st,
          })
        })
        gsap.to('.hero-pill', { x: (i) => (i % 2 ? 1 : -1) * window.innerWidth * 0.6, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-mark', { scale: 1.8, yPercent: -60, ease: 'none', scrollTrigger: st })
        gsap.to('.countdown, .cd-status', { y: () => window.innerHeight * 0.2, scale: 0.85, autoAlpha: 0, ease: 'none', scrollTrigger: st })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  useEffect(() => {
    if (ready) intro.current?.play()
  }, [ready])

  return (
    <header className="hero" ref={root} id="top">
      <div className="hero-stickers" aria-hidden="true">
        {stickers.map((st, i) => (
          <div
            key={i}
            className="sticker"
            data-depth={st.depth}
            data-spin={st.spin}
            style={{ left: `${st.x}%`, top: `${st.y}%`, '--s': st.s, color: st.c }}
          >
            <st.Shape />
          </div>
        ))}
      </div>

      <div className="hero-copy">
        <Mark className="hero-mark" label="BMF — Black Mafia Family" />
        <h1 className="hero-title">
          <span className="w">Deux jours,</span>
          <span className="w">
            une seule <em>famille.</em>
          </span>
        </h1>
        <ul className="hero-pills" aria-label="Les deux journées">
          <li className="hero-pill" style={{ '--c': 'var(--orange)' }}>
            <strong>Ven. 1er janv.</strong> Enjoy Life
          </li>
          <li className="hero-pill" style={{ '--c': 'var(--blue)' }}>
            <strong>Sam. 2 janv.</strong> Chill &amp; Fun
          </li>
        </ul>
        <Countdown />
        <a className="hero-cta" href="#jour-1">
          Voir le programme
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 3v13m0 0-5-5m5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  )
}
