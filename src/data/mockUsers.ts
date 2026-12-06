import {
  CertificateRecord,
  ClientLead,
  CommissionRecord,
  SaleRecord,
  SellerProfile,
  StudentRecord
} from '../types/campus';

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-1',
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
    name: 'Martín Benítez Rojas',
    cedula: '1719023481',
    email: 'martin.benitez@ejemplo.com',
    phone: '+51 987 441 029',
    accessCode: 'CT-ALUM-5190',
    purchasedCourseIds: ['course-trading-cero', 'course-criptomonedas'],
    purchasedModuleIds: [],
    completedLessonIds: ['les-tc-1-1', 'les-tc-1-2', 'les-cr-1-1'],
    joinedAt: '19 Nov 2026'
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
    name: 'Sebastián Mora Cevallos',
    email: 'sebastian.mora@ejemplo.com',
    cedula: '1728901134',
    registeredAt: '25 Nov 2026',
    status: 'Registrado'
  },
  {
    id: 'lead-4',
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
    id: 'sale-104',
    studentName: 'Paula Gómez Restrepo',
    courseTitle: 'Trading desde cero',
    scopeLabel: 'Curso completo',
    amount: 240,
    paymentMethod: 'payphone',
    accessCode: 'CT-2026-9914',
    referralCode: 'PARTNER-CAMILO26',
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
    date: '15 Oct 2026'
  }
];

export const DEFAULT_COMMISSION_RATE = 15;
