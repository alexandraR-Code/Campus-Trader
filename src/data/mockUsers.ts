import {
  AuditEntry,
  CertificateRecord,
  ClientLead,
  CommissionRecord,
  SaleRecord,
  SellerProfile,
  StudentRecord,
  VisitRecord
} from '../types/campus';

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-1',
    interestCourseId: 'course-forex',
    interestSource: 'registro',
    name: 'Gabriel Torres Mendoza',
    cedula: '1724589012',
    email: 'gabriel.torres@ejemplo.com',
    phone: '+593 99 412 8830',
    referralCodeUsed: 'PARTNER-CAMILO26',
    accessCode: 'CT-ALUM-4829',
    purchasedCourseIds: ['course-trading-cero', 'course-forex'],
    purchasedModuleIds: ['mod-cr-1'],
    completedLessonIds: [
      'les-tc-1-1',
      'les-tc-1-2',
      'les-tc-1-3',
      'les-tc-1-4',
      'les-tc-1-5',
      'les-tc-1-6',
      'les-tc-1-7',
      'les-tc-1-8',
      'les-tc-1-9',
      'les-tc-1-10',
      'les-tc-1-11',
      'les-tc-1-12',
      'les-fx-1-1',
      'les-fx-1-2'
    ],
    joinedAt: '14 Oct 2026'
  },
  {
    id: 'stu-2',
    interestCourseId: 'course-acciones',
    interestSource: 'registro',
    name: 'Lucía Fernández Pardo',
    cedula: '0918456723',
    email: 'lucia.fernandez@ejemplo.com',
    phone: '+57 310 558 1920',
    referralCodeUsed: 'PARTNER-CAMILO26',
    accessCode: 'CT-ALUM-7741',
    purchasedCourseIds: ['course-acciones'],
    purchasedModuleIds: [],
    completedLessonIds: ['les-ac-1-1', 'les-ac-1-2', 'les-ac-1-3', 'les-ac-1-4'],
    joinedAt: '02 Nov 2026'
  },
  {
    id: 'stu-3',
    interestCourseId: 'course-criptomonedas',
    interestSource: 'visitas',
    name: 'Martín Benítez Rojas',
    cedula: '1719023481',
    email: 'martin.benitez@ejemplo.com',
    phone: '+51 987 441 029',
    accessCode: 'CT-ALUM-5190',
    purchasedCourseIds: ['course-trading-cero', 'course-criptomonedas'],
    purchasedModuleIds: [],
    completedLessonIds: ['les-tc-1-1', 'les-tc-1-2', 'les-cr-1-1'],
    joinedAt: '19 Nov 2026'
  },
  {
    id: 'stu-4',
    interestCourseId: 'course-trading-cero',
    interestSource: 'registro',
    name: 'Paula Gómez Restrepo',
    cedula: '1014889231',
    email: 'paula.gomez@ejemplo.com',
    phone: '+57 310 554 7782',
    referralCodeUsed: 'PARTNER-CAMILO26',
    accessCode: 'CT-ALUM-6120',
    purchasedCourseIds: ['course-trading-cero'],
    purchasedModuleIds: ['mod-fx-1'],
    completedLessonIds: ['les-tc-1-1'],
    joinedAt: '01 Dic 2026'
  },
  {
    id: 'stu-5',
    interestCourseId: 'course-criptomonedas',
    interestSource: 'visitas',
    name: 'Carlos Andrade',
    cedula: '0912345678',
    email: 'carlos.andrade@ejemplo.com',
    phone: '+593 98 771 2045',
    referralCodeUsed: 'PARTNER-MARIANA',
    accessCode: 'CT-ALUM-6288',
    purchasedCourseIds: ['course-criptomonedas'],
    purchasedModuleIds: [],
    completedLessonIds: [],
    joinedAt: '28 Nov 2026'
  }
];

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-1',
    courseId: 'course-trading-cero',
    courseTitle: 'Trading desde cero',
    studentName: 'Gabriel Torres Mendoza',
    studentCedula: '1724589012',
    issuedDate: '01 Dic 2026',
    verificationCode: 'CT-CERT-2026-9041',
    hoursCompleted: '26 horas académicas',
    instructor: 'Andrés Salgado'
  }
];

