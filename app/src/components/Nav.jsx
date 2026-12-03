import Mark from './Mark'

const links = [
  { href: '#jour-1', long: 'Jour 1', short: 'J1' },
  { href: '#jour-2', long: 'Jour 2', short: 'J2' },
  { href: '#dress-code', long: 'Dress code', short: 'Tenue' },
  { href: '#a-prevoir', long: 'À prévoir', short: 'Sac' },
]

export default function Nav() {
  return (
    <nav className="nav" aria-label="Programme">
      <a className="nav-home" href="#top" aria-label="Haut de page">
        <Mark label="" />
      </a>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} aria-label={l.long}>
              <span className="nav-long">{l.long}</span>
              <span className="nav-short" aria-hidden="true">
                {l.short}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <span className="nav-progress" aria-hidden="true" />
    </nav>
  )
}
