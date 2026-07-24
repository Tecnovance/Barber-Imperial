import { useState } from 'react'
import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

const EMPTY = { name: '', phone: '', location: '', service: '' }

export default function Booking() {
  const t = useContent()
  const b = t.booking
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)

  // Demo: no envía nada, solo confirma en pantalla con los datos elegidos.
  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const confirmation = b.success.text
    .replace('{name}', form.name)
    .replace('{phone}', form.phone)
    .replace('{service}', form.service)
    .replace('{location}', form.location)

  return (
    <section className="booking" id="reservar">
      <div className="booking__inner">
        <Reveal className="booking__body">
          <p className="eyebrow eyebrow--gold">{b.eyebrow}</p>
          <h2 className="booking__title">{b.title}</h2>
          <p className="booking__text">{b.text}</p>
          <a className="booking__phone" href={`tel:${t.phonePrimary.replace(/\s/g, '')}`}>
            <Icon name="phone" size={16} />
            {t.phonePrimary}
          </a>
        </Reveal>

        <Reveal className="booking__form-wrap" delay={100}>
          {sent ? (
            <div className="booking__success" role="status">
              <span className="booking__success-icon">
                <Icon name="check" size={24} />
              </span>
              <h3 className="booking__success-title">{b.success.title}</h3>
              <p className="booking__success-text">{confirmation}</p>
              <button
                type="button"
                className="btn btn--ghost booking__again"
                onClick={() => {
                  setForm(EMPTY)
                  setSent(false)
                }}
              >
                {b.success.again}
              </button>
            </div>
          ) : (
            <form className="booking__form" onSubmit={handleSubmit}>
              <div className="booking__field">
                <label htmlFor="booking-name">{b.fields.name}</label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={b.fields.namePlaceholder}
                  value={form.name}
                  onChange={update('name')}
                />
              </div>

              <div className="booking__field">
                <label htmlFor="booking-phone">{b.fields.phone}</label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder={b.fields.phonePlaceholder}
                  value={form.phone}
                  onChange={update('phone')}
                />
              </div>

              <div className="booking__field">
                <label htmlFor="booking-location">{b.fields.location}</label>
                <select id="booking-location" required value={form.location} onChange={update('location')}>
                  <option value="" disabled>
                    {b.fields.locationPlaceholder}
                  </option>
                  {t.locations.items.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking__field">
                <label htmlFor="booking-service">{b.fields.service}</label>
                <select id="booking-service" required value={form.service} onChange={update('service')}>
                  <option value="" disabled>
                    {b.fields.servicePlaceholder}
                  </option>
                  {t.services.items.map((item) => (
                    <option key={item.key} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn--gold booking__submit">
                {b.cta}
              </button>
            </form>
          )}
          <p className="booking__disclaimer">{b.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  )
}
