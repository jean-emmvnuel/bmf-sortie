import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Spark } from './Shapes'

// Bandeau défilant : accélère avec la vitesse du scroll et change de sens avec lui
export default function Marquee({ items, className = '', reverse = false, speed = 28 }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const track = root.current.querySelector('.marquee-track')
      const loop = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: speed, ease: 'none', repeat: -1 },
      )
      // marge de temps pour pouvoir jouer la boucle à l'envers quand on remonte la page
      loop.totalTime(speed * 500)
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          const sign = v < 0 ? -1 : 1
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400)
          gsap.to(loop, { timeScale: boost * sign, duration: 0.2, overwrite: true })
          gsap.to(loop, { timeScale: sign, duration: 1.2, delay: 0.25, ease: 'power2.out' })
        },
      })
      return () => {
        st.kill()
        loop.kill()
      }
    },
    { scope: root },
  )

  const row = (copy) => (
    <span className="marquee-row" aria-hidden={copy ? 'true' : undefined}>
      {items.map((t, i) => (
        <span className="marquee-item" key={i}>
          {t}
          <Spark className="marquee-spark" />
        </span>
      ))}
    </span>
  )

  return (
    <div className={`marquee ${className}`} ref={root}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
