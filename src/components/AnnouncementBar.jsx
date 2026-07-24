import { useContent } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'

export default function AnnouncementBar() {
  const t = useContent()
  const a = t.announcement
  return (
    <div className="announcement">
      <div className="announcement__inner">
        <p className="announcement__text">
          {a.text} <span className="announcement__code">{a.code}</span>
        </p>
        <a className="announcement__phone" href={`tel:${t.phonePrimary.replace(/\s/g, '')}`}>
          <Icon name="phone" size={14} />
          <span>{a.phoneLabel} {t.phonePrimary}</span>
        </a>
      </div>
    </div>
  )
}
