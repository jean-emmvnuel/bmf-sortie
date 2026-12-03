import Mark from './Mark'
import Marquee from './Marquee'

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee className="marquee--footer" items={['À très vite la famille', 'BMF 2027', 'Enjoy Life', 'Chill & Fun']} speed={22} />
      <div className="footer-inner">
        <Mark className="footer-mark" label="BMF — Black Mafia Family" />
        <p className="footer-small">Black Mafia Family · Weekend du 1er &amp; 2 janvier 2027</p>
        <a className="footer-top" href="#top">
          Retour en haut
        </a>
      </div>
    </footer>
  )
}
