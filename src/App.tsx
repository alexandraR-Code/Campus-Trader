import { useEffect, useRef, useState } from 'react';
import { PublicFooter } from './components/layout/PublicFooter';
import { PublicNavbar } from './components/layout/PublicNavbar';
import { AdminDashboardScreen } from './components/screens/AdminDashboardScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import { CheckoutScreen } from './components/screens/CheckoutScreen';
import { CourseCatalogScreen } from './components/screens/CourseCatalogScreen';
import { CourseDetailScreen } from './components/screens/CourseDetailScreen';
import { PublicHomeScreen } from './components/screens/PublicHomeScreen';
import { PublicInfoPages } from './components/screens/PublicInfoPages';
import { SellerDashboardScreen } from './components/screens/SellerDashboardScreen';
import { StudentClassroomScreen } from './components/screens/StudentClassroomScreen';
import { INITIAL_COURSES } from './data/courses';
import {
  DEFAULT_COMMISSION_RATE,
  INITIAL_AUDIT_LOG,
  INITIAL_CERTIFICATES,
  INITIAL_COMMISSIONS,
  INITIAL_SALES,
  INITIAL_SELLER_LEADS,
  INITIAL_SELLER_PROFILES,
  INITIAL_STUDENTS,
  INITIAL_VISITS
} from './data/mockUsers';
import { mostViewedCourseId } from './utils/interest';
import {
  ActiveRole,
  AuditAction,
  AuditEntry,
  CertificateRecord,
  CheckoutSelection,
  ClientLead,
  CommissionRecord,
  Course,
  CourseEditData,
  CourseLevel,
  PaymentMethod,
  SaleRecord,
  ScreenId,
  SellerProfile,
  StudentRecord,
  VisitRecord
} from './types/campus';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [activeRole, setActiveRole] = useState<ActiveRole>('student');
  const [sellerAuthed, setSellerAuthed] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);

  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [activeStudentId, setActiveStudentId] = useState<string>(INITIAL_STUDENTS[0].id);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(INITIAL_CERTIFICATES);

  const [sellers, setSellers] = useState<SellerProfile[]>(INITIAL_SELLER_PROFILES);
  const [sellerLeads, setSellerLeads] = useState<ClientLead[]>(INITIAL_SELLER_LEADS);
  const [commissions, setCommissions] = useState<CommissionRecord[]>(INITIAL_COMMISSIONS);
  const [sales, setSales] = useState<SaleRecord[]>(INITIAL_SALES);
  const [commissionRate, setCommissionRate] = useState<number>(DEFAULT_COMMISSION_RATE);

  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG);
  const [adminEmail, setAdminEmail] = useState('direccion@campustrader.edu');

  const [visits, setVisits] = useState<VisitRecord[]>(INITIAL_VISITS);
  // Identificador anónimo del visitante (solo dura la sesión del navegador).
  const [visitorId] = useState<string>(() => {
    try {
      const saved = sessionStorage.getItem('ct-visitor');
      if (saved) return saved;
      const fresh = `V-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      sessionStorage.setItem('ct-visitor', fresh);
      return fresh;
    } catch {
      return `V-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    }
  });
  const visitorRef = useRef<string | undefined>(
    new URLSearchParams(window.location.search).get('ref')?.toUpperCase() || undefined
  );
  const lastVisitKey = useRef('');

  const [selectedCourseId, setSelectedCourseId] = useState<string>(INITIAL_COURSES[0].id);
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection | null>(null);

  const currentStudent =
    students.find((s) => s.id === activeStudentId) ?? students[0];
  const primarySeller = sellers[0];

  // Auditoría: solo se agregan registros (append-only); no hay API de edición ni borrado.
  const logAudit = (actor: string, action: AuditAction, detail: string) => {
    const entry: AuditEntry = Object.freeze({
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      actor,
      action,
      detail
    });
    setAuditLog((prev) => [entry, ...prev]);
  };

  const TRACKED_PAGES: Partial<Record<ScreenId, string>> = {
    home: 'Inicio',
    catalog: 'Catálogo',
    'course-detail': 'Detalle de curso',
    checkout: 'Checkout',
    about: 'Nosotros',
    newsletters: 'Boletines',
    news: 'Noticias',
    careers: 'Carreras',
    partner: 'Programa de socios',
    contact: 'Contacto'
  };

  // Registra la visita a una página pública (los portales internos no cuentan).
  const trackVisit = (page: ScreenId, courseId?: string) => {
    const label = TRACKED_PAGES[page];
    if (!label) return;
    const course = courseId ? courses.find((c) => c.id === courseId) : undefined;
    const key = `${page}:${course?.id ?? ''}`;
    if (key === lastVisitKey.current) return;
    lastVisitKey.current = key;
    setVisits((prev) => [
      {
        id: `vis-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: new Date().toISOString(),
        visitorId,
        page: label,
        courseId: course?.id,
        courseTitle: course?.title,
        registered: false,
        purchased: false,
        referralCode: visitorRef.current
      },
      ...prev
    ]);
  };

  useEffect(() => {
    trackVisit('home');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markVisitor = (patch: Partial<Pick<VisitRecord, 'registered' | 'purchased'>>) =>
    setVisits((prev) => prev.map((v) => (v.visitorId === visitorId ? { ...v, ...patch } : v)));

  const navigateTo = (next: ScreenId, courseId?: string) => {
    trackVisit(next, courseId ?? (next === 'course-detail' ? selectedCourseId : undefined));
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = (tab: 'login' | 'register') => {
    setAuthTab(tab);
    navigateTo('auth');
  };

  const openCourseDetail = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigateTo('course-detail', courseId);
  };

  const quickBuyCourse = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setCheckoutSelection({
      courseId: course.id,
      scope: 'course',
      title: `${course.title} — Curso completo`,
      subtitle: `${course.totalModules} módulos · ${course.totalLessons} clases grabadas`,
      price: course.fullPrice
    });
    navigateTo('checkout', course.id);
  };

  const handleRegisterStudent = (data: {
    name: string;
    cedula: string;
    email: string;
    phone: string;
    referralCode?: string;
    interestCourseId?: string;
  }) => {
    // Curso de interés: el elegido al registrarse o, si no, el que más vio.
    const interestCourseId = data.interestCourseId ?? mostViewedCourseId(visits, visitorId);
    const interestSource = interestCourseId
      ? data.interestCourseId
        ? ('registro' as const)
        : ('visitas' as const)
      : undefined;
    const newId = `stu-${Date.now()}`;
    const newStudent: StudentRecord = {
      id: newId,
      name: data.name,
      cedula: data.cedula,
      email: data.email,
      phone: data.phone,
      referralCodeUsed: data.referralCode,
      interestCourseId,
      interestSource,
      accessCode: `CT-ALUM-${Math.floor(1000 + Math.random() * 9000)}`,
      purchasedCourseIds: [],
      purchasedModuleIds: [],
      completedLessonIds: [],
      joinedAt: '05 Dic 2026'
    };

    markVisitor({ registered: true });
    setStudents((prev) => [newStudent, ...prev]);
    setActiveStudentId(newId);
    setActiveRole('student');

    if (data.referralCode) {
      setSellerLeads((prev) => [
        {
          id: `lead-${Date.now()}`,
          name: data.name,
          email: data.email,
          cedula: data.cedula,
          registeredAt: '05 Dic 2026',
          interestCourseId,
          interestSource,
          status: 'Registrado'
        },
        ...prev
      ]);
    }

    navigateTo('classroom');
  };

  const handleLoginSuccess = (role: ActiveRole, email?: string) => {
    setActiveRole(role);
    if (role === 'seller') {
      setSellerAuthed(true);
      logAudit(email ?? primarySeller.email, 'Ingreso al panel', 'Ingreso al panel de vendedor');
      navigateTo('seller');
      return;
    }
    if (role === 'admin') {
      const adminUser = email?.trim() || adminEmail;
      setAdminAuthed(true);
      setAdminEmail(adminUser);
      logAudit(adminUser, 'Ingreso al panel', 'Ingreso al panel de administrador');
      navigateTo('admin');
      return;
    }
    if (email) {
      const matched = students.find(
        (s) => s.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (matched) setActiveStudentId(matched.id);
    }
    navigateTo('classroom');
  };

  const handleConfirmPayment = (
    selection: CheckoutSelection,
    method: PaymentMethod,
    referralCode?: string
  ): string => {
    markVisitor({ registered: true, purchased: true });
    const accessCode = `CT-${Math.floor(1000 + Math.random() * 9000)}-${selection.scope
      .slice(0, 3)
      .toUpperCase()}`;

    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== currentStudent.id) return s;
        const nextCourses =
          selection.scope === 'course' && !s.purchasedCourseIds.includes(selection.courseId)
            ? [...s.purchasedCourseIds, selection.courseId]
            : s.purchasedCourseIds;
        const nextModules =
          selection.scope === 'module' &&
          selection.moduleId &&
          !s.purchasedModuleIds.includes(selection.moduleId)
            ? [...s.purchasedModuleIds, selection.moduleId]
            : s.purchasedModuleIds;
        return {
          ...s,
          accessCode,
          purchasedCourseIds: nextCourses,
          purchasedModuleIds: nextModules
        };
      })
    );

    const course = courses.find((c) => c.id === selection.courseId);
    const scopeLabel =
      selection.scope === 'course'
        ? 'Curso completo'
        : selection.scope === 'module'
          ? 'Módulo individual'
          : 'Clase suelta';

    const newSale: SaleRecord = {
      id: `sale-${Date.now()}`,
      studentName: currentStudent.name,
      courseTitle: course?.title ?? selection.title,
      scopeLabel,
      amount: selection.price,
      paymentMethod: method,
      accessCode,
      referralCode,
      // Las transferencias quedan pendientes hasta verificar el depósito.
      status: method === 'transferencia' ? 'Pendiente' : 'Pagado',
      date: '05 Dic 2026'
    };
    setSales((prev) => [newSale, ...prev]);

    if (referralCode) {
      const matchedSeller =
        sellers.find(
          (sel) => sel.referralCode.toUpperCase() === referralCode.toUpperCase()
        ) ?? sellers[0];
      const commissionAmount = Number(
        ((selection.price * commissionRate) / 100).toFixed(2)
      );

      setCommissions((prev) => [
        {
          id: `com-${Date.now()}`,
          sellerId: matchedSeller.id,
          sellerName: matchedSeller.name,
          clientName: currentStudent.name,
          productTitle: selection.title,
          saleAmount: selection.price,
          commissionAmount,
          date: '05 Dic 2026',
          status: 'Pendiente'
        },
        ...prev
      ]);

      setSellerLeads((prev) => {
        const exists = prev.some((l) => l.cedula === currentStudent.cedula);
        if (exists) {
          return prev.map((l) =>
            l.cedula === currentStudent.cedula
              ? {
                  ...l,
                  status: 'Compró',
                  coursePurchased: course?.title ?? selection.title,
                  amountSpent: selection.price
                }
              : l
          );
        }
        return [
          {
            id: `lead-${Date.now()}`,
            name: currentStudent.name,
            email: currentStudent.email,
            cedula: currentStudent.cedula,
            registeredAt: '05 Dic 2026',
            interestCourseId: currentStudent.interestCourseId,
            interestSource: currentStudent.interestSource,
            status: 'Compró',
            coursePurchased: course?.title ?? selection.title,
            amountSpent: selection.price
          },
          ...prev
        ];
      });
    }

    return accessCode;
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== currentStudent.id) return s;
        const exists = s.completedLessonIds.includes(lessonId);
        const updatedCompleted = exists
          ? s.completedLessonIds.filter((id) => id !== lessonId)
          : [...s.completedLessonIds, lessonId];
        return { ...s, completedLessonIds: updatedCompleted };
      })
    );
  };

  const handleUpdateCourse = (courseId: string, next: CourseEditData) => {
    const prev = courses.find((c) => c.id === courseId);
    if (!prev) return;

    const priceChanges: string[] = [];
    if (prev.fullPrice !== next.fullPrice)
      priceChanges.push(`curso $${prev.fullPrice} → $${next.fullPrice}`);
    if (prev.modulePrice !== next.modulePrice)
      priceChanges.push(`módulo $${prev.modulePrice} → $${next.modulePrice}`);
    if (prev.lessonPrice !== next.lessonPrice)
      priceChanges.push(`clase $${prev.lessonPrice} → $${next.lessonPrice}`);

    const edits: string[] = [];
    if (prev.title !== next.title) edits.push(`título "${prev.title}" → "${next.title}"`);
    if (prev.subtitle !== next.subtitle) edits.push('subtítulo modificado');
    if (prev.active !== next.active)
      edits.push(next.active ? 'publicado en el catálogo' : 'ocultado del catálogo');

    setCourses((list) => list.map((c) => (c.id === courseId ? { ...c, ...next } : c)));

    if (priceChanges.length > 0)
      logAudit(adminEmail, 'Cambio de precio', `${next.title}: ${priceChanges.join(', ')}`);
    if (edits.length > 0)
      logAudit(adminEmail, 'Edición de producto', `${prev.title}: ${edits.join('; ')}`);
  };

  const handleCreateCourse = (data: CourseEditData & { level: CourseLevel; instructor: string }) => {
    const id = `course-${Date.now()}`;
    const base = courses[0];
    const newCourse: Course = {
      id,
      slug: data.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      title: data.title,
      subtitle: data.subtitle,
      level: data.level,
      instructor: data.instructor,
      instructorRole: 'Instructor Campus Trader',
      image: base.image,
      featured: false,
      active: data.active,
      fullPrice: data.fullPrice,
      modulePrice: data.modulePrice,
      lessonPrice: data.lessonPrice,
      totalModules: 0,
      totalLessons: 0,
      totalHours: '0 h',
      description: data.subtitle,
      outcomes: [],
      modules: []
    };
    setCourses((list) => [newCourse, ...list]);
    logAudit(
      adminEmail,
      'Alta de producto',
      `${data.title} (${data.level}) · curso $${data.fullPrice}, módulo $${data.modulePrice}, clase $${data.lessonPrice} · ${data.active ? 'publicado' : 'oculto'}`
    );
  };

  const handleUpdateCommissionRate = (rate: number) => {
    if (rate !== commissionRate)
      logAudit(adminEmail, 'Cambio de comisión', `Porcentaje de comisión ${commissionRate}% → ${rate}%`);
    setCommissionRate(rate);
  };

  const handleMarkCommissionPaid = (commissionId: string) => {
    const target = commissions.find((c) => c.id === commissionId);
    if (!target || target.status === 'Pagada') return;
    setCommissions((prev) =>
      prev.map((c) => (c.id === commissionId ? { ...c, status: 'Pagada' } : c))
    );
    logAudit(
      adminEmail,
      'Pago de comisión',
      `$${target.commissionAmount.toFixed(2)} a ${target.sellerName} por venta de "${target.productTitle}" (cliente: ${target.clientName})`
    );
  };

  const handleToggleSellerStatus = (sellerId: string) => {
    const target = sellers.find((sel) => sel.id === sellerId);
    if (!target) return;
    const approving = target.status !== 'Activo';
    setSellers((prev) =>
      prev.map((sel) =>
        sel.id === sellerId ? { ...sel, status: approving ? 'Activo' : 'En revisión' } : sel
      )
    );
    logAudit(
      adminEmail,
      approving ? 'Aprobación de vendedor' : 'Suspensión de vendedor',
      approving
        ? `${target.name} (${target.referralCode}) aprobado: En revisión → Activo`
        : `${target.name} (${target.referralCode}) devuelto a revisión: Activo → En revisión`
    );
  };

  // Portales con barra lateral propia
  if (screen === 'classroom') {
    const studentCerts = certificates.filter(
      (c) =>
        c.studentCedula === currentStudent.cedula ||
        currentStudent.id === INITIAL_STUDENTS[0].id
    );
    return (
      <StudentClassroomScreen
        student={currentStudent}
        courses={courses}
        certificates={studentCerts.length > 0 ? studentCerts : certificates}
        onToggleLessonComplete={handleToggleLessonComplete}
        onBuyCourse={quickBuyCourse}
        onBackToSite={() => navigateTo('home')}
        onLogout={() => {
          setActiveRole('guest');
          navigateTo('auth');
        }}
      />
    );
  }

  if (screen === 'seller') {
    return (
      <SellerDashboardScreen
        isAuthenticated={sellerAuthed}
        onAuthenticate={() => {
          setSellerAuthed(true);
          setActiveRole('seller');
          logAudit(primarySeller.email, 'Ingreso al panel', 'Ingreso al panel de vendedor');
        }}
        seller={primarySeller}
        courses={courses}
        leads={sellerLeads}
        sales={sales.filter(
          (s) => s.referralCode?.toUpperCase() === primarySeller.referralCode.toUpperCase()
        )}
        visits={visits.filter(
          (v) => v.referralCode?.toUpperCase() === primarySeller.referralCode.toUpperCase()
        )}
        commissions={commissions}
        commissionRate={commissionRate}
        onUpdateSellerProfile={(updated) =>
          setSellers((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
        }
        onBackToSite={() => navigateTo('home')}
        onLogout={() => {
          setSellerAuthed(false);
          setActiveRole('guest');
          navigateTo('home');
        }}
      />
    );
  }

  if (screen === 'admin') {
    return (
      <AdminDashboardScreen
        isAuthenticated={adminAuthed}
        onAuthenticate={(email) => {
          setAdminAuthed(true);
          setActiveRole('admin');
          setAdminEmail(email);
          logAudit(email, 'Ingreso al panel', 'Ingreso al panel de administrador');
        }}
        courses={courses}
        students={students}
        sellers={sellers}
        sales={sales}
        visits={visits}
        commissions={commissions}
        commissionRate={commissionRate}
        auditLog={auditLog}
        onUpdateCourse={handleUpdateCourse}
        onCreateCourse={handleCreateCourse}
        onUpdateCommissionRate={handleUpdateCommissionRate}
        onMarkCommissionPaid={handleMarkCommissionPaid}
        onToggleSellerStatus={handleToggleSellerStatus}
        onBackToSite={() => navigateTo('home')}
        onLogout={() => {
          setAdminAuthed(false);
          setActiveRole('guest');
          navigateTo('home');
        }}
      />
    );
  }

  const selectedCourse =
    courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  const activeCheckout: CheckoutSelection = checkoutSelection ?? {
    courseId: selectedCourse.id,
    scope: 'course',
    title: `${selectedCourse.title} — Curso completo`,
    subtitle: `${selectedCourse.totalModules} módulos · ${selectedCourse.totalLessons} clases grabadas`,
    price: selectedCourse.fullPrice
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      <PublicNavbar
        currentScreen={screen}
        onNavigate={navigateTo}
        onOpenAuth={openAuth}
      />

      <main className="flex-1">
        {screen === 'home' && (
          <PublicHomeScreen
            courses={courses}
            onNavigate={navigateTo}
            onSelectCourse={openCourseDetail}
            onOpenRegister={() => openAuth('register')}
          />
        )}

        {screen === 'catalog' && (
          <CourseCatalogScreen
            courses={courses}
            onViewDetail={openCourseDetail}
            onQuickBuyCourse={quickBuyCourse}
          />
        )}

        {screen === 'course-detail' && (
          <CourseDetailScreen
            course={selectedCourse}
            onBack={() => navigateTo('catalog')}
            onProceedCheckout={(selection) => {
              setCheckoutSelection(selection);
              navigateTo('checkout', selection.courseId);
            }}
          />
        )}

        {(screen === 'about' ||
          screen === 'newsletters' ||
          screen === 'news' ||
          screen === 'careers' ||
          screen === 'partner' ||
          screen === 'contact') && (
          <PublicInfoPages
            screen={screen}
            commissionRate={commissionRate}
            onNavigate={navigateTo}
            onOpenRegister={() => openAuth('register')}
          />
        )}

        {screen === 'auth' && (
          <AuthScreen
            initialTab={authTab}
            existingStudents={students}
            courses={courses}
            onRegisterStudent={handleRegisterStudent}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {screen === 'checkout' && (
          <CheckoutScreen
            selection={activeCheckout}
            student={currentStudent}
            onBack={() => navigateTo('course-detail')}
            onConfirmPayment={handleConfirmPayment}
            onGoToClassroom={() => navigateTo('classroom')}
          />
        )}
      </main>

      <PublicFooter onNavigate={navigateTo} />
    </div>
  );
}
