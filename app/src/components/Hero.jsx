import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Mark from './Mark'
import Chip from './Chip'
import { CardBack } from './PlayingCard'
import Countdown from './Countdown'

// Décor posé sur le tapis : position (%), rotation, profondeur de parallaxe
const props = [
  { kind: 'chip', color: 'red', suit: 'heart', x: 8, y: 18, s: 9, r: -12, depth: 1.4 },
  { kind: 'chip', color: 'yellow', suit: 'diamond', x: 15, y: 70, s: 7, r: 20, depth: 0.8 },
  { kind: 'chip', color: 'blue', suit: 'club', x: 84, y: 22, s: 8, r: 8, depth: 1.1 },
  { kind: 'chip', color: 'purple', suit: 'spade', x: 90, y: 66, s: 10, r: -25, depth: 1.6 },
  { kind: 'chip', color: 'ivory', suit: 'heart', x: 74, y: 84, s: 5.5, r: 40, depth: 0.6 },
  { kind: 'card', x: 3, y: 44, s: 10, r: -18, depth: 0.9 },
  { kind: 'card', x: 80, y: 42, s: 9, r: 14, depth: 1.25 },
]

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
        ({ conditions }) => {
          if (conditions.reduce) {
            gsap.from('.hero-copy > *', { autoAlpha: 0, duration: 0.6, stagger: 0.08 })
            return
          }
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
          tl.from('.hero .mark path', { yPercent: 60, autoAlpha: 0, duration: 1.2, stagger: 0.05 })
            .from('.hero .mark rect', { scaleX: 0, transformOrigin: 'left center', duration: 1.1 }, 0.1)
            .from('.hero-title .line > span', { yPercent: 110, duration: 1.1, stagger: 0.09 }, 0.25)
            .from('.hero-sub, .countdown, .cd-status, .hero-cta', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.55)
            .from(
              '.hero-prop',
              {
                y: () => -window.innerHeight * 0.9,
                rotation: () => gsap.utils.random(-200, 200),
                autoAlpha: 0,
                duration: 1.3,
                ease: 'bounce.out',
                stagger: { each: 0.07, from: 'random' },
              },
              0.2,
            )

          // Parallaxe : chaque objet glisse à sa propre vitesse quand on quitte la table
          gsap.utils.toArray('.hero-prop').forEach((el) => {
            const depth = Number(el.dataset.depth)
            gsap.to(el, {
              y: () => -window.innerHeight * 0.5 * depth,
              rotation: `+=${depth * 40}`,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
            })
          })
          gsap.to('.hero-copy', {
            y: () => window.innerHeight * 0.18,
            autoAlpha: 0.2,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
          })
        },
      )
    },
    { scope: root },
  )

  return (
    <header className="hero" ref={root} data-felt="#0b5d3b" id="top">
      <div className="hero-props" aria-hidden="true">
        {props.map((p, i) =>
          p.kind === 'chip' ? (
            <div
              key={i}
              className="hero-prop"
              data-depth={p.depth}
              style={{ left: `${p.x}%`, top: `${p.y}%`, '--s': p.s, rotate: `${p.r}deg` }}
            >
              <Chip color={p.color} suit={p.suit} />
            </div>
          ) : (
            <div
              key={i}
              className="hero-prop hero-prop--card"
              data-depth={p.depth}
              style={{ left: `${p.x}%`, top: `${p.y}%`, '--s': p.s, rotate: `${p.r}deg` }}
            >
              <CardBack />
            </div>
          ),
        )}
      </div>

      <div className="hero-copy">
        <Mark className="hero-mark" label="BMF — Black Mafia Family" />
        <h1 className="hero-title">
          <span className="line">
            <span>Deux jours,</span>
          </span>
          <span className="line">
            <span>
              une seule <em>table.</em>
            </span>
          </span>
        </h1>
        <p className="hero-sub">
          <span>1er &amp; 2 janvier 2027</span>
          <span className="dot" aria-hidden="true" />
          <span>Enjoy Life</span>
          <span className="dot" aria-hidden="true" />
          <span>Chill &amp; Fun</span>
        </p>
        <Countdown />
        <a className="hero-cta" href="#jour-1">
          Voir le programme
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 3v13m0 0-5-5m5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  )
}
