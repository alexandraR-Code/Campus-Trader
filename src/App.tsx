import { useState } from 'react';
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
  INITIAL_CERTIFICATES,
  INITIAL_COMMISSIONS,
  INITIAL_SALES,
  INITIAL_SELLER_LEADS,
  INITIAL_SELLER_PROFILES,
  INITIAL_STUDENTS
} from './data/mockUsers';
import {
  ActiveRole,
  CertificateRecord,
  CheckoutSelection,
  ClientLead,
  CommissionRecord,
  Course,
  PaymentMethod,
  SaleRecord,
  ScreenId,
  SellerProfile,
  StudentRecord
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

  const [selectedCourseId, setSelectedCourseId] = useState<string>(INITIAL_COURSES[0].id);
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection | null>(null);

  const currentStudent =
    students.find((s) => s.id === activeStudentId) ?? students[0];
  const primarySeller = sellers[0];

  const navigateTo = (next: ScreenId) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = (tab: 'login' | 'register') => {
    setAuthTab(tab);
    navigateTo('auth');
  };

  const openCourseDetail = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigateTo('course-detail');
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
    navigateTo('checkout');
  };

  const handleRegisterStudent = (data: {
    name: string;
    cedula: string;
    email: string;
    phone: string;
    referralCode?: string;
  }) => {
    const newId = `stu-${Date.now()}`;
    const newStudent: StudentRecord = {
      id: newId,
      name: data.name,
      cedula: data.cedula,
      email: data.email,
      phone: data.phone,
      referralCodeUsed: data.referralCode,
      accessCode: `CT-ALUM-${Math.floor(1000 + Math.random() * 9000)}`,
      purchasedCourseIds: [],
      purchasedModuleIds: [],
      completedLessonIds: [],
      joinedAt: '05 Dic 2026'
    };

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
      navigateTo('seller');
      return;
    }
    if (role === 'admin') {
      setAdminAuthed(true);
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

  const handleUpdateCoursePricing = (
    courseId: string,
    fullPrice: number,
    modulePrice: number,
    lessonPrice: number,
    active: boolean
  ) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, fullPrice, modulePrice, lessonPrice, active } : c
      )
    );
  };

  const handleMarkCommissionPaid = (commissionId: string) => {
    setCommissions((prev) =>
      prev.map((c) => (c.id === commissionId ? { ...c, status: 'Pagada' } : c))
    );
  };

  const handleToggleSellerStatus = (sellerId: string) => {
    setSellers((prev) =>
      prev.map((sel) =>
        sel.id === sellerId
          ? { ...sel, status: sel.status === 'Activo' ? 'En revisión' : 'Activo' }
          : sel
      )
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
        }}
        seller={primarySeller}
        leads={sellerLeads}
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
        onAuthenticate={() => {
          setAdminAuthed(true);
          setActiveRole('admin');
        }}
        courses={courses}
        students={students}
        sellers={sellers}
        sales={sales}
        commissions={commissions}
        commissionRate={commissionRate}
        onUpdateCoursePricing={handleUpdateCoursePricing}
        onUpdateCommissionRate={setCommissionRate}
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
              navigateTo('checkout');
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