export const INITIAL_SELLER_PROFILES: SellerProfile[] = [
  {
    id: 'sel-1',
    name: 'Camilo Navarro Suárez',
    email: 'camilo.navarro@ejemplo.com',
    cedula: '1716892340',
    phone: '+593 98 320 4419',
    address: 'Av. República del Salvador N34-120, Edificio Torre Norte, Of. 402, Quito',
    referralCode: 'PARTNER-CAMILO26',
    bankName: 'Banco Pichincha',
    accountType: 'Ahorros',
    accountNumber: '2204-8891-45',
    idCardVerified: true,
    idPhotoSideA: 'Cedula_CamiloNavarro_Anverso_Verificada.jpg',
    status: 'Activo'
  },
  {
    id: 'sel-2',
    name: 'Mariana Velasco Ortiz',
    email: 'mariana.velasco@ejemplo.com',
    cedula: '0921349876',
    phone: '+57 315 882 3104',
    address: 'Carrera 15 #93-60, Oficina 308, Bogotá',
    referralCode: 'PARTNER-MARIANA',
    bankName: 'Bancolombia',
    accountType: 'Corriente',
    accountNumber: '6019-3310-88',
    idCardVerified: true,
    idPhotoSideA: 'Cedula_MarianaVelasco_Verificada.jpg',
    status: 'Activo'
  }
];

export const INITIAL_SELLER_LEADS: ClientLead[] = [
  {
    id: 'lead-1',
    interestCourseId: 'course-forex',
    interestSource: 'registro',
    name: 'Gabriel Torres Mendoza',
    email: 'gabriel.torres@ejemplo.com',
    cedula: '1724589012',
    registeredAt: '14 Oct 2026',
    status: 'Compró',
    coursePurchased: 'Forex y divisas',
    amountSpent: 360
  },
  {
    id: 'lead-2',
    interestCourseId: 'course-acciones',
    interestSource: 'registro',
    name: 'Lucía Fernández Pardo',
    email: 'lucia.fernandez@ejemplo.com',
    cedula: '0918456723',
    registeredAt: '02 Nov 2026',
    status: 'Compró',
    coursePurchased: 'Acciones',
    amountSpent: 390
  },
  {
    id: 'lead-3',
    interestCourseId: 'course-coaching',
    interestSource: 'visitas',
    name: 'Sebastián Mora Cevallos',
    email: 'sebastian.mora@ejemplo.com',
    cedula: '1728901134',
    registeredAt: '25 Nov 2026',
    status: 'Registrado'
  },
  {
    id: 'lead-4',
    interestCourseId: 'course-trading-cero',
    interestSource: 'registro',
    name: 'Paula Gómez Restrepo',
    email: 'paula.gomez@ejemplo.com',
    cedula: '1014889231',
    registeredAt: '01 Dic 2026',
    status: 'Compró',
    coursePurchased: 'Trading desde cero',
    amountSpent: 240
  },
  {
    id: 'lead-5',
    interestCourseId: 'course-criptomonedas',
    interestSource: 'registro',
    name: 'Diego Santamaría Luz',
    email: 'diego.santamaria@ejemplo.com',
    cedula: '1715548920',
    registeredAt: '04 Dic 2026',
    status: 'Registrado'
  }
];

