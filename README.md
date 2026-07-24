# Barbería Imperial

Landing page de una sola página para una barbería premium ficticia, construida
como pieza de portafolio de diseño y frontend.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-plano-1572B6?logo=css3&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-ES%20%2F%20EN-C8A24C)

![Vista del hero de Barbería Imperial: header claro con el logotipo y el CTA de reserva, sobre una fotografía a sangre del salón con el titular "Experiencia de barbería"](docs/preview.jpg)

---

## Sobre el proyecto

**Barbería Imperial** es una barbería de lujo ficticia (fundada, en la historia
de marca, en 1948) con dos sedes en San José, Costa Rica. El sitio es una
**demo**: no tiene backend, base de datos ni usuarios reales. El objetivo es
mostrar acabado visual y calidad de frontend a clientes potenciales —barberías,
salones y negocios locales—, con una estructura que un negocio real podría
adoptar sustituyendo únicamente sus datos.

La composición está inspirada en la estructura de landings de barberías de
gama alta: barra de anuncio, hero a sangre, bandas oscuras alternadas con
secciones claras, carta de precios, sedes con mapa y captación por formulario.
La marca, los textos, los barberos y las direcciones son originales y ficticios.

### Secciones

Scroll único, sin navegación entre páginas:

`barra de anuncio` → `header` → `hero` → `experiencia` → `servicios` →
`precios` → `galería` → `barberos` → `testimonios` → `sedes` → `reserva` →
`footer`

Anclas reales: `#top`, `#estudio`, `#servicios`, `#precios`, `#galeria`,
`#barberos`, `#testimonios`, `#sedes`, `#reservar`.

---

## Características

- **Bilingüe ES/EN** mediante React Context, con persistencia en `localStorage`
  y sincronización del atributo `lang` del documento.
- **Contenido separado del markup.** Todos los textos viven en
  `src/data/content.js`; los componentes no contienen strings hardcodeados.
- **Formulario de reserva rápida** (nombre, teléfono, sede, servicio) que
  confirma en pantalla. Los `select` se generan desde el data layer, así que
  agregar un servicio o una sede los propaga automáticamente.
- **SEO local aplicado:** metadatos, Open Graph, Twitter Card, `robots.txt`,
  `sitemap.xml` y datos estructurados JSON-LD con un nodo `HairSalon` por sede.
- **Responsive** en tres anchos de referencia: 1440px, 1100px y 700px, con menú
  móvil funcional.
- **Accesibilidad:** HTML semántico, un solo `<h1>`, foco visible, `aria-label`
  en botones de solo icono, `alt` descriptivos y soporte de
  `prefers-reduced-motion`.
- **Sin dependencias de UI.** Solo `react` y `react-dom` en runtime: nada de
  Tailwind, librerías de componentes ni de animación.

---

## Stack

| Capa | Tecnología |
|---|---|
| Librería UI | React 18 (componentes funcionales + hooks) |
| Build / dev server | Vite 6 |
| Estilos | CSS plano con custom properties |
| Tipografía | Bebas Neue (display) + Jost (cuerpo/UI) — Google Fonts |
| Iconografía | SVG inline, centralizado en `Icon.jsx` |
| Internacionalización | React Context + `localStorage` |

---

## Arranque

Requiere Node.js 18 o superior.

```bash
git clone <url-del-repositorio>
cd Barber-B
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:5173`.

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción a `dist/` |
| `npm run preview` | Sirve localmente el build ya generado |

---

## Estructura

