import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Pricing() {
  const t = useContent()
  const p = t.pricing
  return (
    <section className="pricing section" id="precios">
      <div className="section__head">
        <Reveal as="p" className="eyebrow eyebrow--gold">
          {p.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {p.title}
        </Reveal>
        <Reveal as="p" className="section-lead" delay={120}>
          {p.note}
        </Reveal>
      </div>

      <div className="pricing__grid">
        {p.columns.map((col, ci) => (
          <Reveal as="div" className="price-card" key={col.title} delay={ci * 100}>
            <h3 className="price-card__title">{col.title}</h3>
            <ul className="price-list">
              {col.rows.map((row) => (
                <li className="price-row" key={row.name}>
                  <span className="price-row__name">{row.name}</span>
                  <span className="price-row__leader" aria-hidden="true" />
                  <span className="price-row__price">{row.price}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="pricing__included" delay={120}>
        <h4 className="pricing__included-title">{p.includedTitle}</h4>
        <ul className="pricing__included-list">
          {p.included.map((item) => (
            <li key={item}>
              <Icon name="check" size={16} />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