export const INITIAL_COMMISSIONS: CommissionRecord[] = [
  {
    id: 'com-1',
    sellerId: 'sel-1',
    sellerName: 'Camilo Navarro Suárez',
    clientName: 'Gabriel Torres Mendoza',
    productTitle: 'Forex y divisas (Curso completo)',
    saleAmount: 360,
    commissionAmount: 54,
    date: '15 Oct 2026',
    status: 'Pagada'
  },
  {
    id: 'com-2',
    sellerId: 'sel-1',
    sellerName: 'Camilo Navarro Suárez',
    clientName: 'Lucía Fernández Pardo',
    productTitle: 'Acciones (Curso completo)',
    saleAmount: 390,
    commissionAmount: 58.5,
    date: '03 Nov 2026',
    status: 'Pagada'
  },
  {
    id: 'com-3',
    sellerId: 'sel-1',
    sellerName: 'Camilo Navarro Suárez',
    clientName: 'Paula Gómez Restrepo',
    productTitle: 'Trading desde cero (Curso completo)',
    saleAmount: 240,
    commissionAmount: 36,
    date: '02 Dic 2026',
    status: 'Pendiente'
  },
  {
    id: 'com-4',
    sellerId: 'sel-2',
    sellerName: 'Mariana Velasco Ortiz',
    clientName: 'Carlos Andrade',
    productTitle: 'Criptomonedas (Curso completo)',
    saleAmount: 320,
    commissionAmount: 48,
    date: '03 Dic 2026',
    status: 'Pendiente'
  }
];

export const INITIAL_SALES: SaleRecord[] = [
  {
    id: 'sale-107',
    studentName: 'Paula Gómez Restrepo',
    courseTitle: 'Forex y divisas',
    scopeLabel: 'Módulo individual',
    amount: 95,
    paymentMethod: 'payphone',
    accessCode: 'CT-2026-1107-MOD',
    status: 'Pagado',
    date: '06 Dic 2026'
  },
  {
    id: 'sale-106',
    studentName: 'Gabriel Torres Mendoza',
    courseTitle: 'Acciones',
    scopeLabel: 'Clase suelta',
    amount: 16,
    paymentMethod: 'paypal',
    accessCode: 'CT-2026-1106-LES',
    status: 'Reembolsado',
    date: '05 Dic 2026'
  },
  {
    id: 'sale-105',
    studentName: 'Carlos Andrade',
    courseTitle: 'Trading desde cero',
    scopeLabel: 'Módulo individual',
    amount: 75,
    paymentMethod: 'transferencia',
    accessCode: 'CT-2026-1105-MOD',
    status: 'Pendiente',
    date: '20 Nov 2026'
  },
  {
    id: 'sale-104',
    studentName: 'Paula Gómez Restrepo',
    courseTitle: 'Trading desde cero',
    scopeLabel: 'Curso completo',
    amount: 240,
    paymentMethod: 'payphone',
    accessCode: 'CT-2026-9914',
    referralCode: 'PARTNER-CAMILO26',
    status: 'Pagado',
    date: '02 Dic 2026'
  },
  {
    id: 'sale-103',
    studentName: 'Carlos Andrade',
    courseTitle: 'Criptomonedas',
    scopeLabel: 'Curso completo',
    amount: 320,
    paymentMethod: 'paypal',
    accessCode: 'CT-2026-8832',
    referralCode: 'PARTNER-MARIANA',
    status: 'Pagado',
    date: '03 Dic 2026'
  },
  {
    id: 'sale-102',
    studentName: 'Lucía Fernández Pardo',
    courseTitle: 'Acciones',
    scopeLabel: 'Curso completo',
    amount: 390,
    paymentMethod: 'transferencia',
    accessCode: 'CT-2026-7741',
    referralCode: 'PARTNER-CAMILO26',
    status: 'Pagado',
    date: '03 Nov 2026'
  },
  {
    id: 'sale-101',
    studentName: 'Gabriel Torres Mendoza',
    courseTitle: 'Forex y divisas',
    scopeLabel: 'Curso completo',
    amount: 360,
    paymentMethod: 'paypal',
    accessCode: 'CT-2026-4829',
    referralCode: 'PARTNER-CAMILO26',
    status: 'Pagado',
    date: '15 Oct 2026'
  }
];

export const DEFAULT_COMMISSION_RATE = 15;

