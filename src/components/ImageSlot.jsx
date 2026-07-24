import { useState } from 'react'
import Icon from './Icon.jsx'

// Envuelve toda imagen. Si `src` falta o falla al cargar, muestra un marcador
// con textura de barbería (líneas + ícono) en vez de un roto — así la demo se
// ve intencional aunque todavía no haya fotos en /public/images.
export default function ImageSlot({ src, alt = '', icon = 'scissors', className = '', ratio, eager = false }) {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed
  const style = ratio ? { aspectRatio: ratio } : undefined

  return (
    <div className={`image-slot ${showImage ? '' : 'is-empty'} ${className}`.trim()} style={style}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="image-slot__placeholder" role="img" aria-label={alt || undefined}>
          <span className="image-slot__pole" aria-hidden="true" />
          <Icon name={icon} size={40} className="image-slot__icon" />
        </div>
      )}
    </div>
  )
}
