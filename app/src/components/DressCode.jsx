import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { dressCode } from '../data/programme'
import { Star, Flower } from './Shapes'

export default function DressCode() {
  const root = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.dress-panel').forEach((panel, i) => {
          gsap.from(panel, {
            y: 120,
            rotate: i % 2 ? 6 : -6,
            scale: 0.9,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 88%' },
          })
          gsap.from(panel.querySelectorAll('.dress-copy > *'), {
            y: 30,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 75%' },
          })
          gsap.to(panel.querySelector('.dress-shape'), {
            rotate: i % 2 ? -180 : 180,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="dress" id="dress-code" ref={root} aria-labelledby="dress-title">
      <h2 className="section-title" id="dress-title">
        Dress <em>code</em>
      </h2>
      <ul className="dress-list">
        {dressCode.map((d, i) => (
          <li className="dress-panel" key={d.title} style={{ '--c': d.color }}>
            <div className="dress-shape" aria-hidden="true">
              {i % 2 ? <Star /> : <Flower />}
            </div>
            <div className="dress-copy">
              <p className="dress-day">{d.day}</p>
              <h3 className="dress-name">{d.title}</h3>
              {d.text && <p className="dress-text">{d.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
