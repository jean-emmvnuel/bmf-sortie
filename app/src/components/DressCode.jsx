import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Chip from './Chip'
import { dressCode } from '../data/programme'

export default function DressCode() {
  const root = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.dress-item').forEach((item, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 80%' } })
          tl.from(item.querySelector('.dress-chip'), {
            x: i % 2 ? 160 : -160,
            rotation: i % 2 ? 540 : -540,
            duration: 1.2,
            ease: 'expo.out',
          }).from(item.querySelectorAll('.dress-copy > *'), { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' }, 0.25)
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="dress" id="dress-code" ref={root} data-felt="#a4141e" aria-labelledby="dress-title">
      <h2 className="section-title" id="dress-title">
        Dress code
      </h2>
      <ul className="dress-list">
        {dressCode.map((d) => (
          <li className="dress-item" key={d.title}>
            <Chip color={d.chip} suit={d.chip === 'red' ? 'heart' : 'club'} className="dress-chip" />
            <div className="dress-copy">
              <p className="dress-day">{d.day}</p>
              <h3 className="dress-name">{d.title}</h3>
              <p className="dress-text">{d.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