/** Historial de auditoría de ejemplo (datos precargados). */
export const INITIAL_AUDIT_LOG: AuditEntry[] = [
  { id: 'aud-seed-12-08-083000', timestamp: '2026-12-08T08:30:00-05:00', actor: 'direccion@campustrader.edu', action: 'Ingreso al panel', detail: 'Ingreso al panel de administrador' },
  { id: 'aud-seed-12-07-095527', timestamp: '2026-12-07T09:55:27-05:00', actor: 'direccion@campustrader.edu', action: 'Pago de comisión', detail: '$58.50 a Camilo Navarro Suárez por venta de "Acciones (Curso completo)" (cliente: Lucía Fernández Pardo)' },
  { id: 'aud-seed-12-04-174002', timestamp: '2026-12-04T17:40:02-05:00', actor: 'direccion@campustrader.edu', action: 'Edición de producto', detail: 'Acciones: título "Acciones USA" → "Acciones"; ocultado del catálogo' },
  { id: 'aud-seed-12-03-100314', timestamp: '2026-12-03T10:03:14-05:00', actor: 'direccion@campustrader.edu', action: 'Cambio de precio', detail: 'Forex y divisas: clase $17 → $15' },
  { id: 'aud-seed-12-02-152748', timestamp: '2026-12-02T15:27:48-05:00', actor: 'direccion@campustrader.edu', action: 'Pago de comisión', detail: '$54.00 a Camilo Navarro Suárez por venta de "Forex y divisas (Curso completo)" (cliente: Gabriel Torres Mendoza)' },
  { id: 'aud-seed-11-30-082231', timestamp: '2026-11-30T08:22:31-05:00', actor: 'direccion@campustrader.edu', action: 'Aprobación de vendedor', detail: 'Mariana Velasco Ortiz (PARTNER-MARIANA) aprobado: En revisión → Activo' },
  { id: 'aud-seed-11-30-081056', timestamp: '2026-11-30T08:10:56-05:00', actor: 'direccion@campustrader.edu', action: 'Ingreso al panel', detail: 'Ingreso al panel de administrador' },
  { id: 'aud-seed-11-27-114509', timestamp: '2026-11-27T11:45:09-05:00', actor: 'direccion@campustrader.edu', action: 'Suspensión de vendedor', detail: 'Mariana Velasco Ortiz (PARTNER-MARIANA) devuelto a revisión: Activo → En revisión' },
  { id: 'aud-seed-11-25-160211', timestamp: '2026-11-25T16:02:11-05:00', actor: 'direccion@campustrader.edu', action: 'Cambio de comisión', detail: 'Porcentaje de comisión 12% → 15%' },
  { id: 'aud-seed-11-23-091840', timestamp: '2026-11-23T09:18:40-05:00', actor: 'direccion@campustrader.edu', action: 'Cambio de precio', detail: 'Trading desde cero: curso $220 → $240, módulo $65 → $75' },
  { id: 'aud-seed-11-20-143022', timestamp: '2026-11-20T14:30:22-05:00', actor: 'direccion@campustrader.edu', action: 'Aprobación de vendedor', detail: 'Mariana Velasco Ortiz (PARTNER-MARIANA) aprobado: En revisión → Activo' },
  { id: 'aud-seed-11-18-101205', timestamp: '2026-11-18T10:12:05-05:00', actor: 'camilo.navarro@ejemplo.com', action: 'Ingreso al panel', detail: 'Ingreso al panel de vendedor' },
  { id: 'aud-seed-11-16-090547', timestamp: '2026-11-16T09:05:47-05:00', actor: 'direccion@campustrader.edu', action: 'Edición de producto', detail: 'Coaching y liderazgo: subtítulo modificado; publicado en el catálogo' },
  { id: 'aud-seed-11-16-085133', timestamp: '2026-11-16T08:51:33-05:00', actor: 'direccion@campustrader.edu', action: 'Alta de producto', detail: 'Coaching y liderazgo (Ejecutivo) · curso $280, módulo $98, clase $14 · oculto' },
  { id: 'aud-seed-11-16-084210', timestamp: '2026-11-16T08:42:10-05:00', actor: 'direccion@campustrader.edu', action: 'Ingreso al panel', detail: 'Ingreso al panel de administrador' },
];

