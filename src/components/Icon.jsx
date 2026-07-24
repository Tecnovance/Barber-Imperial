// Set de íconos SVG inline. Regla del proyecto: nada de emojis, solo SVG.
// Uso: <Icon name="scissors" /> — hereda color vía currentColor.

const paths = {
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </>
  ),
  razor: (
    <>
      <path d="M14 4l6 6-9 9-4-1-1-4 8-8z" />
      <line x1="4" y1="20" x2="8" y2="16" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 2h4v3l1.5 2A3 3 0 0 1 16 8.9V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8.9a3 3 0 0 1 .5-1.9L10 5V2z" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </>
  ),
  chair: (
    <>
      <path d="M6 4v7h12V4" />
      <path d="M4 11h16" />
      <path d="M7 11l-1 9" />
      <path d="M17 11l1 9" />
      <path d="M6 16h12" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  arrowRight: (
    <>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </>
  ),
  arrowLeft: (
    <>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </>
  ),
  star: (
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  ),
  quote: (
    <path d="M7 7h4v4c0 2.5-1.5 4.2-4 5v-2c1.2-.5 2-1.4 2-3H7V7zm7 0h4v4c0 2.5-1.5 4.2-4 5v-2c1.2-.5 2-1.4 2-3h-2V7z" />
  ),
  pin: (
    <>
      <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 14" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </>
  ),
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm4.5 12.3c-.2.6-1.1 1.1-1.6 1.1-.4 0-.9.1-2.7-.7-2.3-1-3.7-3.3-3.8-3.5-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .4 0 .6.5l.7 1.7c0 .2.1.3 0 .5l-.3.5-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.4.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.6-.1l1.6.8c.3.1.4.2.5.3.1.2.1.7-.1 1.3z" />
  ),
  map: (
    <>
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </>
  ),
  check: <polyline points="20 6 9 17 4 12" />,
  menu: (
    <>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </>
  ),
  close: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  play: <polygon points="6 4 20 12 6 20 6 4" />,
}

export default function Icon({ name, size = 24, className, strokeWidth = 1.6, ...rest }) {
  const glyph = paths[name]
  if (!glyph) return null
  const filled = name === 'star' || name === 'quote' || name === 'play' || name === 'phone' || name === 'whatsapp'
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  )
}
