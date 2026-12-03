import Suit from './Suit'

// Jeton de casino en SVG. color: red | blue | yellow | purple | green | ivory
export default function Chip({ color = 'red', suit = 'spade', className = '', style }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`chip chip--${color} ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="50" cy="50" r="48" className="chip-base" />
      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        className="chip-dash"
        strokeWidth="11"
        strokeDasharray="13 19.2"
        transform="rotate(-8 50 50)"
      />
      <circle cx="50" cy="50" r="30" className="chip-base" />
      <circle cx="50" cy="50" r="27" fill="none" className="chip-ring" strokeWidth="1.5" strokeDasharray="3 3.2" />
      <g transform="translate(35 35) scale(0.3)" className="chip-suit">
        <Suit suit={suit} />
      </g>
    </svg>
  )
}
