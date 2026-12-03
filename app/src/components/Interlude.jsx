import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Chip from './Chip'

export default function Interlude() {
  const root = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
        gsap.fromTo('.interlude-chip', { rotation: -120, xPercent: -30 }, { rotation: 300, xPercent: 30, ease: 'none', scrollTrigger: st })
        gsap.from('.interlude-line > span', {
          yPercent: 110,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 65%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="interlude" ref={root} data-felt="#4b1d86" aria-label="Changement de table">
      <Chip color="green" suit="diamond" className="interlude-chip" />
      <p className="interlude-text">
        <span className="interlude-line">
          <span>La nuit porte conseil.</span>
        </span>
        <span className="interlude-line">
          <span>
            On <em>redistribue.</em>
          </span>
        </span>
      </p>
    </section>
  )
}
