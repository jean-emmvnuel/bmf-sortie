import Mark from './Mark'

export default function Footer() {
  return (
    <footer className="footer" data-felt="#0d0d10">
      <p className="footer-line">Les jeux sont faits.</p>
      <Mark className="footer-mark" label="BMF — Black Mafia Family" />
      <p className="footer-small">Black Mafia Family · Weekend du 1er &amp; 2 janvier 2027</p>
      <a className="footer-top" href="#top">
        Retour en haut
      </a>
    </footer>
  )
}
