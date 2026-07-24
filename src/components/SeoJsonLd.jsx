import { useEffect } from 'react'
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx'
import { businessMeta } from '../data/content.js'

const SCRIPT_ID = 'imperial-jsonld'

// Inyecta un @graph de HairSalon (uno por sede) en <head>. Los nombres y áreas
// visibles se leen del contenido del idioma activo y el resto (dirección, geo,
// horario) de businessMeta, para que el marcado nunca se desvíe de lo que se ve
// en pantalla. Sin AggregateRating/Review: las reseñas de la demo son ficticias.
export default function SeoJsonLd() {
  const t = useContent()
  const { lang } = useLanguage()

  useEffect(() => {
    const { siteUrl, priceRange, currency, sameAs, locations } = businessMeta

    const nodes = locations.map((meta, i) => {
      const shown = t.locations.items[i]
      return {
        '@type': 'HairSalon',
        '@id': `${siteUrl}/#${meta.id}`,
        name: shown?.name || t.brandFull,
        description: shown?.area,
        url: siteUrl,
        image: `${siteUrl}${meta.image}`,
        telephone: meta.phone,
        email: t.email,
        priceRange,
        currenciesAccepted: currency,
        address: {
          '@type': 'PostalAddress',
          streetAddress: meta.streetAddress,
          addressLocality: meta.locality,
          addressRegion: meta.region,
          postalCode: meta.postalCode,
          addressCountry: meta.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: meta.geo.lat,
          longitude: meta.geo.lng,
        },
        openingHoursSpecification: meta.schedule.map((slot) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: slot.days,
          opens: slot.opens,
          closes: slot.closes,
        })),
        sameAs,
        makesOffer: t.services.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item.name, description: item.desc },
        })),
      }
    })

    const payload = {
      '@context': 'https://schema.org',
      '@graph': nodes,
    }

    let script = document.getElementById(SCRIPT_ID)
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(payload)
  }, [t, lang])

  return null
}
