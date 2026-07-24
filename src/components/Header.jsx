import { useEffect, useState } from 'react'
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'

export default function Header() {
  const t = useContent()
  const { toggleLang } = useLanguage()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="header">
      <div className="header__inner">
        <a href="#top" className="brand" aria-label={`${t.brandFull} — inicio`}>
          <span className="brand__mark">{t.brand}</span>
          <span className="brand__sub">{t.brandTagline}</span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} className="header__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button type="button" className="lang-toggle" onClick={toggleLang} aria-label="Cambiar idioma">
            {t.nav.langLabel}
          </button>
          <a href="#reservar" className="btn btn--solid header__cta">
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="header__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`}>
        <nav aria-label="Navegación móvil" className="mobile-nav__links">
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#reservar" className="btn btn--solid mobile-nav__cta" onClick={() => setOpen(false)}>
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="lang-toggle lang-toggle--block"
            onClick={() => {
              toggleLang()
              setOpen(false)
            }}
          >
            {t.nav.langLabel}
          </button>
        </nav>
      </div>
    </header>
  )
}
