import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'
import Carousel from './Carousel.jsx'
import Reveal from './Reveal.jsx'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Testimonials() {
  const t = useContent()
  const data = t.testimonials
  return (
    <section className="testimonials section" id="testimonios">
      <div className="section__head">
        <Reveal as="p" className="eyebrow">
          {data.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {data.title}
        </Reveal>
      </div>

      <Reveal className="testimonials__carousel" delay={120}>
        <Carousel
          items={data.items}
          ariaLabel={data.title}
          controlsColor="light"
          renderItem={(item) => (
            <blockquote className="testimonial-card">
              <div className="testimonial-card__stars" aria-label="5 de 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon name="star" size={16} key={i} />
                ))}
              </div>
              <Icon name="quote" size={30} className="testimonial-card__quote" />
              <p className="testimonial-card__text">{item.quote}</p>
              <footer className="testimonial-card__author">
                <span className="testimonial-card__avatar" aria-hidden="true">
                  {initials(item.name)}
                </span>
                <span>
                  <span className="testimonial-card__name">{item.name}</span>
                  <span className="testimonial-card__role">{item.role}</span>
                </span>
              </footer>
            </blockquote>
          )}
        />
      </Reveal>
    </section>
  )
}
