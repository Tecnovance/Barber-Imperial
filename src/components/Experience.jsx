import { useContent } from '../i18n/LanguageContext.jsx'
import { images } from '../data/images.js'
import ImageSlot from './ImageSlot.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  const t = useContent()
  const e = t.experience
  return (
    <section className="experience" id="estudio">
      <div className="experience__inner">
        <Reveal className="experience__media">
          <ImageSlot src={images.experience} alt={t.alt.experience} icon="chair" ratio="4 / 5" />
          <span className="experience__badge">Est. {t.established}</span>
        </Reveal>

        <div className="experience__body">
          <Reveal as="p" className="eyebrow eyebrow--gold">
            {e.eyebrow}
          </Reveal>
          <Reveal as="h2" className="section-title" delay={60}>
            {e.title}
          </Reveal>
          <Reveal as="p" className="experience__lead" delay={120}>
            {e.lead}
          </Reveal>

          <ul className="feature-grid">
            {e.features.map((feature, i) => (
              <Reveal as="li" key={feature.title} className="feature" delay={160 + i * 80}>
                <span className="feature__icon">
                  <Icon name={feature.icon} size={22} />
                </span>
                <div>
                  <h3 className="feature__title">{feature.title}</h3>
                  <p className="feature__text">{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
