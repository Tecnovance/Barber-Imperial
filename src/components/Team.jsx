import { useContent } from '../i18n/LanguageContext.jsx'
import { img } from '../data/images.js'
import ImageSlot from './ImageSlot.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function Team() {
  const t = useContent()
  const team = t.team
  return (
    <section className="team section" id="barberos">
      <div className="section__head">
        <Reveal as="p" className="eyebrow eyebrow--gold">
          {team.eyebrow}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={60}>
          {team.title}
        </Reveal>
        <Reveal as="p" className="section-lead" delay={120}>
          {team.lead}
        </Reveal>
      </div>

      <div className="team__grid">
        {team.members.map((member, i) => (
          <Reveal as="article" className="barber-card" key={member.name} delay={(i % 4) * 70}>
            <div className="barber-card__media">
              <ImageSlot src={img(member.imageKey)} alt={`${member.name} — ${member.role}`} icon="razor" ratio="3 / 4" />
            </div>
            <div className="barber-card__body">
              <h3 className="barber-card__name">{member.name}</h3>
              <p className="barber-card__role">{member.role}</p>
              <a href="#reservar" className="barber-card__book">
                {team.bookLabel}
                <Icon name="arrowRight" size={15} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
