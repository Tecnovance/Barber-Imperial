import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

// Embed decorativo de Google Maps sobre Barrio Escalante (dirección ficticia).
// No requiere API key.
const MAP_SRC =
  'https://www.google.com/maps?q=Barrio%20Escalante%2C%20San%20Jos%C3%A9%2C%20Costa%20Rica&output=embed'

export default function Locations() {
  const t = useContent()
  const l = t.locations
  return (
    <section className="locations section" id="sedes">
      <div className="section__head">
        <Reveal as="p" className="eyebrow eyebrow--gold">
          {l.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {l.title}
        </Reveal>
        <Reveal as="p" className="section-lead" delay={120}>
          {l.lead}
        </Reveal>
      </div>

      <div className="locations__grid">
        <div className="locations__cards">
          {l.items.map((loc, i) => (
            <Reveal as="article" className="location-card" key={loc.name} delay={i * 100}>
              <h3 className="location-card__name">{loc.name}</h3>
              <p className="location-card__area">{loc.area}</p>
              <p className="location-card__row">
                <Icon name="pin" size={17} />
                {loc.address}
              </p>
              <p className="location-card__row">
                <Icon name="phone" size={15} />
                <a href={`tel:${loc.phone.replace(/\s/g, '')}`}>{loc.phone}</a>
              </p>
              <ul className="location-card__hours">
                {loc.hours.map((h) => (
                  <li key={h.days}>
                    <Icon name="clock" size={15} />
                    <span className="location-card__days">{h.days}</span>
                    <span className="location-card__time">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="locations__map" delay={80}>
          <iframe
            title={l.mapLabel}
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  )
}
