import { Course } from '../types/campus';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-trading-cero',
    slug: 'trading-desde-cero',
    title: 'Trading desde cero',
    subtitle: 'Fundamentos de lectura de mercados, gestión de riesgo y disciplina operativa.',
    level: 'Inicial',
    instructor: 'Andrés Salgado',
    instructorRole: 'Director Académico · 11 años en mesa de dinero',
    image: '/src/assets/images/course_trading_cero_1796534453075.jpg',
    featured: true,
    active: true,
    fullPrice: 240,
    modulePrice: 75,
    lessonPrice: 12,
    totalModules: 4,
    totalLessons: 32,
    totalHours: '26 h',
    description:
      'Programa estructurado para quienes inician desde cero en los mercados financieros. Aprenderás qué mueve el precio, cómo configurar plataformas profesionales, interpretar velas japonesas y construir un plan de riesgo antes de arriesgar capital real.',
    outcomes: [
      'Configurar gráficos, órdenes de mercado y límites con precisión.',
      'Calcular tamaño de posición y relación riesgo-beneficio en cada operación.',
      'Identificar tendencias, soportes, resistencias y zonas de liquidez.',
      'Llevar una bitácora operativa auditada durante 30 sesiones simuladas.'
    ],
    modules: [
      {
        id: 'mod-tc-1',
        number: 1,
        title: 'Fundamentos del mercado y lectura del precio',
        description: 'Base conceptual de mercados bursátiles, participantes institucionales y lectura inicial de gráficos.',
        lessons: [
          {
            id: 'les-tc-1-1',
            number: 1,
            title: 'Cómo funcionan los mercados financieros globales',
            duration: '18:40',
            summary: 'Participantes clave, liquidez interbancaria, bolsas reguladas y horarios de mayor volumen.',
            previewAvailable: true
          },
          {
            id: 'les-tc-1-2',
            number: 2,
            title: 'Anatomía de la vela japonesa e interpretación de mechas',
            duration: '22:15',
            summary: 'Lectura de apertura, máximo, mínimo, cierre y desequilibrios entre compradores y vendedores.'
          },
          {
            id: 'les-tc-1-3',
            number: 3,
            title: 'Tipos de órdenes: Market, Limit, Stop y OCO',
            duration: '19:50',
            summary: 'Cuándo utilizar órdenes limitadas para evitar deslizamientos y proteger el precio de entrada.'
          },
          {
            id: 'les-tc-1-4',
            number: 4,
            title: 'Configuración profesional del espacio de trabajo gráfico',
            duration: '24:10',
            summary: 'Plantillas limpias, temporalidades múltiples y calibración de escalas logarítmicas.'
          },
          {
            id: 'les-tc-1-5',
            number: 5,
            title: 'Tendencias primarias, secundarias y rangos de consolidación',
            duration: '21:30',
            summary: 'Reglas objetivas para distinguir mercados direccionales de fases laterales.'
          },
          {
            id: 'les-tc-1-6',
            number: 6,
            title: 'Trazado institucional de soportes y resistencias dinámicas',
            duration: '25:05',
            summary: 'Criterios de validez, rupturas confirmadas y falsos quiebres en temporalidades altas.'
          },
          {
            id: 'les-tc-1-7',
            number: 7,
            title: 'Spread, comisiones, rollover y costos ocultos de ejecución',
            duration: '16:45',
            summary: 'Cómo impactan los costos operativos en estrategias intradía frente a swing trading.'
          },
          {
            id: 'les-tc-1-8',
            number: 8,
            title: 'Cálculo exacto del lotaje y riesgo porcentual por operación',
            duration: '27:20',
            summary: 'Fórmula práctica para nunca arriesgar más del 1% del capital por escenario.'
          },
          {
            id: 'les-tc-1-9',
            number: 9,
            title: 'Relación riesgo-beneficio y esperanza matemática positiva',
            duration: '23:10',
            summary: 'Por qué una tasa de acierto del 45% puede ser rentable con asimetría 1:2.5.'
          },
          {
            id: 'les-tc-1-10',
            number: 10,
            title: 'Errores comunes del operador principiante y cómo evitarlos',
            duration: '20:00',
            summary: 'Sobreoperación, mover el stop loss y operar noticias sin cobertura.'
          },
          {
            id: 'les-tc-1-11',
            number: 11,
            title: 'Construcción paso a paso de tu primera bitácora de trading',
            duration: '19:25',
            summary: 'Registro estructurado de entradas, capturas, contexto emocional y métricas.'
          },
          {
            id: 'les-tc-1-12',
            number: 12,
            title: 'Práctica guiada en cuenta simulada y evaluación del módulo',
            duration: '31:15',
            summary: 'Ejecución de diez escenarios históricos paso a paso y revisión de criterios.'
          }
        ]
      },
      {
        id: 'mod-tc-2',
        number: 2,
        title: 'Estructura de mercado y acción del precio',
        description: 'Análisis multitemporal para alinear entradas con la dirección dominante.',
        lessons: [
          {
            id: 'les-tc-2-1',
            number: 1,
            title: 'Alineación multitemporal: Semanal, Diario y 4 Horas',
            duration: '24:00',
            summary: 'Cómo jerarquizar zonas relevantes sin saturar el gráfico.'
          },
          {
            id: 'les-tc-2-2',
            number: 2,
            title: 'Patrones de giro y continuidad con volumen real',
            duration: '26:30',
            summary: 'Confirmación de agotamiento y validación de impulsos.'
          },
          {
            id: 'les-tc-2-3',
            number: 3,
            title: 'Zonas de oferta, demanda y liquidez institucional',
            duration: '28:15',
            summary: 'Ubicación de órdenes pendientes en máximos y mínimos previos.'
          },
          {
            id: 'les-tc-2-4',
            number: 4,
            title: 'Medias móviles y volatilidad con ATR aplicado',
            duration: '21:50',
            summary: 'Ajuste objetivo de distancias de stop según la volatilidad del activo.'
          },
          {
            id: 'les-tc-2-5',
            number: 5,
            title: 'Práctica de lectura estructural en tres activos distintos',
            duration: '29:40',
            summary: 'Ejercicios comparativos en índices, divisas y materias primas.'
          },
          {
            id: 'les-tc-2-6',
            number: 6,
            title: 'Checklist previo a cada operación',
            duration: '18:20',
            summary: 'Protocolo de cinco puntos antes de enviar una orden al mercado.'
          }
        ]
      },
      {
        id: 'mod-tc-3',
        number: 3,
        title: 'Gestión de capital y control de rachas',
        description: 'Reglas cuantitativas para proteger la cuenta en periodos de drawdown.',
        lessons: [
          {
            id: 'les-tc-3-1',
            number: 1,
            title: 'Diseño de límites diarios y semanales de pérdida',
            duration: '22:10',
            summary: 'Reglas de detención automática para preservar capital y claridad mental.'
          },
          {
            id: 'les-tc-3-2',
            number: 2,
            title: 'Gestión de salidas parciales y trailing stop técnico',
            duration: '25:45',
            summary: 'Cuándo asegurar beneficios sin cortar prematuramente una tendencia.'
          },
          {
            id: 'les-tc-3-3',
            number: 3,
            title: 'Simulación de Monte Carlo y rachas estadísticas',
            duration: '27:00',
            summary: 'Comprensión realista de la varianza en series de 100 operaciones.'
          },
          {
            id: 'les-tc-3-4',
            number: 4,
            title: 'Selección de bróker regulado y auditoría de comisiones',
            duration: '20:30',
            summary: 'Criterios regulatorios, segregación de fondos y retiros.'
          },
          {
            id: 'les-tc-3-5',
            number: 5,
            title: 'Calendario macroeconómico y gestión de eventos de alto impacto',
            duration: '23:55',
            summary: 'Cómo actuar frente a anuncios de tasas de interés y empleo.'
          },
          {
            id: 'les-tc-3-6',
            number: 6,
            title: 'Plan operativo escrito versión 1.0',
            duration: '26:10',
            summary: 'Documento completo listo para pruebas en simulador.'
          },
          {
            id: 'les-tc-3-7',
            number: 7,
            title: 'Auditoría mensual de métricas clave',
            duration: '19:40',
            summary: 'Profit factor, drawdown máximo y duración media de operación.'
          }
        ]
      },
      {
        id: 'mod-tc-4',
        number: 4,
        title: 'Psicología aplicada y transición a cuenta real',
        description: 'Consolidación de hábitos y evaluación final del programa.',
        lessons: [
          {
            id: 'les-tc-4-1',
            number: 1,
            title: 'Sesgos cognitivos en la toma de decisiones bajo presión',
            duration: '21:15',
            summary: 'Aversión a la pérdida, sesgo de confirmación y exceso de confianza.'
          },
          {
            id: 'les-tc-4-2',
            number: 2,
            title: 'Rutina pre-sesión y cierre de jornada operativa',
            duration: '18:50',
            summary: 'Hábitos de preparación para operar con serenidad y objetividad.'
          },
          {
            id: 'les-tc-4-3',
            number: 3,
            title: 'Escalamiento progresivo de capital sin alterar la disciplina',
            duration: '24:30',
            summary: 'Criterios cuantitativos para incrementar tamaño de cuenta.'
          },
          {
            id: 'les-tc-4-4',
            number: 4,
            title: 'Evaluación integral en mercado simulado',
            duration: '34:00',
            summary: 'Revisión de 20 operaciones documentadas según rúbrica académica.'
          },
          {
            id: 'les-tc-4-5',
            number: 5,
            title: 'Cierre académico y hoja de ruta de especialización',
            duration: '15:20',
            summary: 'Elección entre divisas, acciones o criptoactivos según tu horario.'
          },
          {
            id: 'les-tc-4-6',
            number: 6,
            title: 'Sesión de retroalimentación y casos reales',
            duration: '28:10',
            summary: 'Estudio de cuentas auditadas y errores corregidos a tiempo.'
          },
          {
            id: 'les-tc-4-7',
            number: 7,
            title: 'Examen teórico-práctico para certificación',
            duration: '30:00',
            summary: 'Validación final para obtención de certificado digital.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-forex',
    slug: 'forex-y-divisas',
    title: 'Forex y divisas',
    subtitle: 'Macroeconomía, sesiones de Londres y Nueva York y operativa en pares mayores.',
    level: 'Intermedio',
    instructor: 'Valeria Mendoza',
    instructorRole: 'Especialista FX · Ex analista de tesorería',
    image: '/src/assets/images/course_forex_divisas_1796534453667.jpg',
    featured: true,
    active: true,
    fullPrice: 360,
    modulePrice: 95,
    lessonPrice: 15,
    totalModules: 5,
    totalLessons: 44,
    totalHours: '38 h',
    description:
      'Especialización en el mercado de divisas más líquido del mundo. Combina fundamentos de política monetaria (FED, BCE, BoE) con precisión técnica en sesiones de Londres y Nueva York sobre pares mayores y cruces.',
    outcomes: [
      'Interpretar diferenciales de tasas de interés y su efecto en EUR/USD, GBP/USD y USD/JPY.',
      'Operar rupturas de rango asiático y continuaciones en apertura de Londres.',
      'Controlar correlaciones entre pares y el índice dólar (DXY).',
      'Diseñar estrategias de swing e intradía con métricas auditadas.'
    ],
    modules: [
      {
        id: 'mod-fx-1',
        number: 1,
        title: 'Arquitectura del mercado interbancario de divisas',
        description: 'Pares mayores, liquidez por sesiones y lectura del índice DXY.',
        lessons: [
          { id: 'les-fx-1-1', number: 1, title: 'Estructura del mercado FX y pares principales', duration: '21:10', summary: 'Cotización base/contrapartida, pips y valor por lote.', previewAvailable: true },
          { id: 'les-fx-1-2', number: 2, title: 'Dinámica horaria: Tokio, Londres y Nueva York', duration: '24:30', summary: 'Ventanas de liquidez óptima y traslape de sesiones.' },
          { id: 'les-fx-1-3', number: 3, title: 'Lectura técnica y estructural del índice DXY', duration: '22:45', summary: 'Cómo el dólar marca el pulso de los pares mayores.' },
          { id: 'les-fx-1-4', number: 4, title: 'Correlaciones positivas y negativas entre divisas', duration: '19:50', summary: 'Evitar exposición duplicada entre EUR/USD y USD/CHF.' },
          { id: 'les-fx-1-5', number: 5, title: 'Relación entre materias primas, oro y divisas', duration: '25:15', summary: 'AUD, CAD y NZD frente a ciclos de commodities.' },
          { id: 'les-fx-1-6', number: 6, title: 'Tasas de interés y diferenciales de bonos soberanos', duration: '27:40', summary: 'Por qué los rendimientos a 2 y 10 años dirigen tendencias FX.' },
          { id: 'les-fx-1-7', number: 7, title: 'Lectura práctica de actas de la Reserva Federal y BCE', duration: '26:05', summary: 'Análisis de lenguaje restrictivo vs expansivo.' },
          { id: 'les-fx-1-8', number: 8, title: 'Impacto de nóminas no agrícolas (NFP) e inflación IPC', duration: '23:20', summary: 'Protocolo antes, durante y después de datos macro.' },
          { id: 'les-fx-1-9', number: 9, title: 'Cálculo avanzado de swap y carry trade', duration: '18:55', summary: 'Costos y beneficios de mantener posiciones de varios días.' },
          { id: 'les-fx-1-10', number: 10, title: 'Selección de pares según perfil de volatilidad', duration: '20:40', summary: 'Comparativa ADR entre EUR/USD, GBP/JPY y USD/CAD.' },
          { id: 'les-fx-1-11', number: 11, title: 'Configuración de alertas institucionales y calendario', duration: '17:30', summary: 'Flujo de trabajo semanal de domingo a viernes.' },
          { id: 'les-fx-1-12', number: 12, title: 'Laboratorio de contexto macro semanal', duration: '30:10', summary: 'Construcción de sesgo direccional para cinco pares.' }
        ]
      },
      {
        id: 'mod-fx-2',
        number: 2,
        title: 'Estrategias de sesión en Londres y Nueva York',
        description: 'Modelos repetibles de captura de liquidez y continuación intradía.',
        lessons: [
          { id: 'les-fx-2-1', number: 1, title: 'Rango asiático y barridos de liquidez en Londres', duration: '26:20', summary: 'Detección de falsos quiebres antes del impulso principal.' },
          { id: 'les-fx-2-2', number: 2, title: 'Continuaciones en apertura de Nueva York', duration: '24:40', summary: 'Retrocesos ordenados a zonas de equilibrio diario.' },
          { id: 'les-fx-2-3', number: 3, title: 'Ejecución precisa en M15 alineada con H4', duration: '28:15', summary: 'Criterios de entrada con stop ajustado.' },
          { id: 'les-fx-2-4', number: 4, title: 'Gestión de objetivos en niveles institucionales', duration: '21:50', summary: 'Máximos y mínimos semanales como imanes de precio.' }
        ]
      },
      {
        id: 'mod-fx-3',
        number: 3,
        title: 'Swing trading en divisas y macroeconomía',
        description: 'Operaciones multisesión basadas en ciclos monetarios.',
        lessons: [
          { id: 'les-fx-3-1', number: 1, title: 'Detección de giros semanales con estructura COT', duration: '29:00', summary: 'Posicionamiento de grandes especuladores y comerciales.' },
          { id: 'les-fx-3-2', number: 2, title: 'Entradas escalonadas en temporalidad diaria', duration: '23:10', summary: 'Reducción de ruido intradía para profesionales ocupados.' }
        ]
      }
    ]
  },
  {
    id: 'course-criptomonedas',
    slug: 'criptomonedas',
    title: 'Criptomonedas',
    subtitle: 'Ciclos de mercado, análisis on-chain, Bitcoin, altcoins y custodia segura.',
    level: 'Intermedio',
    instructor: 'Mateo Villalobos',
    instructorRole: 'Analista On-Chain y Activos Digitales',
    image: '/src/assets/images/course_criptomonedas_1796534453859.jpg',
    featured: true,
    active: true,
    fullPrice: 320,
    modulePrice: 90,
    lessonPrice: 14,
    totalModules: 4,
    totalLessons: 36,
    totalHours: '30 h',
    description:
      'Metodología rigurosa para analizar y operar criptoactivos sin caer en euforia ni especulación desordenada. Cubre estructura de ciclos de Bitcoin, dominancia, métricas on-chain, gestión de volatilidad y autocustodia segura.',
    outcomes: [
      'Distinguir fases de acumulación, expansión y distribución en ciclos cripto.',
      'Leer métricas on-chain clave: flujo en exchanges, SOPR y MVRV.',
      'Gestionar portafolios spot y cobertura responsable frente a alta volatilidad.',
      'Implementar seguridad operativa y almacenamiento en billeteras frías.'
    ],
    modules: [
      {
        id: 'mod-cr-1',
        number: 1,
        title: 'Ciclos de liquidez, Bitcoin y seguridad patrimonial',
        description: 'Fundamentos estructurales del ecosistema cripto y protección de capital.',
        lessons: [
          { id: 'les-cr-1-1', number: 1, title: 'Ciclos de halving, liquidez global y Bitcoin', duration: '22:40', summary: 'Correlación entre liquidez monetaria y mercados digitales.', previewAvailable: true },
          { id: 'les-cr-1-2', number: 2, title: 'Dominancia de BTC (BTC.D) y rotación hacia altcoins', duration: '24:15', summary: 'Cómo saber cuándo priorizar Bitcoin frente a activos secundarios.' },
          { id: 'les-cr-1-3', number: 3, title: 'Custodia en frío, frases semilla y prevención de phishing', duration: '26:50', summary: 'Protocolo estricto de seguridad para patrimonio digital.' },
          { id: 'les-cr-1-4', number: 4, title: 'Diferencia entre mercado spot, futuros perpetuos y funding', duration: '23:10', summary: 'Lectura de tasas de financiamiento y apalancamiento excesivo.' },
          { id: 'les-cr-1-5', number: 5, title: 'Métricas on-chain esenciales para detectar suelos y techos', duration: '28:30', summary: 'Reservas en exchanges, MVRV Z-Score y tenedores de largo plazo.' },
          { id: 'les-cr-1-6', number: 6, title: 'Orderbook, liquidaciones y mapas de calor', duration: '21:45', summary: 'Lectura de liquidez concentrada y barridos típicos.' },
          { id: 'les-cr-1-7', number: 7, title: 'Evaluación fundamental de proyectos y tokenomics', duration: '25:20', summary: 'Calendarios de desbloqueo, emisión e incentivos reales.' },
          { id: 'les-cr-1-8', number: 8, title: 'Gestión de riesgo adaptada a volatilidad del 5%-10% diario', duration: '22:00', summary: 'Ajuste de tamaño de posición frente a activos tradicionales.' },
          { id: 'les-cr-1-9', number: 9, title: 'Estrategia de acumulación escalonada (DCA inteligente)', duration: '19:35', summary: 'Compras por zonas técnicas en lugar de precios arbitrarios.' },
          { id: 'les-cr-1-10', number: 10, title: 'Toma de beneficios escalonada en mercados alcistas', duration: '24:10', summary: 'Plan de salida previo para no devolver ganancias del ciclo.' },
          { id: 'les-cr-1-11', number: 11, title: 'Stablecoins, diversificación de riesgo y trazabilidad fiscal', duration: '20:50', summary: 'Registro ordenado de movimientos y resguardo de liquidez.' },
          { id: 'les-cr-1-12', number: 12, title: 'Caso práctico: armado de cartera cripto equilibrada', duration: '29:15', summary: 'Simulación completa con reglas de rebalanceo trimestral.' }
        ]
      },
      {
        id: 'mod-cr-2',
        number: 2,
        title: 'Análisis técnico aplicado a Bitcoin y Ethereum',
        description: 'Estructuras de tendencia y rupturas limpias en criptoactivos líderes.',
        lessons: [
          { id: 'les-cr-2-1', number: 1, title: 'Soporte institucional y gaps de futuros CME', duration: '23:40', summary: 'Referencia de liquidez regulada en BTC.' },
          { id: 'les-cr-2-2', number: 2, title: 'Lectura del par ETH/BTC como termómetro de apetito de riesgo', duration: '21:15', summary: 'Detección temprana de liderazgo de mercado.' }
        ]
      }
    ]
  },
  {
    id: 'course-acciones',
    slug: 'acciones',
    title: 'Acciones',
    subtitle: 'Inversión y swing trading en bolsa de EE. UU., estados financieros y ETFs.',
    level: 'Avanzado',
    instructor: 'Carolina Paredes',
    instructorRole: 'Gestora de Portafolios de Renta Variable',
    image: '/src/assets/images/course_acciones_1796534454126.jpg',
    featured: true,
    active: true,
    fullPrice: 390,
    modulePrice: 105,
    lessonPrice: 16,
    totalModules: 5,
    totalLessons: 40,
    totalHours: '34 h',
    description:
      'Formación integral en renta variable estadounidense y ETFs sectoriales. Combina valoración fundamental de empresas (flujo de caja, múltiplos y reportes trimestrales) con puntos técnicos de entrada institucional.',
    outcomes: [
      'Leer balances, estados de resultados y flujos de caja libre en 20 minutos.',
      'Detectar rotación sectorial entre tecnología, salud, energía y finanzas.',
      'Operar rupturas tras reportes trimestrales (earnings) con riesgo controlado.',
      'Construir una cartera híbrida entre crecimiento, dividendos y swing trading.'
    ],
    modules: [
      {
        id: 'mod-ac-1',
        number: 1,
        title: 'Fundamentos de renta variable y lectura financiera',
        description: 'Cómo valorar empresas sólidas y filtrar oportunidades en NYSE y NASDAQ.',
        lessons: [
          { id: 'les-ac-1-1', number: 1, title: 'Estructura de NYSE, NASDAQ y composición del S&P 500', duration: '20:30', summary: 'Cómo ponderan los índices y qué sectores mueven la bolsa.', previewAvailable: true },
          { id: 'les-ac-1-2', number: 2, title: 'Lectura práctica del estado de resultados y márgenes', duration: '25:40', summary: 'Ingresos, margen operativo, EBITDA y utilidad por acción.' },
          { id: 'les-ac-1-3', number: 3, title: 'Balance general: deuda neta, liquidez y solidez', duration: '24:10', summary: 'Cómo identificar compañías vulnerables a tasas altas.' },
          { id: 'les-ac-1-4', number: 4, title: 'Flujo de caja libre (FCF) como indicador de calidad', duration: '26:00', summary: 'Por qué el efectivo real supera las utilidades contables.' },
          { id: 'les-ac-1-5', number: 5, title: 'Múltiplos de valoración: PER, EV/EBITDA y PEG', duration: '22:50', summary: 'Comparación justa entre empresas del mismo sector.' },
          { id: 'les-ac-1-6', number: 6, title: 'Uso profesional de screeners bursátiles', duration: '19:45', summary: 'Filtros cuantitativos de crecimiento y fortaleza relativa.' },
          { id: 'les-ac-1-7', number: 7, title: 'ETFs sectoriales y rotación de capital institucional', duration: '23:30', summary: 'Seguimiento de flujos hacia XLF, XLK, XLE y XLV.' },
          { id: 'les-ac-1-8', number: 8, title: 'Temporada de resultados (Earnings) y guía futura', duration: '24:20', summary: 'Cómo reaccionar sin apostar antes del reporte.' },
          { id: 'les-ac-1-9', number: 9, title: 'Volumen institucional y huella de acumulación', duration: '27:10', summary: 'Lectura de bases de consolidación previas a rupturas.' },
          { id: 'les-ac-1-10', number: 10, title: 'Gestión de gaps nocturnos y tamaño de posición en acciones', duration: '21:15', summary: 'Cálculo de riesgo contemplando saltos de apertura.' },
          { id: 'les-ac-1-11', number: 11, title: 'Dividendos crecientes frente a acciones de crecimiento', duration: '18:40', summary: 'Combinación eficiente según horizonte y objetivos.' },
          { id: 'les-ac-1-12', number: 12, title: 'Tesis de inversión completa: caso práctico paso a paso', duration: '32:00', summary: 'Documento ejecutivo de análisis fundamental + técnico.' }
        ]
      },
      {
        id: 'mod-ac-2',
        number: 2,
        title: 'Swing trading en líderes de mercado',
        description: 'Selección de acciones con fortaleza relativa y gestión de tendencias.',
        lessons: [
          { id: 'les-ac-2-1', number: 1, title: 'Fortaleza relativa frente al S&P 500', duration: '23:20', summary: 'Cómo encontrar líderes que caen menos y suben primero.' },
          { id: 'les-ac-2-2', number: 2, title: 'Patrones VCP y contracción de volatilidad', duration: '27:45', summary: 'Lectura de volumen decreciente antes del despegue.' }
        ]
      }
    ]
  },
  {
    id: 'course-coaching',
    slug: 'coaching-y-liderazgo',
    title: 'Coaching y liderazgo',
    subtitle: 'Psicotrading de alto rendimiento, hábitos ejecutivos y liderazgo de equipos.',
    level: 'Ejecutivo',
    instructor: 'Dra. Sofía Alarcón',
    instructorRole: 'Coach Financiera y Psicóloga Organizacional',
    image: '/src/assets/images/course_coaching_liderazgo_1796534455886.jpg',
    featured: false,
    active: true,
    fullPrice: 280,
    modulePrice: 98,
    lessonPrice: 14,
    totalModules: 3,
    totalLessons: 24,
    totalHours: '20 h',
    description:
      'Diseñado para traders y líderes de mesas o comunidades financieras que dominan la parte técnica pero necesitan consistencia emocional, claridad estratégica y habilidades de liderazgo ético.',
    outcomes: [
      'Eliminar conductas impulsivas como revenge trading y cierre anticipado.',
      'Establecer protocolos de enfoque cognitivo y recuperación tras pérdidas.',
      'Dirigir equipos de análisis o mentoría con comunicación clara y responsable.',
      'Sostener disciplina diaria alineada con metas patrimoniales de largo plazo.'
    ],
    modules: [
      {
        id: 'mod-cl-1',
        number: 1,
        title: 'Psicología de la ejecución y autorregulación',
        description: 'Herramientas prácticas de neurociencia y hábitos para mantener el plan intacto.',
        lessons: [
          { id: 'les-cl-1-1', number: 1, title: 'Por qué el cerebro sabotea un buen análisis técnico', duration: '20:15', summary: 'Respuesta fisiológica al riesgo y toma de decisiones.', previewAvailable: true },
          { id: 'les-cl-1-2', number: 2, title: 'Auditoría emocional en la bitácora operativa', duration: '18:45', summary: 'Detectar patrones de fatiga antes de cometer errores.' },
          { id: 'les-cl-1-3', number: 3, title: 'Protocolo de reinicio después de una racha negativa', duration: '22:30', summary: 'Pasos concretos para volver al simulador o reducir riesgo.' },
          { id: 'les-cl-1-4', number: 4, title: 'Gestión del tiempo y prevención del desgaste mental', duration: '19:20', summary: 'Bloques de atención profunda sin sobreexposición a pantallas.' },
          { id: 'les-cl-1-5', number: 5, title: 'Claridad de identidad: de operador impulsivo a gestor de riesgo', duration: '24:00', summary: 'Cambio de métricas de éxito hacia calidad de ejecución.' },
          { id: 'les-cl-1-6', number: 6, title: 'Manejo de cuentas fondeadas y presión por objetivos', duration: '25:10', summary: 'Cómo cumplir reglas sin forzar entradas.' },
          { id: 'les-cl-1-7', number: 7, title: 'Comunicación asertiva y liderazgo en mesas de análisis', duration: '21:40', summary: 'Dar feedback objetivo sin ego ni culpas.' },
          { id: 'les-cl-1-8', number: 8, title: 'Construcción de cultura de responsabilidad y transparencia', duration: '23:05', summary: 'Estándares éticos para mentores y líderes comerciales.' },
          { id: 'les-cl-1-9', number: 9, title: 'Toma de decisiones estratégicas bajo incertidumbre', duration: '22:50', summary: 'Pensamiento probabilístico aplicado a negocios y mercados.' },
          { id: 'les-cl-1-10', number: 10, title: 'Diseño de metas trimestrales medibles y realistas', duration: '18:30', summary: 'Metas de proceso frente a expectativas irreales.' },
          { id: 'les-cl-1-11', number: 11, title: 'Técnicas de respiración y foco antes de aperturas clave', duration: '15:40', summary: 'Regulación autonómica en tres minutos.' },
          { id: 'les-cl-1-12', number: 12, title: 'Plan personal de alto rendimiento para 90 días', duration: '27:00', summary: 'Contrato de compromisos operativos y revisión semanal.' }
        ]
      }
    ]
  }
];
