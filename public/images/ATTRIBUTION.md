# Atribución de imágenes

Este archivo es el registro de procedencia de todo lo que vive en
`public/images/`. Al agregar una imagen nueva, documentar aquí su autor y
licencia **antes** de subirla. Las imágenes se referencian por clave desde
`src/data/images.js`, nunca por ruta suelta.

---

## 1. Aportadas para la demo (procedencia por verificar)

Entregadas por el dueño del proyecto desde una carpeta local
(`Downloads/Imagenes`), sin metadatos de licencia. **No se conoce el autor ni la
licencia**: sirven para la demo interna, pero **antes de publicar la pieza en un
sitio real hay que sustituirlas por fotos propias del cliente o por material con
licencia verificada.**

| Archivo | Sección | Qué muestra |
|---|---|---|
| `hero-barbershop.jpg` | Hero | Tres sillones frente a espejos, pared de ladrillo, lámparas cálidas |
| `experience-interior.webp` | Experiencia | Herramientas sobre el mostrador, sillones al fondo |
| `gallery-1.jpg` | Lookbook | Interior clásico en madera con sillones de cuero |
| `gallery-2.jpg` | Lookbook | Flat-lay de navaja, brocha, tijeras, peine y pomadas |
| `gallery-3.jpg` | Lookbook | Salón moderno con espejos con aro de luz |
| `gallery-4.jpg` | Lookbook | Sillón junto a rótulo de neón |
| `gallery-5.avif` | Lookbook | Sillón de barbería moderna |
| `gallery-6.avif` | Lookbook | Estación de barbería |
| `barber-1.jpg` | Barberos | Barbero cortando, espejos dorados ornamentados |
| `barber-2.webp` | Barberos | Barbero trabajando con máquina |
| `barber-3.jpg` | Barberos | Blanco y negro: máquina perfilando sobre barba |
| `barber-4.webp` | Barberos | Salón moderno con varios barberos trabajando |

Las extensiones varían (`jpg` / `webp` / `avif`) porque se conservó el formato
original de cada archivo en vez de re-comprimirlo. `src/data/images.js` mapea
cada clave a su extensión real.

---

## 2. Wikimedia Commons (licencia verificada)

Fotografías de las tarjetas de servicio, bajo Creative Commons / dominio
público. Estas sí se pueden usar respetando la atribución indicada.

| Archivo | Autor | Licencia | Fuente |
|---|---|---|---|
| `service-fade.jpg` | Nenad Stojkovic | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_man_in_barber_shop.jpg) |
| `service-haircut.jpg` | Nenad Stojkovic | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_young_man_in_barber_shop.jpg) |
| `service-shave.jpg` | Mostafameraji | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Barbershop_In_Iran_-_Barber,_Hairdresser_10.jpg) |
| `service-beard.jpg` | Mostafameraji | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Barbershop_In_Iran_-_Barber,_Hairdresser_14.jpg) |
| `service-mask.jpg` | Mostafameraji | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Barbershop_In_Iran_-_Barber,_Hairdresser_15.jpg) |
| `service-kids.jpg` | Mostafameraji | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:Barbershop_In_Iran_-_Barber,_Hairdresser_18.jpg) |

---

## Pendiente de optimización

`hero-barbershop.jpg` (~1.2 MB) y `barber-2.webp` (~1.6 MB) son los archivos más
pesados de la página. Para un lanzamiento real conviene redimensionarlos al
tamaño de despliegue y convertirlos a WebP/AVIF.
