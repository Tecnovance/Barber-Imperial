import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

// Carrusel genérico con scroll-snap. Controles prev/next y dots.
// Lo usan Gallery (lookbook) y Testimonials.
export default function Carousel({ items, renderItem, ariaLabel, controlsColor = 'dark' }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  const scrollToIndex = useCallback((index) => {
    const track = trackRef.current
    if (!track) return
    const children = track.children
    const clamped = Math.max(0, Math.min(index, children.length - 1))
    const target = children[clamped]
    if (target) {
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const children = Array.from(track.children)
        const center = track.scrollLeft + track.clientWidth / 2
        let closest = 0
        let min = Infinity
        children.forEach((child, i) => {
          const childCenter = child.offsetLeft - track.offsetLeft + child.clientWidth / 2
          const dist = Math.abs(childCenter - center)
          if (dist < min) {
            min = dist
            closest = i
          }
        })
        setActive(closest)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className={`carousel carousel--${controlsColor}`}>
      <div className="carousel-track" ref={trackRef} role="list" aria-label={ariaLabel}>
        {items.map((item, i) => (
          <div className="carousel-item" role="listitem" key={i}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-btn"
          onClick={() => scrollToIndex(active - 1)}
          disabled={active === 0}
          aria-label="Anterior"
        >
          <Icon name="arrowLeft" size={20} />
        </button>
        <div className="carousel-dots" role="tablist" aria-label={ariaLabel}>
          {items.map((_, i) => (
            <button
              type="button"
              key={i}
              className={`carousel-dot ${i === active ? 'is-active' : ''}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir al elemento ${i + 1}`}
              aria-selected={i === active}
              role="tab"
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn"
          onClick={() => scrollToIndex(active + 1)}
          disabled={active === items.length - 1}
          aria-label="Siguiente"
        >
          <Icon name="arrowRight" size={20} />
        </button>
      </div>
    </div>
  )
}
