import { useContent } from '../i18n/LanguageContext.jsx'
import { img } from '../data/images.js'
import ImageSlot from './ImageSlot.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Services() {
  const t = useContent()
  const s = t.services
  return (
    <section className="services section" id="servicios">
      <div className="section__head">
        <Reveal as="p" className="eyebrow">
          {s.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {s.title}
        </Reveal>
        <Reveal as="p" className="section-lead" delay={120}>
          {s.lead}
        </Reveal>
      </div>

      <div className="services__grid">
        {s.items.map((item, i) => (
          <Reveal as="article" className="service-card" key={item.key} delay={(i % 3) * 80}>
            <div className="service-card__media">
              <ImageSlot src={img(item.imageKey)} alt={t.alt.services[item.key]} icon="scissors" ratio="4 / 3" />
            </div>
            <div className="service-card__body">
              <h3 className="service-card__title">{item.name}</h3>
              <p className="service-card__desc">{item.desc}</p>
              <a href="#reservar" className="service-card__link">
                {s.cta}
                <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
