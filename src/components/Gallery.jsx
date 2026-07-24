import { useContent } from '../i18n/LanguageContext.jsx'
import { galleryImageKeys, img } from '../data/images.js'
import ImageSlot from './ImageSlot.jsx'
import Carousel from './Carousel.jsx'
import Reveal from './Reveal.jsx'

export default function Gallery() {
  const t = useContent()
  const g = t.gallery
  return (
    <section className="gallery section" id="galeria">
      <div className="section__head">
        <Reveal as="p" className="eyebrow">
          {g.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {g.title}
        </Reveal>
        <Reveal as="p" className="section-lead" delay={120}>
          {g.lead}
        </Reveal>
      </div>

      <Reveal className="gallery__carousel" delay={120}>
        <Carousel
          items={galleryImageKeys}
          ariaLabel={g.title}
          renderItem={(key, i) => (
            <figure className="gallery-item">
              <ImageSlot src={img(key)} alt={t.alt.gallery[i] || g.title} icon="scissors" ratio="3 / 4" />
            </figure>
          )}
        />
      </Reveal>
    </section>
  )
}
