export type ScreenId =
  | 'home'
  | 'catalog'
  | 'course-detail'
  | 'about'
  | 'newsletters'
  | 'news'
  | 'careers'
  | 'partner'
  | 'contact'
  | 'auth'
  | 'checkout'
  | 'classroom'
  | 'seller'
  | 'admin';

export type CourseLevel = 'Inicial' | 'Intermedio' | 'Avanzado' | 'Ejecutivo';

export interface LessonItem {
  id: string;
  number: number;
  title: string;
  duration: string;
  summary: string;
  previewAvailable?: boolean;
}

export interface ModuleItem {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: LessonItem[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  level: CourseLevel;
  instructor: string;
  instructorRole: string;
  image: string;
  featured: boolean;
  active: boolean;
  fullPrice: number;
  modulePrice: number;
  lessonPrice: number;
  totalModules: number;
  totalLessons: number;
  totalHours: string;
  description: string;
  outcomes: string[];
  modules: ModuleItem[];
}

export interface CourseEditData {
  title: string;
  subtitle: string;
  fullPrice: number;
  modulePrice: number;
  lessonPrice: number;
  active: boolean;
}

export type PurchaseScope = 'course' | 'module' | 'lesson';

export interface CheckoutSelection {
  courseId: string;
  scope: PurchaseScope;
  moduleId?: string;
  lessonId?: string;
  title: string;
  subtitle: string;
  price: number;
}

export type PaymentMethod = 'paypal' | 'payphone' | 'transferencia';

/** De dónde salió el curso de interés. */
export type InterestSource = 'registro' | 'visitas';

export interface StudentRecord {
  id: string;
  name: string;
  cedula: string;
  email: string;
  phone: string;
  referralCodeUsed?: string;
  /** Curso de interés: el elegido al registrarse o, si no eligió, el más visto. */
  interestCourseId?: string;
  interestSource?: InterestSource;
  accessCode: string;
  purchasedCourseIds: string[];
  purchasedModuleIds: string[];
  completedLessonIds: string[];
  joinedAt: string;
}

export interface CertificateRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  studentCedula: string;
  issuedDate: string;
  verificationCode: string;
  hoursCompleted: string;
  instructor: string;
}

export interface ClientLead {
  id: string;
  name: string;
  email: string;
  cedula: string;
  registeredAt: string;
  interestCourseId?: string;
  interestSource?: InterestSource;
  status: 'Registrado' | 'Compró';
  coursePurchased?: string;
  amountSpent?: number;
}

export interface CommissionRecord {
  id: string;
  sellerId: string;
  sellerName: string;
  clientName: string;
  productTitle: string;
  saleAmount: number;
  commissionAmount: number;
  date: string;
  status: 'Pendiente' | 'Pagada';
}

export interface SellerProfile {
  id: string;
  name: string;
  email: string;
  cedula: string;
  phone: string;
  address: string;
  referralCode: string;
  bankName: string;
  accountType: 'Ahorros' | 'Corriente';
  accountNumber: string;
  idCardVerified: boolean;
  idPhotoSideA: string;
  status: 'Activo' | 'En revisión';
}

export type SalePaymentStatus = 'Pagado' | 'Pendiente' | 'Reembolsado';

export interface SaleRecord {
  id: string;
  studentName: string;
  courseTitle: string;
  scopeLabel: string;
  amount: number;
  paymentMethod: PaymentMethod;
  accessCode: string;
  referralCode?: string;
  /** Pagado = cobrado; Pendiente = por verificar (p. ej. transferencia); Reembolsado = devuelto. */
  status: SalePaymentStatus;
  date: string;
}

export type ActiveRole = 'guest' | 'student' | 'seller' | 'admin';

export type AuditAction =
  | 'Cambio de precio'
  | 'Alta de producto'
  | 'Edición de producto'
  | 'Aprobación de vendedor'
  | 'Suspensión de vendedor'
  | 'Pago de comisión'
  | 'Cambio de comisión'
  | 'Ingreso al panel';

/** Registro inmutable: solo se crea, nunca se edita ni se borra. */
export interface AuditEntry {
  readonly id: string;
  /** Marca de tiempo ISO 8601 */
  readonly timestamp: string;
  readonly actor: string;
  readonly action: AuditAction;
  readonly detail: string;
}

/**
 * Visita anónima al sitio público. Datos capturados (sin información personal):
 * - visitorId: identificador aleatorio guardado en sessionStorage (no es cédula, correo ni IP)
 * - timestamp, página vista y, si aplica, el curso
 * - registered / purchased: se actualizan si ese mismo visitante se registra o compra
 * - referralCode: código del vendedor si llegó con un enlace ?ref=CODIGO
 */
export interface VisitRecord {
  id: string;
  timestamp: string;
  visitorId: string;
  page: string;
  courseId?: string;
  courseTitle?: string;
  registered: boolean;
  purchased: boolean;
  referralCode?: string;
}
