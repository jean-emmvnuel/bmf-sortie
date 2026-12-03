const PATHS = {
  heart:
    'M50 90C22 68 4 50 4 31 4 16 15 6 28.5 6 38 6 45.5 11.5 50 20 54.5 11.5 62 6 71.5 6 85 6 96 16 96 31 96 50 78 68 50 90Z',
  diamond: 'M50 3Q66 28 87 50 66 72 50 97 34 72 13 50 34 28 50 3Z',
  spade:
    'M50 5C79 30 96 45 96 62 96 75 86 84 74 84 64 84 57 79 53.5 72 54.5 82 58.5 90 67 95H33C41.5 90 45.5 82 46.5 72 43 79 36 84 26 84 14 84 4 75 4 62 4 45 21 30 50 5Z',
  club:
    'M50 6A20 20 0 0 1 66.4 37.4 20 20 0 1 1 54.5 71.8C55.5 82 59 89.5 67 95H33C41 89.5 44.5 82 45.5 71.8A20 20 0 1 1 33.6 37.4 20 20 0 0 1 50 6Z',
}

export const isRed = (suit) => suit === 'heart' || suit === 'diamond'

export default function Suit({ suit, className = '', title }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <path d={PATHS[suit]} fill="currentColor" />
    </svg>
  )
}