/** Visitas de ejemplo (datos precargados). Las de visitantes que compraron no se muestran en el reporte. */
export const INITIAL_VISITS: VisitRecord[] = [
  { id: 'vis-seed-16', timestamp: '2026-12-09T20:14:05-05:00', visitorId: 'V-8K2M', page: 'Checkout', courseId: 'course-forex', courseTitle: 'Forex y divisas', registered: false, purchased: false },
  { id: 'vis-seed-15', timestamp: '2026-12-09T20:11:48-05:00', visitorId: 'V-8K2M', page: 'Detalle de curso', courseId: 'course-forex', courseTitle: 'Forex y divisas', registered: false, purchased: false },
  { id: 'vis-seed-14', timestamp: '2026-12-09T20:09:30-05:00', visitorId: 'V-8K2M', page: 'Catálogo', registered: false, purchased: false },
  { id: 'vis-seed-13', timestamp: '2026-12-09T11:32:10-05:00', visitorId: 'V-3Q7D', page: 'Detalle de curso', courseId: 'course-criptomonedas', courseTitle: 'Criptomonedas', registered: true, purchased: false, referralCode: 'PARTNER-MARIANA' },
  { id: 'vis-seed-12', timestamp: '2026-12-09T11:29:44-05:00', visitorId: 'V-3Q7D', page: 'Inicio', registered: true, purchased: false, referralCode: 'PARTNER-MARIANA' },
  { id: 'vis-seed-11', timestamp: '2026-12-08T16:05:21-05:00', visitorId: 'V-5T9R', page: 'Detalle de curso', courseId: 'course-trading-cero', courseTitle: 'Trading desde cero', registered: false, purchased: false, referralCode: 'PARTNER-CAMILO26' },
  { id: 'vis-seed-10', timestamp: '2026-12-08T16:02:03-05:00', visitorId: 'V-5T9R', page: 'Inicio', registered: false, purchased: false, referralCode: 'PARTNER-CAMILO26' },
  { id: 'vis-seed-09', timestamp: '2026-12-07T09:48:55-05:00', visitorId: 'V-1N6X', page: 'Detalle de curso', courseId: 'course-acciones', courseTitle: 'Acciones', registered: true, purchased: false, referralCode: 'PARTNER-CAMILO26' },
  { id: 'vis-seed-08', timestamp: '2026-12-07T09:45:12-05:00', visitorId: 'V-1N6X', page: 'Catálogo', registered: true, purchased: false, referralCode: 'PARTNER-CAMILO26' },
  { id: 'vis-seed-07', timestamp: '2026-12-06T21:20:40-05:00', visitorId: 'V-7B4Z', page: 'Detalle de curso', courseId: 'course-coaching', courseTitle: 'Coaching y liderazgo', registered: false, purchased: false },
  { id: 'vis-seed-06', timestamp: '2026-12-06T21:18:02-05:00', visitorId: 'V-7B4Z', page: 'Inicio', registered: false, purchased: false },
  { id: 'vis-seed-05', timestamp: '2026-12-05T13:55:33-05:00', visitorId: 'V-2H8W', page: 'Programa de socios', registered: false, purchased: false, referralCode: 'PARTNER-MARIANA' },
  { id: 'vis-seed-04', timestamp: '2026-12-04T10:41:09-05:00', visitorId: 'V-9C3L', page: 'Detalle de curso', courseId: 'course-trading-cero', courseTitle: 'Trading desde cero', registered: false, purchased: false },
  { id: 'vis-seed-03', timestamp: '2026-12-04T10:38:27-05:00', visitorId: 'V-9C3L', page: 'Catálogo', registered: false, purchased: false },
  { id: 'vis-seed-02', timestamp: '2026-12-02T18:12:50-05:00', visitorId: 'V-6F1P', page: 'Detalle de curso', courseId: 'course-forex', courseTitle: 'Forex y divisas', registered: true, purchased: false },
  { id: 'vis-seed-01', timestamp: '2026-11-30T15:27:16-05:00', visitorId: 'V-4D5J', page: 'Contacto', registered: false, purchased: false },
];