```
src/
├── App.jsx                  Composición de secciones dentro de LanguageProvider
├── main.jsx                 Entry point
├── index.css                Tokens de diseño + estilos de todas las secciones
├── i18n/
│   └── LanguageContext.jsx  Contexto de idioma (ES/EN) + localStorage
├── data/
│   ├── content.js           Textos bilingües + businessMeta para el JSON-LD
│   └── images.js            Mapa de claves de imagen + helper img()
└── components/
    ├── SeoJsonLd.jsx        Inyecta el JSON-LD en <head> (no renderiza UI)
    ├── AnnouncementBar.jsx  Barra de promoción
    ├── Header.jsx           Logo, navegación, selector de idioma, menú móvil
    ├── Hero.jsx             Imagen a sangre con titular y CTAs
    ├── Experience.jsx       Banda oscura con 4 diferenciadores
    ├── Services.jsx         Grilla de 6 servicios
    ├── Pricing.jsx          Dos listas de precios
    ├── Gallery.jsx          Carrusel lookbook
    ├── Team.jsx             Grilla de barberos
    ├── Testimonials.jsx     Carrusel de reseñas
    ├── Locations.jsx        Sedes con horarios y mapa
    ├── Booking.jsx          Formulario de reserva rápida
    ├── Footer.jsx           Contacto, horarios y redes
    ├── Carousel.jsx         Carrusel scroll-snap reutilizable
    ├── Reveal.jsx           Entrada por scroll (IntersectionObserver)
    ├── ImageSlot.jsx        Imagen con marcador de respaldo
    └── Icon.jsx             Set de iconos SVG

public/
├── images/                  Fotografía + ATTRIBUTION.md
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

---

## Sistema de diseño

Los tokens se definen como custom properties en `:root` (`src/index.css`) y son
la única fuente de color, radio y sombra del proyecto.

### Paleta

| Token | Valor | Uso |
|---|---|---|
| `--cream` | `#FAF7F2` | Fondo general y header |
| `--cream-2` | `#F3ECE1` | Secciones alternas |
| `--paper` | `#FFFFFF` | Tarjetas |
| `--ink` | `#14110F` | Bandas oscuras, titulares, texto principal |
| `--charcoal` | `#1C1917` | Banda del formulario de reserva |
| `--body-text` | `#4A423C` | Párrafos |
| `--gold` | `#C8A24C` | Acento principal y CTAs |
| `--gold-deep` | `#A9843A` | Hover de dorado y precios |
| `--gold-soft` | `#E7D3A6` | Acentos sobre fondo oscuro |

El contraste lo aportan las **bandas oscuras** (anuncio, experiencia,
testimonios, reserva y footer) alternadas con secciones claras, más la
fotografía a sangre del hero.

### Movimiento

Dos curvas firma declaradas como tokens:

- `--ease-soft: cubic-bezier(0.22, 1, 0.36, 1)` — hover, lift, zoom y reveal.
- `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` — entradas y microacentos.

Las micro-interacciones se mueven entre 120–200 ms y las entradas de sección
entre 300–600 ms, con retraso escalonado entre elementos hermanos. Todo el
movimiento se neutraliza bajo `prefers-reduced-motion: reduce`.

---

## Internacionalización

El contenido se define por idioma en `src/data/content.js`:

```js
export const content = {
  es: { /* ... */ },
  en: { /* ... */ },
}
```

Los componentes lo consumen con el hook `useContent()`, y `useLanguage()` expone
el idioma activo junto con `toggleLang()`. La preferencia persiste en
`localStorage` bajo la clave `imperial-lang`.

Para editar cualquier texto del sitio basta con modificar `content.js` en ambos
idiomas: no hay strings dentro de los componentes.

---

## SEO

`src/components/SeoJsonLd.jsx` genera un `@graph` de Schema.org con un nodo
`HairSalon` por sede, incluyendo dirección, coordenadas, teléfono, horarios y
servicios ofrecidos.

Los datos se leen de `businessMeta` y del contenido del idioma activo, de modo
que el marcado **no puede desviarse del NAP visible en pantalla** —la causa más
común de inconsistencias en SEO local—. Para adaptar el sitio a un negocio real
basta con sustituir `businessMeta` y los datos de sedes en `content.js`.

No se emiten `AggregateRating` ni `Review`: los testimonios son ficticios y no
deben publicarse como reseñas verificables.

> **Nota:** al ser una SPA renderizada en cliente, el contenido depende de que el
> rastreador ejecute JavaScript. Un lanzamiento real requeriría prerenderizado o
> SSR, además de un Perfil de Empresa de Google.

---

## Avisos

- **Datos ficticios.** Nombres, direcciones, teléfonos, precios, barberos y
  reseñas son inventados. El dominio `barberiaimperial.cr` no existe: si la
  pieza se publica en una URL real, deben actualizarse `canonical`, las etiquetas
  Open Graph, `robots.txt`, `sitemap.xml` y `businessMeta.siteUrl`.
- **El formulario de reserva no envía datos.** Es una demo que confirma en
  pantalla; no hay backend ni almacenamiento.
- **El mapa** de la sección de sedes es un embed real de Google Maps sobre una
  dirección ficticia, incluido con fines decorativos.
- **Imágenes.** La procedencia de cada archivo está documentada en
  [`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md). Parte del
  material tiene licencia verificada (Creative Commons) y parte se incorporó
  para la demo **sin licencia confirmada**: antes de cualquier uso público o
  comercial debe sustituirse por fotografía propia o con derechos verificados.

---

## Créditos

Pieza de portafolio de diseño y desarrollo frontend. El código puede tomarse
como referencia; el material fotográfico está sujeto a los avisos anteriores.
