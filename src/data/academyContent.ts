export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  beforeText: string;
  outcomeText: string;
  courseName: string;
}

export interface NewsletterItem {
  id: string;
  edition: string;
  date: string;
  title: string;
  summary: string;
  readTime: string;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
}

export interface JobOpening {
  id: string;
  title: string;
  area: string;
  modality: string;
  location: string;
  summary: string;
}

export const ACADEMY_BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Metodología auditada y sin promesas irreales',
    description:
      'Cada programa enseña gestión de riesgo cuantitativa, bitácora operativa y escenarios históricos verificables antes de operar capital real.'
  },
  {
    number: '02',
    title: 'Compra flexible por curso, módulo o clase',
    description:
      'Inicia con un curso completo o adquiere módulos y clases puntuales según tu nivel técnico, presupuesto y disponibilidad horaria.'
  },
  {
    number: '03',
    title: 'Aula virtual con seguimiento de progreso',
    description:
      'Visualiza cada lección en video HD, descarga guías operativas, mide tu avance real y obtén certificados digitales con código verificable.'
  },
  {
    number: '04',
    title: 'Comunidad docente y red de aliados',
    description:
      'Acompañamiento por instructores activos en mercados globales y un programa transparente para asesores comerciales certificados.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ricardo Montalvo',
    role: 'Ingeniero Civil y Alumno Graduado',
    organization: 'Quito · Cohorte 2025',
    beforeText: 'Operaba por corazonadas en divisas y cerraba semanas con pérdidas desordenadas.',
    outcomeText: 'Tras completar Forex y divisas redujo su riesgo por operación al 0.8% y cerró 4 meses consecutivos con bitácora positiva.',
    courseName: 'Forex y divisas'
  },
  {
    id: 'test-2',
    name: 'Daniela Echeverría',
    role: 'Analista Financiera Corporativa',
    organization: 'Bogotá · Cohorte 2025',
    beforeText: 'No lograba conectar los reportes trimestrales de empresas con puntos técnicos claros de entrada.',
    outcomeText: 'Con el programa de Acciones estructuró un portafolio diversificado en ETFs y renta variable con seguimiento semanal disciplinado.',
    courseName: 'Acciones'
  },
  {
    id: 'test-3',
    name: 'Esteban Quiroga',
    role: 'Consultor Independiente',
    organization: 'Lima · Cohorte 2026',
    beforeText: 'Tenía miedo a equivocarse frente a la volatilidad y evitaba crear su propio plan escrito.',
    outcomeText: 'Finalizó Trading desde cero y Coaching y liderazgo, completando 40 operaciones simuladas auditadas antes de pasar a real.',
    courseName: 'Trading desde cero'
  }
];

export const NEWSLETTERS: NewsletterItem[] = [
  {
    id: 'nl-42',
    edition: 'Edición N.º 42',
    date: '04 Dic 2026',
    title: 'Perspectiva de tasas de interés para el primer trimestre y su efecto en el dólar',
    summary:
      'Análisis macroeconómico de los diferenciales entre bonos del Tesoro a 2 años y pares principales EUR/USD y USD/JPY.',
    readTime: '6 min de lectura'
  },
  {
    id: 'nl-41',
    edition: 'Edición N.º 41',
    date: '27 Nov 2026',
    title: 'Cómo auditar el drawdown máximo antes de aumentar el tamaño de posición',
    summary:
      'Guía práctica con tabla de cálculo para determinar cuándo una cuenta está lista para escalar capital sin romper la disciplina.',
    readTime: '5 min de lectura'
  },
  {
    id: 'nl-40',
    edition: 'Edición N.º 40',
    date: '20 Nov 2026',
    title: 'Flujos institucionales en ETFs de renta variable y rotación hacia sectores defensivos',
    summary:
      'Revisión semanal de amplitud de mercado en el S&P 500 y métricas de liquidez en criptoactivos líderes.',
    readTime: '7 min de lectura'
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    category: 'Mercados Globales',
    date: '05 Dic 2026',
    title: 'La volatilidad en divisas mayores repunta ante la última reunión de política monetaria del año',
    excerpt:
      'Operadores institucionales ajustan coberturas en EUR/USD y GBP/USD mientras los rendimientos soberanos marcan nuevos rangos semanales.',
    author: 'Equipo de Análisis · Campus Trader'
  },
  {
    id: 'news-2',
    category: 'Renta Variable',
    date: '02 Dic 2026',
    title: 'Resultados del sector tecnológico superan proyecciones de flujo de caja libre en el cierre fiscal',
    excerpt:
      'El énfasis en eficiencia operativa y márgenes netos consolida el apetito por compañías de alta capitalización con baja deuda.',
    author: 'Carolina Paredes'
  },
  {
    id: 'news-3',
    category: 'Academia',
    date: '28 Nov 2026',
    title: 'Campus Trader incorpora evaluación práctica obligatoria en simulador para nuevas certificaciones',
    excerpt:
      'Desde este ciclo, cada certificado digital incluye un código único de verificación respaldado por bitácora de ejecución.',
    author: 'Dirección Académica'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Mentor Senior en Renta Variable y ETFs',
    area: 'Área Académica',
    modality: 'Remoto · Tiempo parcial',
    location: 'Latinoamérica',
    summary: 'Revisión de tesis de inversión de alumnos, sesiones en vivo semanales y actualización de casos prácticos.'
  },
  {
    id: 'job-2',
    title: 'Especialista de Diseño Instruccional Financiero',
    area: 'Contenidos y Currículo',
    modality: 'Híbrido o Remoto · Tiempo completo',
    location: 'Quito / Bogotá / Ciudad de México',
    summary: 'Estructuración pedagógica de módulos, guías descargables y rúbricas de evaluación en aula virtual.'
  },
  {
    id: 'job-3',
    title: 'Coordinador de Soporte al Estudiante y Certificaciones',
    area: 'Experiencia Académica',
    modality: 'Remoto · Tiempo completo',
    location: 'Latinoamérica',
    summary: 'Acompañamiento en verificación de identidad, validación de accesos y seguimiento de avance estudiantil.'
  }
];
