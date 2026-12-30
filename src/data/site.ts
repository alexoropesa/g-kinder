export const SITE = {
  name: 'Luma Kinder',
  shortName: 'Luma',
  tagline: 'Educación Preescolar Bilingüe y Sensorial',
  url: 'https://wise-violet-peafowl-93.hostingersite.com',
  phoneDisplay: '+52 55 4162 8940',
  phoneHref: 'tel:+525541628940',
  email: 'admisiones@lumakinder.edu.mx',
  address: 'Av. Parque Lira 248, Col. San Miguel Chapultepec, CDMX',
  hours: 'Lunes a Viernes · 07:30 – 17:30',
  whatsappNumber: '525541628940',
  whatsappMessage:
    'Hola, me gustaría recibir información y agendar un tour escolar en Luma Kinder.',
};

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage,
)}`;

export interface ProgramItem {
  id: 'prekinder' | 'kindergarten' | 'actividades';
  label: string;
  ageRange: string;
  schedule: string;
  groupSize: string;
  tuition: string;
  tuitionAmount: number;
  title: string;
  description: string;
  objectives: string[];
  routine: { time: string; activity: string }[];
  imageKey: 'prekinder' | 'kinder' | 'activities';
  imageAlt: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'prekinder',
    label: 'Pre-Kinder',
    ageRange: '2 a 3 años',
    schedule: '08:30 – 13:30',
    groupSize: 'Máx. 12 niños · 2 guías',
    tuition: '$7,800 MXN / mes',
    tuitionAmount: 7800,
    title: 'Primeros pasos con vínculo seguro',
    description:
      'Despertamos el lenguaje, la autonomía y la curiosidad sensorial en un ambiente cálido y predecible.',
    objectives: [
      'Autonomía en rutinas cotidianas',
      'Juego sensorial y psicomotricidad',
      'Inmersión bilingüe natural diaria',
    ],
    routine: [
      { time: '08:30', activity: 'Bienvenida y juego libre' },
      { time: '10:00', activity: 'Exploración sensorial bilingüe' },
      { time: '12:15', activity: 'Almuerzo orgánico y cierre' },
    ],
    imageKey: 'prekinder',
    imageAlt:
      'Niños pequeños explorando bandejas sensoriales de madera en aula luminosa de Pre-Kinder',
  },
  {
    id: 'kindergarten',
    label: 'Kindergarten',
    ageRange: '4 a 5 años',
    schedule: '08:00 – 14:30',
    groupSize: 'Máx. 15 niños · 2 guías',
    tuition: '$8,600 MXN / mes',
    tuitionAmount: 8600,
    title: 'Pensamiento curioso listo para primaria',
    description:
      'Proyectos bilingües de ciencia, lectoescritura lúdica y matemática manipulativa sin presión académica.',
    objectives: [
      'Lectoescritura y lógica manipulativa',
      'Proyectos bilingües español e inglés',
      'Regulación emocional y trabajo grupal',
    ],
    routine: [
      { time: '08:00', activity: 'Asamblea y proyectos bilingües' },
      { time: '10:30', activity: 'Laboratorio natural y huerto' },
      { time: '13:30', activity: 'Lectura compartida y reflexión' },
    ],
    imageKey: 'kinder',
    imageAlt:
      'Niños de Kindergarten observando hojas con lupas junto a su guía en aula bilingüe',
  },
  {
    id: 'actividades',
    label: 'Actividades',
    ageRange: '2 a 5 años · Tarde',
    schedule: '14:30 – 17:30',
    groupSize: 'Grupos mixtos de 10 niños',
    tuition: '$3,200 MXN / mes',
    tuitionAmount: 3200,
    title: 'Talleres creativos de horario extendido',
    description:
      'Acompañamiento vespertino con comida casera, huerto escolar, música y movimiento libre al aire libre.',
    objectives: [
      'Huerto orgánico y cocina saludable',
      'Atelier de cerámica y música',
      'Yoga infantil y juego libre',
    ],
    routine: [
      { time: '14:30', activity: 'Comida casera balanceada' },
      { time: '15:30', activity: 'Taller de huerto o atelier' },
      { time: '17:00', activity: 'Cuento calmo y salida flexible' },
    ],
    imageKey: 'activities',
    imageAlt:
      'Niños regando hierbas aromáticas en el huerto escolar durante talleres vespertinos',
  },
];

export interface MethodologyPillar {
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  highlight: string;
  tone: 'warm' | 'lime' | 'dark' | 'photo';
  imageKey: 'play' | 'kinder' | 'teacher' | 'activities';
  imageAlt: string;
}

export const METHODOLOGY_PILLARS: MethodologyPillar[] = [
  {
    index: '01',
    title: 'Juego con propósito',
    shortTitle: 'Juego con propósito',
    description:
      'Materiales Montessori de madera natural que invitan a concentrarse, elegir y descubrir por cuenta propia.',
    highlight: 'Evaluación cualitativa mensual por niño',
    tone: 'photo',
    imageKey: 'play',
    imageAlt: 'Niño concentrado clasificando bloques de madera natural en mesa Montessori',
  },
  {
    index: '02',
    title: 'Inmersión bilingüe',
    shortTitle: 'Inmersión bilingüe',
    description:
      'Dos guías por aula —una en español y una en inglés— para adquirir el idioma de manera orgánica.',
    highlight: '50% inglés · 50% español en rutinas reales',
    tone: 'warm',
    imageKey: 'kinder',
    imageAlt: 'Niños participando en proyecto científico bilingüe con su maestra',
  },
  {
    index: '03',
    title: 'Educación emocional',
    shortTitle: 'Educación emocional',
    description:
      'Disciplina positiva y acompañamiento afectivo que fortalecen la autoestima, el lenguaje emocional y la empatía.',
    highlight: 'Acompañamiento psicopedagógico permanente',
    tone: 'lime',
    imageKey: 'teacher',
    imageAlt: 'Maestra acompañando con calidez a un niño durante actividad de acuarela',
  },
  {
    index: '04',
    title: 'Naturaleza y arte',
    shortTitle: 'Naturaleza y arte',
    description:
      'Contacto diario con tierra, luz natural, música viva y expresión plástica para cultivar sensibilidad creativa.',
    highlight: '650 m² de jardín y huerto educativo',
    tone: 'dark',
    imageKey: 'activities',
    imageAlt: 'Niños trabajando con barro natural y plantas en el jardín escolar',
  },
];

export interface FacilityStep {
  index: string;
  navLabel: string;
  title: string;
  description: string;
  imageKey: 'campus' | 'aulas' | 'cocina' | 'direccion';
  imageAlt: string;
}

export const FACILITIES_STEPS: FacilityStep[] = [
  {
    index: '01',
    navLabel: 'Acceso y seguridad',
    title: 'Ingreso controlado, calma para tu familia.',
    description:
      'Acceso biométrico exclusivo para tutores registrados, circuito cerrado en áreas comunes y entrega verificada cada tarde.',
    imageKey: 'campus',
    imageAlt:
      'Patio arquitectónico de madera y vidrio de Luma Kinder abierto hacia un jardín arbolado seguro',
  },
  {
    index: '02',
    navLabel: 'Aulas luminosas',
    title: 'Luz natural y madera noble en cada aula.',
    description:
      'Ventilación cruzada, mobiliario ergonómico certificado con bordes redondeados y ambientes libres de estímulos estridentes.',
    imageKey: 'aulas',
    imageAlt:
      'Aula Montessori bañada en luz matutina con ventanales amplios y estanterías bajas de roble',
  },
  {
    index: '03',
    navLabel: 'Nutrición y enfermería',
    title: 'Cocina orgánica propia y cuidado pediátrico.',
    description:
      'Menú fresco avalado por nutrióloga pediátrica y atención de enfermería en sitio durante toda la jornada escolar.',
    imageKey: 'cocina',
    imageAlt:
      'Comedor infantil luminoso con mesa de roble, fruta fresca de temporada y vajilla de cerámica',
  },
  {
    index: '04',
    navLabel: 'Dirección pedagógica',
    title: 'Mtra. Sofía Valdés, presente cada mañana.',
    description:
      '«Cuando un niño se siente seguro y escuchado, aprender ocurre de forma natural.» — 16 años acompañando infancias.',
    imageKey: 'direccion',
    imageAlt:
      'Mtra. Sofía Valdés, Directora Pedagógica de Luma Kinder, sonriendo en el patio soleado del campus',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  parentName: string;
  meta: string;
  initials: string;
  tone: 'warm' | 'lime';
  imageKey?: 'parent1' | 'parent2' | 'parent3';
  imageAlt?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'camila',
    quote:
      '«En tres meses Mateo ganó una seguridad enorme. Entra corriendo al aula y nos explica palabras nuevas en inglés todos los días.»',
    parentName: 'Camila Mendoza',
    meta: 'Mamá de Mateo · Kindergarten',
    initials: 'CM',
    tone: 'warm',
    imageKey: 'parent1',
    imageAlt: 'Retrato sonriente de Camila Mendoza en luz natural de mañana',
  },
  {
    id: 'andres',
    quote:
      '«La transparencia del equipo nos dio paz desde el primer recorrido. Conocemos a cada guía y recibimos avances reales cada semana.»',
    parentName: 'Andrés Salgado',
    meta: 'Papá de Valentina · Pre-Kinder',
    initials: 'AS',
    tone: 'lime',
    imageKey: 'parent2',
    imageAlt: 'Retrato de Andrés Salgado sonriendo en patio iluminado',
  },
  {
    id: 'lucia',
    quote:
      '«Buscábamos un lugar sin pantallas ni prisas. Aquí respetan el carácter de Sofía y el jardín es su espacio favorito.»',
    parentName: 'Lucía Herrera',
    meta: 'Mamá de Sofía · Kindergarten y Tarde',
    initials: 'LH',
    tone: 'warm',
    imageKey: 'parent3',
    imageAlt: 'Retrato natural de Lucía Herrera en jardín soleado',
  },
  {
    id: 'diego',
    quote:
      '«El periodo de adaptación fue respetuoso y gradual. Nunca hubo llanto forzado; hoy nuestro hijo pide quedarse al taller de huerto.»',
    parentName: 'Diego Morales',
    meta: 'Papá de Emiliano · Pre-Kinder',
    initials: 'DM',
    tone: 'warm',
  },
  {
    id: 'mariana',
    quote:
      '«La comida hecha en campus y el grupo de doce niños nos dieron una tranquilidad que no encontramos en ningún otro colegio.»',
    parentName: 'Mariana Velasco',
    meta: 'Mamá de Clara · Kindergarten',
    initials: 'MV',
    tone: 'lime',
  },
  {
    id: 'patricia',
    quote:
      '«Verla expresarse con tanta calma en español e inglés al graduarse nos confirmó que tomamos la mejor decisión para sus primeros años.»',
    parentName: 'Patricia Ortega',
    meta: 'Mamá de Elena · Egresada',
    initials: 'PO',
    tone: 'warm',
  },
  {
    id: 'rodrigo',
    quote:
      '«Nos encanta recibir la bitácora diaria con sus proyectos reales. Se nota el cariño genuino de cada guía en el aula.»',
    parentName: 'Rodrigo Castillo',
    meta: 'Papá de Lucas · Kindergarten',
    initials: 'RC',
    tone: 'lime',
  },
  {
    id: 'valeria',
    quote:
      '«El horario extendido con talleres de arte y música nos salvó la logística familiar sin sacrificar calidad emocional.»',
    parentName: 'Valeria Navarro',
    meta: 'Mamá de Regina · Actividades',
    initials: 'VN',
    tone: 'warm',
  },
  {
    id: 'fernando',
    quote:
      '«El acceso biométrico y la enfermería en campus nos dan tranquilidad absoluta desde el primer minuto del día.»',
    parentName: 'Fernando Ríos',
    meta: 'Papá de Santiago · Pre-Kinder',
    initials: 'FR',
    tone: 'warm',
  },
  {
    id: 'daniela',
    quote:
      '«Pasó de ser súper tímida a liderar juegos con sus amigos. El enfoque de disciplina positiva transformó también nuestras tardes en casa.»',
    parentName: 'Daniela Pineda',
    meta: 'Mamá de Mía · Kindergarten',
    initials: 'DP',
    tone: 'lime',
  },
];

export const TESTIMONIAL_STATS = [
  { value: '+420', label: 'familias graduadas en primaria bilingüe' },
  { value: '14 años', label: 'de trayectoria en educación inicial' },
  { value: '100%', label: 'docentes con certificación Montessori' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿A partir de qué edad pueden ingresar los niños?',
    answer:
      'Recibimos niños desde los 2 años cumplidos en Pre-Kinder hasta los 5 años en Kindergarten. No es requisito previo dejar el pañal para iniciar Pre-Kinder; acompañamos el proceso en equipo con casa.',
  },
  {
    question: '¿Cómo funciona el periodo de adaptación inicial?',
    answer:
      'Durante las dos primeras semanas realizamos una integración gradual con acompañamiento de mamá o papá en el campus, respetando el ritmo emocional de cada niño hasta lograr despedidas tranquilas.',
  },
  {
    question: '¿Qué medidas de seguridad y comunicación diaria tienen?',
    answer:
      'Contamos con control biométrico de acceso, circuito cerrado en áreas comunes, enfermería en sitio y una bitácora digital diaria con fotos del aula, alimentación y descanso.',
  },
  {
    question: '¿El horario extendido incluye alimentación?',
    answer:
      'Sí. Todas las modalidades incluyen colación matutina orgánica preparada en nuestra cocina, y el horario extendido de Actividades incorpora comida caliente balanceada avalada por nutrióloga pediátrica.',
  },
  {
    question: '¿En qué consiste el tour escolar y tiene algún costo?',
    answer:
      'La visita guiada dura 45 minutos, es totalmente gratuita y se agenda de forma individual con la dirección para recorrer aulas en horario escolar, resolver dudas pedagógicas y revisar disponibilidad de cupos.',
  },
];

export const WEEKLY_BILINGUAL_RHYTHM = [
  { day: 'L', height: 68, active: false },
  { day: 'M', height: 82, active: false },
  { day: 'M', height: 74, active: false },
  { day: 'J', height: 94, active: true },
  { day: 'V', height: 80, active: false },
];
