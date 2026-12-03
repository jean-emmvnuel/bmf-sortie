import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Mark from './Mark'

// Ouverture : le logo apparaît, puis trois rideaux de couleur se lèvent sur le site
export default function Intro({ onDone }) {
  const root = useRef(null)
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        setGone(true)
        onDone?.()
        return
      }
      document.documentElement.classList.add('is-intro')
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove('is-intro')
          setGone(true)
        },
      })
      tl.from('.intro-mark path', { yPercent: 80, autoAlpha: 0, duration: 0.7, stagger: 0.04, ease: 'expo.out' })
        .from('.intro-mark rect', { scaleX: 0, transformOrigin: 'center', duration: 0.6, ease: 'expo.out' }, 0.1)
        .to('.intro-mark', { scale: 0.86, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 0.95)
        .to('.intro-curtain', { yPercent: -100, duration: 0.9, ease: 'expo.inOut', stagger: 0.09 }, 1.15)
        .add(() => onDone?.(), 1.45)
    },
    { scope: root },
  )

  if (gone) return null
  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro-curtain" style={{ '--c': 'var(--lime)' }} />
      <div className="intro-curtain" style={{ '--c': 'var(--blue)' }} />
      <div className="intro-curtain" style={{ '--c': 'var(--pink)' }} />
      <div className="intro-curtain intro-curtain--top" style={{ '--c': 'var(--orange)' }}>
        <Mark className="intro-mark" label="" />
      </div>
    </div>
  )
}
