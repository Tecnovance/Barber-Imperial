// Todo el texto visible vive aquí, en español e inglés.
// Nunca hardcodear copy en los componentes: agregarlo aquí en `es` y `en`.

const shared = {
  brand: 'IMPERIAL',
  brandFull: 'Barbería Imperial',
  established: '1948',
  phonePrimary: '+506 2201 4820',
  phoneSecondary: '+506 2288 7115',
  email: 'hola@barberiaimperial.cr',
  instagram: 'https://instagram.com',
  promoCode: 'IMPERIAL10',
}

// Datos de negocio legibles por máquina (JSON-LD). No son copy: no se traducen.
// El orden de `locations` debe coincidir con el de `content[lang].locations.items`,
// de donde se toman los nombres visibles para que no haya deriva NAP.
export const businessMeta = {
  siteUrl: 'https://barberiaimperial.cr',
  priceRange: '₡₡',
  currency: 'CRC',
  sameAs: [shared.instagram],
  locations: [
    {
      id: 'escalante',
      streetAddress: 'Calle 33, Barrio Escalante',
      locality: 'San José',
      region: 'San José',
      postalCode: '10101',
      country: 'CR',
      phone: shared.phonePrimary,
      geo: { lat: 9.9333, lng: -84.0667 },
      image: '/images/hero-barbershop.jpg',
      schedule: [
        { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
        { days: ['Saturday', 'Sunday'], opens: '09:00', closes: '18:00' },
      ],
    },
    {
      id: 'escazu',
      streetAddress: 'Av. Escazú, San Rafael de Escazú',
      locality: 'Escazú',
      region: 'San José',
      postalCode: '10203',
      country: 'CR',
      phone: shared.phoneSecondary,
      geo: { lat: 9.9189, lng: -84.1408 },
      image: '/images/experience-interior.jpg',
      schedule: [
        { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' },
      ],
    },
  ],
}

export const content = {
  es: {
    ...shared,
    alt: {
      hero: 'Salón de Barbería Imperial: tres sillones de barbero frente a espejos, pared de ladrillo y lámparas cálidas',
      experience: 'Estación de trabajo con tijeras, peines y navaja sobre el mostrador, con los sillones al fondo',
      services: {
        fade: 'Barbero trabajando un desvanecido con máquina',
        haircut: 'Corte de cabello a tijera y peine en la silla de barbería',
        shave: 'Afeitado con navaja recta y toalla caliente',
        beard: 'Barbero recortando y perfilando una barba',
        mask: 'Cliente recibiendo un tratamiento facial en la barbería',
        kids: 'Corte de cabello para un cliente joven',
      },
      gallery: [
        'Interior de barbería clásica en madera, con sillones de cuero y luz cálida',
        'Herramientas y productos de aseo ordenados: navaja, brocha, tijeras, peine y pomadas',
        'Salón moderno con tres sillones de barbero frente a espejos con aro de luz',
        'Sillón de barbero junto a un rótulo de neón y un espejo de cuerpo completo',
        'Sillón de barbería moderna listo para el siguiente cliente',
        'Estación de barbería con espejo y herramientas de corte',
      ],
    },
    announcement: {
      text: 'Reserva del día · 10% en tu primera visita con el código',
      code: shared.promoCode,
      phoneLabel: 'Llama al',
    },
    brandTagline: 'Barbería · Est. 1948',
    nav: {
      links: [
        { label: 'Servicios', href: '#servicios' },
        { label: 'Estudio', href: '#estudio' },
        { label: 'Precios', href: '#precios' },
        { label: 'Barberos', href: '#barberos' },
        { label: 'Sedes', href: '#sedes' },
      ],
      cta: 'Reservar',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      langLabel: 'EN',
    },
    hero: {
      eyebrow: 'La mejor barbería de San José',
      titleTop: 'Experiencia',
      titleBottom: 'de barbería',
      lead: 'Reserva hoy un corte clásico, un arreglo de barba o un afeitado con navaja caliente. Oficio, ritual y detalle en cada silla.',
      ctaPrimary: 'Reservar ahora',
      ctaSecondary: 'Ver servicios',
      phoneLabel: 'Reservas',
      since: 'Desde 1948',
    },
    experience: {
      eyebrow: 'La casa',
      title: 'Disfruta del lujo en la barbería más exclusiva de la ciudad',
      lead: 'Barbería Imperial es una casa donde la tradición se cuida como un oficio. Barberos maestros, productos de primera y técnicas clásicas para el caballero moderno.',
      features: [
        {
          icon: 'scissors',
          title: 'Barberos maestros',
          text: 'Un equipo formado en la escuela clásica: precisión, escucha y mano firme en cada corte.',
        },
        {
          icon: 'bottle',
          title: 'Productos premium',
          text: 'Aceites, ceras y bálsamos seleccionados. Cada servicio termina con acabado y consejo de cuidado.',
        },
        {
          icon: 'razor',
          title: 'Ritual con navaja',
          text: 'Toalla caliente, navaja recta y masaje final. El afeitado como se hacía antes, hecho para durar.',
        },
        {
          icon: 'chair',
          title: 'Ambiente de club',
          text: 'Cuero, madera y una bebida de cortesía. Un espacio pensado para desconectar treinta minutos.',
        },
      ],
    },
    services: {
      eyebrow: 'Lo más pedido',
      title: 'Servicios de la casa',
      lead: 'Cada servicio incluye lavado, bebida de cortesía, consulta de imagen y peinado final.',
      cta: 'Reservar este servicio',
      items: [
        {
          key: 'fade',
          name: 'Desvanecido',
          desc: 'Degradado a piel trabajado a máquina y tijera, con línea definida.',
          imageKey: 'serviceFade',
        },
        {
          key: 'haircut',
          name: 'Corte clásico',
          desc: 'Corte a tijera con lavado, peinado y acabado según tu estilo.',
          imageKey: 'serviceHaircut',
        },
        {
          key: 'shave',
          name: 'Afeitado imperial',
          desc: 'Toalla caliente, navaja recta y bálsamo. El ritual completo.',
          imageKey: 'serviceShave',
        },
        {
          key: 'beard',
          name: 'Arreglo de barba',
          desc: 'Perfilado, recorte y aceite para una barba con forma y brillo.',
          imageKey: 'serviceBeard',
        },
        {
          key: 'mask',
          name: 'Máscara negra',
          desc: 'Mascarilla de carbón para limpiar poros y refrescar el rostro.',
          imageKey: 'serviceMask',
        },
        {
          key: 'kids',
          name: 'Corte junior',
          desc: 'Para los caballeros menores de 12. Paciencia y buena silla.',
          imageKey: 'serviceKids',
        },
      ],
    },
    pricing: {
      eyebrow: 'Carta',
      title: 'Precios',
      note: 'Los cortes y desvanecidos comienzan en ₡9.000. Precios iguales en ambas sedes.',
      columns: [
        {
          title: 'Cabello',
          rows: [
            { name: 'Corte clásico', price: '₡9.000' },
            { name: 'Desvanecido (fade)', price: '₡10.000' },
            { name: 'Corte + barba', price: '₡14.000' },
            { name: 'Corte junior (–12)', price: '₡7.000' },
            { name: 'Rapado a máquina', price: '₡6.000' },
          ],
        },
        {
          title: 'Barba y ritual',
          rows: [
            { name: 'Arreglo de barba', price: '₡7.000' },
            { name: 'Afeitado imperial con navaja', price: '₡11.000' },
            { name: 'Máscara negra de carbón', price: '₡5.000' },
            { name: 'Perfilado de cejas', price: '₡3.500' },
            { name: 'Cera nariz y orejas', price: '₡4.000' },
          ],
        },
      ],
      includedTitle: 'Cada visita incluye',
      included: ['Lavado y masaje capilar', 'Bebida de cortesía', 'Consulta de imagen', 'Peinado y acabado'],
    },
    gallery: {
      eyebrow: 'El lookbook',
      title: 'Trabajo de la silla',
      lead: 'Una muestra de cortes, barbas y acabados salidos de nuestras sedes.',
    },
    team: {
      eyebrow: 'El equipo',
      title: 'Nuestros barberos',
      lead: 'Manos distintas, mismo estándar. Reserva con tu barbero de confianza.',
      bookLabel: 'Reservar',
      members: [
        { name: 'Andrés Solano', role: 'Barbero maestro · Fundador', imageKey: 'barberOne' },
        { name: 'Mateo Rojas', role: 'Especialista en desvanecidos', imageKey: 'barberTwo' },
        { name: 'Diego Fuentes', role: 'Navaja y barba clásica', imageKey: 'barberThree' },
        { name: 'Bruno Castro', role: 'Corte moderno y color', imageKey: 'barberFour' },
      ],
    },
    testimonials: {
      eyebrow: 'La voz del cliente',
      title: 'Lo que dicen en la silla',
      items: [
        {
          quote: 'El mejor afeitado con navaja que me han hecho. Sales sintiéndote otro. Volví a la semana.',
          name: 'Fernando M.',
          role: 'Cliente desde 2021',
        },
        {
          quote: 'Ambiente de club, cero prisa y un corte impecable. La bebida de cortesía es un detalle enorme.',
          name: 'Ricardo A.',
          role: 'Visita quincenal',
        },
        {
          quote: 'Llevo a mi hijo y a mi papá. Tres generaciones cortándose en el mismo sillón. Eso vale.',
          name: 'Sebastián V.',
          role: 'Cliente desde 2019',
        },
        {
          quote: 'Reservé en línea en un minuto y me atendieron a la hora exacta. Profesionalismo puro.',
          name: 'Tomás R.',
          role: 'Primera visita',
        },
      ],
    },
    locations: {
      eyebrow: 'Encuéntranos',
      title: 'Dos sedes en la ciudad',
      lead: 'Mismo estándar, misma carta. Elige la que te quede de paso.',
      mapLabel: 'Mapa de la sede Escalante',
      directions: 'Cómo llegar',
      items: [
        {
          name: 'IMPERIAL Escalante',
          area: 'En el corazón de Barrio Escalante',
          address: 'Calle 33, Barrio Escalante, San José',
          phone: shared.phonePrimary,
          hours: [
            { days: 'Lun a Vie', time: '9:00 – 20:00' },
            { days: 'Sáb y Dom', time: '9:00 – 18:00' },
          ],
        },
        {
          name: 'IMPERIAL Escazú',
          area: 'Frente a Distrito Cuatro, Escazú',
          address: 'Av. Escazú, San Rafael de Escazú',
          phone: shared.phoneSecondary,
          hours: [
            { days: 'Lun a Sáb', time: '9:00 – 19:00' },
            { days: 'Domingo', time: 'Cerrado' },
          ],
        },
      ],
    },
    booking: {
      eyebrow: 'Reserva',
      title: 'Reserva en 30 segundos',
      text: 'Déjanos tu nombre y teléfono, elige sede y servicio, y te confirmamos la hora por WhatsApp el mismo día.',
      fields: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        phone: 'Teléfono',
        phonePlaceholder: '8888 8888',
        location: 'Sede',
        locationPlaceholder: 'Elige una sede',
        service: 'Servicio',
        servicePlaceholder: 'Elige un servicio',
      },
      cta: 'Quiero mi cita',
      disclaimer: 'Demo de portafolio: el formulario no envía datos ni guarda tu información.',
      success: {
        title: 'Solicitud recibida',
        text: 'Gracias {name}. Te escribimos al {phone} para confirmar tu {service} en {location}.',
        again: 'Reservar otra cita',
      },
    },
    footer: {
      tagline: 'Servicios de barbería de primera para el caballero moderno.',
      badges: ['Negocio local', 'Reserva en línea', 'Desde 1948'],
      hoursTitle: 'Horario',
      contactTitle: 'Contacto',
      exploreTitle: 'Explora',
      followTitle: 'Síguenos',
      rights: 'Todos los derechos reservados.',
      madeBy: 'Pieza de portafolio · diseño y frontend de demostración.',
      legal: [
        { label: 'Aviso de privacidad', href: '#' },
        { label: 'Términos', href: '#' },
      ],
    },
  },

  en: {
    ...shared,
    alt: {
      hero: 'The Barbería Imperial floor: three barber chairs facing mirrors, brick wall and warm pendant lights',
      experience: 'Workstation with scissors, combs and a razor laid out on the counter, chairs in the background',
      services: {
        fade: 'Barber working a skin fade with clippers',
        haircut: 'Scissor-and-comb haircut in the barber chair',
        shave: 'Straight-razor shave with a hot towel',
        beard: 'Barber trimming and shaping a beard',
        mask: 'Client receiving a facial treatment at the barbershop',
        kids: 'Haircut for a young client',
      },
      gallery: [
        'Classic wood-panelled barbershop interior with leather chairs and warm light',
        'Grooming tools and products laid out: razor, brush, scissors, comb and pomades',
        'Modern floor with three barber chairs facing ring-lit mirrors',
        'Barber chair beside a neon sign and a full-length mirror',
        'Modern barbershop chair ready for the next client',
        'Barbershop station with mirror and cutting tools',
      ],
    },
    announcement: {
      text: "Today's booking · 10% off your first visit with code",
      code: shared.promoCode,
      phoneLabel: 'Call',
    },
    brandTagline: 'Barbershop · Est. 1948',
    nav: {
      links: [
        { label: 'Services', href: '#servicios' },
        { label: 'Studio', href: '#estudio' },
        { label: 'Pricing', href: '#precios' },
        { label: 'Barbers', href: '#barberos' },
        { label: 'Locations', href: '#sedes' },
      ],
      cta: 'Book now',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      langLabel: 'ES',
    },
    hero: {
      eyebrow: "San José's finest barbershop",
      titleTop: 'The barbershop',
      titleBottom: 'experience',
      lead: 'Book a classic cut, a beard trim or a hot-towel straight-razor shave today. Craft, ritual and detail in every chair.',
      ctaPrimary: 'Book now',
      ctaSecondary: 'See services',
      phoneLabel: 'Bookings',
      since: 'Since 1948',
    },
    experience: {
      eyebrow: 'The house',
      title: "Enjoy the luxury of the city's most exclusive barbershop",
      lead: 'Barbería Imperial is a house where tradition is treated as a craft. Master barbers, first-class products and classic technique for the modern gentleman.',
      features: [
        {
          icon: 'scissors',
          title: 'Master barbers',
          text: 'A team trained in the classic school: precision, listening and a steady hand on every cut.',
        },
        {
          icon: 'bottle',
          title: 'Premium products',
          text: 'Hand-picked oils, waxes and balms. Every service ends with a finish and care advice.',
        },
        {
          icon: 'razor',
          title: 'The razor ritual',
          text: 'Hot towel, straight razor and a closing massage. The shave as it used to be, built to last.',
        },
        {
          icon: 'chair',
          title: 'Club atmosphere',
          text: 'Leather, wood and a courtesy drink. A room made to switch off for thirty minutes.',
        },
      ],
    },
    services: {
      eyebrow: 'Most requested',
      title: 'House services',
      lead: 'Every service includes a wash, courtesy drink, image consultation and final styling.',
      cta: 'Book this service',
      items: [
        {
          key: 'fade',
          name: 'Skin fade',
          desc: 'Clipper-and-scissor gradient down to the skin, with a crisp line-up.',
          imageKey: 'serviceFade',
        },
        {
          key: 'haircut',
          name: 'Classic cut',
          desc: 'Scissor cut with a wash, styling and a finish tailored to you.',
          imageKey: 'serviceHaircut',
        },
        {
          key: 'shave',
          name: 'Imperial shave',
          desc: 'Hot towel, straight razor and balm. The full ritual.',
          imageKey: 'serviceShave',
        },
        {
          key: 'beard',
          name: 'Beard trim',
          desc: 'Shaping, trimming and oil for a beard with form and shine.',
          imageKey: 'serviceBeard',
        },
        {
          key: 'mask',
          name: 'Black mask',
          desc: 'Charcoal mask to clear pores and refresh the face.',
          imageKey: 'serviceMask',
        },
        {
          key: 'kids',
          name: 'Junior cut',
          desc: 'For gentlemen under 12. Patience and a good chair.',
          imageKey: 'serviceKids',
        },
      ],
    },
    pricing: {
      eyebrow: 'The menu',
      title: 'Pricing',
      note: 'Cuts and fades start at ₡9,000. Same pricing at both locations.',
      columns: [
        {
          title: 'Hair',
          rows: [
            { name: 'Classic cut', price: '₡9,000' },
            { name: 'Skin fade', price: '₡10,000' },
            { name: 'Cut + beard', price: '₡14,000' },
            { name: 'Junior cut (under 12)', price: '₡7,000' },
            { name: 'Clipper shave-down', price: '₡6,000' },
          ],
        },
        {
          title: 'Beard & ritual',
          rows: [
            { name: 'Beard trim', price: '₡7,000' },
            { name: 'Imperial straight-razor shave', price: '₡11,000' },
            { name: 'Charcoal black mask', price: '₡5,000' },
            { name: 'Brow detailing', price: '₡3,500' },
            { name: 'Nose & ear wax', price: '₡4,000' },
          ],
        },
      ],
      includedTitle: 'Every visit includes',
      included: ['Wash and scalp massage', 'Courtesy drink', 'Image consultation', 'Styling and finish'],
    },
    gallery: {
      eyebrow: 'The lookbook',
      title: 'Work from the chair',
      lead: 'A sample of cuts, beards and finishes straight from our locations.',
    },
    team: {
      eyebrow: 'The team',
      title: 'Our barbers',
      lead: 'Different hands, one standard. Book with the barber you trust.',
      bookLabel: 'Book',
      members: [
        { name: 'Andrés Solano', role: 'Master barber · Founder', imageKey: 'barberOne' },
        { name: 'Mateo Rojas', role: 'Fade specialist', imageKey: 'barberTwo' },
        { name: 'Diego Fuentes', role: 'Razor & classic beard', imageKey: 'barberThree' },
        { name: 'Bruno Castro', role: 'Modern cut & color', imageKey: 'barberFour' },
      ],
    },
    testimonials: {
      eyebrow: 'The client voice',
      title: 'What they say in the chair',
      items: [
        {
          quote: 'The best straight-razor shave I have ever had. You walk out feeling like a new man. I was back within a week.',
          name: 'Fernando M.',
          role: 'Client since 2021',
        },
        {
          quote: 'Club atmosphere, zero rush and a flawless cut. The courtesy drink is a huge touch.',
          name: 'Ricardo A.',
          role: 'Every two weeks',
        },
        {
          quote: 'I bring my son and my dad. Three generations in the same chair. That means something.',
          name: 'Sebastián V.',
          role: 'Client since 2019',
        },
        {
          quote: 'Booked online in a minute and was seen right on time. Pure professionalism.',
          name: 'Tomás R.',
          role: 'First visit',
        },
      ],
    },
    locations: {
      eyebrow: 'Find us',
      title: 'Two locations in the city',
      lead: 'Same standard, same menu. Pick the one on your way.',
      mapLabel: 'Map of the Escalante location',
      directions: 'Get directions',
      items: [
        {
          name: 'IMPERIAL Escalante',
          area: 'In the heart of Barrio Escalante',
          address: 'Calle 33, Barrio Escalante, San José',
          phone: shared.phonePrimary,
          hours: [
            { days: 'Mon to Fri', time: '9:00 – 20:00' },
            { days: 'Sat & Sun', time: '9:00 – 18:00' },
          ],
        },
        {
          name: 'IMPERIAL Escazú',
          area: 'Across from Distrito Cuatro, Escazú',
          address: 'Av. Escazú, San Rafael de Escazú',
          phone: shared.phoneSecondary,
          hours: [
            { days: 'Mon to Sat', time: '9:00 – 19:00' },
            { days: 'Sunday', time: 'Closed' },
          ],
        },
      ],
    },
    booking: {
      eyebrow: 'Booking',
      title: 'Book in 30 seconds',
      text: 'Leave your name and phone, pick a location and a service, and we confirm your time by WhatsApp the same day.',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your name',
        phone: 'Phone',
        phonePlaceholder: '8888 8888',
        location: 'Location',
        locationPlaceholder: 'Pick a location',
        service: 'Service',
        servicePlaceholder: 'Pick a service',
      },
      cta: 'Get my slot',
      disclaimer: 'Portfolio demo: the form does not send or store your information.',
      success: {
        title: 'Request received',
        text: 'Thanks {name}. We will text you at {phone} to confirm your {service} at {location}.',
        again: 'Book another visit',
      },
    },
    footer: {
      tagline: 'Premier barbering for the modern gentleman.',
      badges: ['Local business', 'Online booking', 'Since 1948'],
      hoursTitle: 'Hours',
      contactTitle: 'Contact',
      exploreTitle: 'Explore',
      followTitle: 'Follow us',
      rights: 'All rights reserved.',
      madeBy: 'Portfolio piece · demo design and frontend.',
      legal: [
        { label: 'Privacy notice', href: '#' },
        { label: 'Terms', href: '#' },
      ],
    },
  },
}
