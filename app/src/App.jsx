import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import DaySection from './components/DaySection'
import DressCode from './components/DressCode'
import Checklist from './components/Checklist'
import Footer from './components/Footer'
import { days } from './data/programme'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export default function App() {
  useGSAP(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    // Barre de progression de lecture sous la navigation
    gsap.to('.nav-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
  })

  return (
    <>
      <a className="skip" href="#jour-1">
        Aller au programme
      </a>
      <Nav />
      <Hero />
      <Marquee className="marquee--hot" items={['Enjoy Life', '1er janvier 2027', 'Chill & Fun', '2 janvier 2027']} />
      <main>
        <DaySection day={days[0]} />
        <Marquee className="marquee--night" items={['La nuit porte conseil', 'On recharge', 'Et on remet ça']} reverse speed={34} />
        <DaySection day={days[1]} />
        <DressCode />
        <Checklist />
      </main>
      <Footer />
    </>
  )
}
