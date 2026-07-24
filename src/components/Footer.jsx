import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'

export default function Footer() {
  const t = useContent()
  const f = t.footer
  const year = 2026

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="brand__mark footer__mark">{t.brand}</span>
          <p className="footer__tagline">{f.tagline}</p>
          <ul className="footer__badges">
            {f.badges.map((badge) => (
              <li key={badge}>{badge}</li>
            ))}
          </ul>
          <div className="footer__social">
            <a href={t.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={20} />
            </a>
            <a href={`https://wa.me/50622014820`} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
            </a>
            <a href="#sedes" aria-label={t.locations.directions}>
              <Icon name="map" size={20} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">{f.exploreTitle}</h3>
          <ul className="footer__links">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">{f.contactTitle}</h3>
          <ul className="footer__links">
            <li>
              <a href={`mailto:${t.email}`}>{t.email}</a>
            </li>
            {t.locations.items.map((loc) => (
              <li key={loc.name}>
                <a href={`tel:${loc.phone.replace(/\s/g, '')}`}>
                  {loc.name} · {loc.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">{f.hoursTitle}</h3>
          <ul className="footer__hours">
            {t.locations.items.map((loc) => (
              <li key={loc.name}>
                <span className="footer__hours-name">{loc.name}</span>
                {loc.hours.map((h) => (
                  <span key={h.days} className="footer__hours-row">
                    {h.days} · {h.time}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} {t.brandFull}. {f.rights}
        </p>
        <div className="footer__legal">
          {f.legal.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <span className="footer__made">{f.madeBy}</span>
        </div>
      </div>
    </footer>
  )
}
