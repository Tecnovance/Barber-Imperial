// Mapa de claves de imagen a rutas en /public/images.
// Los componentes referencian por clave (nunca rutas sueltas), así una foto
// reutilizada se cambia en un solo lugar. Si el archivo no existe, ImageSlot
// muestra un marcador elegante en su lugar (la demo funciona sin fotos).

const base = '/images'

// Las extensiones varían a propósito (jpg/webp/avif): se conserva el formato
// original de cada archivo en vez de re-comprimir. Los componentes referencian
// por clave, así que el formato es un detalle de este mapa.
export const images = {
  // Hero y ambiente
  hero: `${base}/hero-barbershop.jpg`,
  experience: `${base}/experience-interior.webp`,

  // Servicios
  serviceFade: `${base}/service-fade.jpg`,
  serviceHaircut: `${base}/service-haircut.jpg`,
  serviceShave: `${base}/service-shave.jpg`,
  serviceBeard: `${base}/service-beard.jpg`,
  serviceMask: `${base}/service-mask.jpg`,
  serviceKids: `${base}/service-kids.jpg`,

  // Lookbook / galería
  galleryOne: `${base}/gallery-1.jpg`,
  galleryTwo: `${base}/gallery-2.jpg`,
  galleryThree: `${base}/gallery-3.jpg`,
  galleryFour: `${base}/gallery-4.jpg`,
  galleryFive: `${base}/gallery-5.avif`,
  gallerySix: `${base}/gallery-6.avif`,

  // Barberos
  barberOne: `${base}/barber-1.jpg`,
  barberTwo: `${base}/barber-2.webp`,
  barberThree: `${base}/barber-3.jpg`,
  barberFour: `${base}/barber-4.webp`,
}

// Orden del lookbook (reutiliza imágenes de servicio cuando aplica).
export const galleryImageKeys = [
  'galleryOne',
  'galleryTwo',
  'galleryThree',
  'galleryFour',
  'galleryFive',
  'gallerySix',
]

export function img(key) {
  return images[key] || ''
}
