import { useContent } from '../i18n/LanguageContext.jsx'
import { images } from '../data/images.js'
import ImageSlot from './ImageSlot.jsx'
import Icon from './Icon.jsx'

export default function Hero() {
  const t = useContent()
  const h = t.hero
  return (
    <section className="hero" id="top">
      <div className="hero__media">
        <ImageSlot src={images.hero} alt={t.alt.hero} icon="chair" eager />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-line" aria-hidden="true" />
          {h.eyebrow}
        </p>
        <h1 className="hero__title">
          <span>{h.titleTop}</span>
          <span className="hero__title-accent">{h.titleBottom}</span>
        </h1>
        <p className="hero__lead">{h.lead}</p>
        <div className="hero__actions">
          <a href="#reservar" className="btn btn--gold">
            {h.ctaPrimary}
          </a>
          <a href="#servicios" className="btn btn--ghost">
            {h.ctaSecondary}
          </a>
        </div>
        <a className="hero__phone" href={`tel:${t.phonePrimary.replace(/\s/g, '')}`}>
          <Icon name="phone" size={16} />
          <span>
            <span className="hero__phone-label">{h.phoneLabel}</span>
            {t.phonePrimary}
          </span>
        </a>
      </div>

      <span className="hero__since">{h.since}</span>
    </section>
  )
}
