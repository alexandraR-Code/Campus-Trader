import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  FileText,
  GraduationCap,
  Lock,
  Plus,
  Eye,
  Receipt,
  X,
  RotateCcw,
  ScrollText,
  Percent,
  Users
} from 'lucide-react';
import {
  AuditAction,
  AuditEntry,
  CommissionRecord,
  Course,
  CourseEditData,
  CourseLevel,
  PaymentMethod,
  SaleRecord,
  SellerProfile,
  StudentRecord,
  VisitRecord
} from '../../types/campus';
import { exportReportCsv, exportReportPdf, ReportBreakdownRow, ReportData } from '../../utils/reportExport';
import { ClientPaymentHistory } from '../common/ClientPaymentHistory';
import { VisitorsReport } from '../common/VisitorsReport';
import { DataTable, TableColumn } from '../common/DataTable';
import { SidebarItem, SidebarLayout } from '../common/SidebarLayout';

interface AdminDashboardScreenProps {
  isAuthenticated: boolean;
  onAuthenticate: (email: string) => void;
  courses: Course[];
  students: StudentRecord[];
  sellers: SellerProfile[];
  sales: SaleRecord[];
  visits: VisitRecord[];
  commissions: CommissionRecord[];
  commissionRate: number;
  auditLog: readonly AuditEntry[];
  onUpdateCourse: (courseId: string, data: CourseEditData) => void;
  onCreateCourse: (data: CourseEditData & { level: CourseLevel; instructor: string }) => void;
  onUpdateCommissionRate: (newRate: number) => void;
  onMarkCommissionPaid: (commissionId: string) => void;
  onToggleSellerStatus: (sellerId: string) => void;
  onBackToSite: () => void;
  onLogout: () => void;
}

const MONTHS: Record<string, string> = {
  ene: '01', feb: '02', mar: '03', abr: '04', may: '05', jun: '06',
  jul: '07', ago: '08', sep: '09', oct: '10', nov: '11', dic: '12'
};

/** Convierte "05 Dic 2026" a "2026-12-05" para poder comparar con <input type="date">. */
const toIsoDate = (label: string): string => {
  const [d, m, y] = label.trim().split(/\s+/);
  const month = MONTHS[(m ?? '').toLowerCase().slice(0, 3)];
  if (!d || !month || !y) return '';
  return `${y}-${month}-${d.padStart(2, '0')}`;
};

const normalize = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

type AdminSection = 'reportes' | 'productos' | 'alumnos' | 'vendedores' | 'comisiones' | 'ventas' | 'visitantes' | 'auditoria';

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  isAuthenticated,
  onAuthenticate,
  courses,
  students,
  sellers,
  sales,
  visits,
  commissions,
  commissionRate,
  auditLog,
  onUpdateCourse,
  onCreateCourse,
  onUpdateCommissionRate,
  onMarkCommissionPaid,
  onToggleSellerStatus,
  onBackToSite,
  onLogout
}) => {
  const [adminUser, setAdminUser] = useState('direccion@campustrader.edu');
  const [adminPass, setAdminPass] = useState('••••••••');
  const [section, setSection] = useState<AdminSection>('reportes');

  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [studentSearch, setStudentSearch] = useState('');
  const [studentCourse, setStudentCourse] = useState('todos');
  const [studentInterest, setStudentInterest] = useState('todos');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [reportCourse, setReportCourse] = useState('todos');
  const [reportMethod, setReportMethod] = useState<'todos' | PaymentMethod>('todos');
  const [salesFrom, setSalesFrom] = useState('');
  const [salesTo, setSalesTo] = useState('');
  const [salesCourse, setSalesCourse] = useState('todos');
  const [salesMethod, setSalesMethod] = useState<'todos' | PaymentMethod>('todos');
  const [salesSeller, setSalesSeller] = useState('todos');
  const [historyStudent, setHistoryStudent] = useState<StudentRecord | null>(null);
  const [selectedSale, setSelectedSale] = useState<SaleRecord | null>(null);
  const [auditFilter, setAuditFilter] = useState<'todas' | AuditAction>('todas');
  const emptyNewCourse = {
    title: '',
    subtitle: '',
    level: 'Inicial' as CourseLevel,
    instructor: '',
    fullPrice: 100,
    modulePrice: 30,
    lessonPrice: 5,
    active: false
  };
  const [showNewCourse, setShowNewCourse] = useState(false);
  const [newCourse, setNewCourse] = useState(emptyNewCourse);
  const [priceDraft, setPriceDraft] = useState({
    title: '',
    subtitle: '',
    fullPrice: 0,
    modulePrice: 0,
    lessonPrice: 0,
    active: true
  });

  const [rateDraft, setRateDraft] = useState<number>(commissionRate);
  const [rateSaved, setRateSaved] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 @lg:p-8 space-y-6">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6B7280] hover:text-[#0B1F3A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            <span>Volver al sitio público</span>
          </button>

          <div>
            <p className="text-xs font-semibold text-[#047857] mb-1">Dirección General</p>
            <h1 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Acceso al Panel del Administrador
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">
              Control de productos, precios, estudiantes, vendedores y liquidación de comisiones.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAuthenticate(adminUser.trim());
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Correo administrativo
              </label>
              <input
                type="email"
                required
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#132F54] transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
              <span>Entrar como administrador</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const reportCourseTitle =
    reportCourse === 'todos' ? '' : courses.find((c) => c.id === reportCourse)?.title ?? '';
  const inRange = (label: string) => {
    const iso = toIsoDate(label);
    if (!iso) return true;
    return (!dateFrom || iso >= dateFrom) && (!dateTo || iso <= dateTo);
  };
  // Los reportes cuentan solo ventas cobradas (no pendientes ni reembolsadas).
  const filteredSales = sales.filter(
    (s) =>
      s.status === 'Pagado' &&
      inRange(s.date) &&
      (reportCourse === 'todos' || s.courseTitle === reportCourseTitle) &&
      (reportMethod === 'todos' || s.paymentMethod === reportMethod)
  );
  // Las comisiones no tienen método de pago: se filtran por fecha y curso.
  const filteredCommissions = commissions.filter(
    (c) =>
      inRange(c.date) &&
      (reportCourse === 'todos' || c.productTitle.startsWith(reportCourseTitle))
  );
  const reportFiltersActive =
    !!dateFrom || !!dateTo || reportCourse !== 'todos' || reportMethod !== 'todos';
  const clearReportFilters = () => {
    setDateFrom('');
    setDateTo('');
    setReportCourse('todos');
    setReportMethod('todos');
  };

  const methodLabels: Record<PaymentMethod, string> = {
    paypal: 'PayPal',
    payphone: 'PayPhone',
    transferencia: 'Transferencia'
  };
  const groupSales = (keyOf: (s: SaleRecord) => string): ReportBreakdownRow[] => {
    const map = new Map<string, ReportBreakdownRow>();
    filteredSales.forEach((s) => {
      const label = keyOf(s);
      const row = map.get(label) ?? { label, count: 0, amount: 0 };
      row.count += 1;
      row.amount += s.amount;
      map.set(label, row);
    });
    return [...map.values()].sort((a, b) => b.amount - a.amount);
  };
  const salesByCourse = groupSales((s) => s.courseTitle);
  const salesByMethod = groupSales((s) => methodLabels[s.paymentMethod] ?? s.paymentMethod);
  const MONTH_NAMES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const salesByMonth = (() => {
    const map = new Map<string, { label: string; count: number; amount: number }>();
    filteredSales.forEach((s) => {
      const iso = toIsoDate(s.date);
      if (!iso) return;
      const key = iso.slice(0, 7);
      const row =
        map.get(key) ??
        { label: `${MONTH_NAMES[Number(key.slice(5)) - 1]} ${key.slice(2, 4)}`, count: 0, amount: 0 };
      row.count += 1;
      row.amount += s.amount;
      map.set(key, row);
    });
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v);
  })();
  const maxMonthAmount = Math.max(1, ...salesByMonth.map((m) => m.amount));
  const DONUT_COLORS = ['#0B1F3A', '#047857', '#F5B700', '#B45309', '#6B7280'];
  const totalSalesAmount = filteredSales.reduce((acc, s) => acc + s.amount, 0);
  const averageTicket = filteredSales.length ? totalSalesAmount / filteredSales.length : 0;

  const filtersLabel = reportFiltersActive
    ? [
        dateFrom && `desde ${dateFrom}`,
        dateTo && `hasta ${dateTo}`,
        reportCourse !== 'todos' && `curso: ${reportCourseTitle}`,
        reportMethod !== 'todos' && `método: ${methodLabels[reportMethod]}`
      ]
        .filter(Boolean)
        .join(' · ')
    : 'Sin filtros (todas las ventas)';

  const buildReport = (): ReportData => ({
    generatedAt: new Date().toLocaleString('es-EC'),
    filtersLabel,
    totals: {
      salesAmount: totalSalesAmount,
      salesCount: filteredSales.length,
      averageTicket,
      commissionsPaid: totalCommissionsPaid,
      commissionsPending: totalCommissionsPending
    },
    byCourse: salesByCourse,
    byMethod: salesByMethod,
    byMonth: salesByMonth,
    sales: filteredSales.map((s) => ({
      date: s.date,
      student: s.studentName,
      product: s.courseTitle,
      scope: s.scopeLabel,
      method: methodLabels[s.paymentMethod] ?? s.paymentMethod,
      accessCode: s.accessCode,
      amount: s.amount
    }))
  });

  const sellerOfSale = (sale: SaleRecord) =>
    sale.referralCode
      ? sellers.find((sel) => sel.referralCode.toUpperCase() === sale.referralCode!.toUpperCase())
      : undefined;
  const salesCourseTitle =
    salesCourse === 'todos' ? '' : courses.find((c) => c.id === salesCourse)?.title ?? '';
  const salesFiltered = sales.filter((sale) => {
    const iso = toIsoDate(sale.date);
    const inDates = !iso || ((!salesFrom || iso >= salesFrom) && (!salesTo || iso <= salesTo));
    const seller = sellerOfSale(sale);
    const matchesSeller =
      salesSeller === 'todos' ||
      (salesSeller === 'directa' ? !sale.referralCode : seller?.id === salesSeller);
    return (
      inDates &&
      (salesCourse === 'todos' || sale.courseTitle === salesCourseTitle) &&
      (salesMethod === 'todos' || sale.paymentMethod === salesMethod) &&
      matchesSeller
    );
  });
  const salesTotal = salesFiltered
    .filter((sale) => sale.status === 'Pagado')
    .reduce((acc, sale) => acc + sale.amount, 0);
  const salesPaidCount = salesFiltered.filter((sale) => sale.status === 'Pagado').length;
  const salesFiltersActive =
    !!salesFrom || !!salesTo || salesCourse !== 'todos' || salesMethod !== 'todos' || salesSeller !== 'todos';
  const clearSalesFilters = () => {
    setSalesFrom('');
    setSalesTo('');
    setSalesCourse('todos');
    setSalesMethod('todos');
    setSalesSeller('todos');
  };

  const salesListColumns: TableColumn<SaleRecord>[] = [
    {
      key: 'date',
      header: 'Fecha',
      render: (row) => <span className="tabular-nums text-[#6B7280] whitespace-nowrap">{row.date}</span>
    },
    {
      key: 'student',
      header: 'Alumno',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.studentName}</span>
    },
    { key: 'course', header: 'Curso', render: (row) => <span>{row.courseTitle}</span> },
    {
      key: 'scope',
      header: 'Alcance',
      render: (row) => <span className="text-[#6B7280] whitespace-nowrap">{row.scopeLabel}</span>
    },
    {
      key: 'method',
      header: 'Método',
      render: (row) => <span className="text-[#6B7280]">{methodLabels[row.paymentMethod]}</span>
    },
    {
      key: 'code',
      header: 'Código acceso',
      render: (row) => <span className="tabular-nums text-xs font-medium">{row.accessCode}</span>
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row) => (
        <span
          className={`text-xs font-semibold ${
            row.status === 'Pagado'
              ? 'text-[#047857]'
              : row.status === 'Pendiente'
                ? 'text-[#B45309]'
                : 'text-[#6B7280]'
          }`}
        >
          {row.status}
        </span>
      )
    },
    {
      key: 'seller',
      header: 'Vendedor',
      render: (row) => {
        const seller = sellerOfSale(row);
        return seller ? (
          <span className="text-[#0B1F3A]">{seller.name}</span>
        ) : (
          <span className="text-[#6B7280]">{row.referralCode ? row.referralCode : 'Venta directa'}</span>
        );
      }
    },
    {
      key: 'amount',
      header: 'Monto',
      align: 'right',
      render: (row) => <span className="font-semibold text-[#0B1F3A]">${row.amount.toFixed(2)}</span>
    }
  ];

  const query = normalize(studentSearch.trim());
  const filteredStudents = students.filter((st) => {
    const matchesText =
      !query ||
      normalize(st.name).includes(query) ||
      normalize(st.email).includes(query) ||
      st.cedula.includes(studentSearch.trim());
    const course = courses.find((c) => c.id === studentCourse);
    const matchesCourse =
      studentCourse === 'todos' ||
      st.purchasedCourseIds.includes(studentCourse) ||
      (!!course && course.modules.some((m) => st.purchasedModuleIds.includes(m.id)));
    const matchesInterest = studentInterest === 'todos' || st.interestCourseId === studentInterest;
    return matchesText && matchesCourse && matchesInterest;
  });
  const studentFiltersActive =
    !!studentSearch || studentCourse !== 'todos' || studentInterest !== 'todos';

  const totalCommissionsPaid = filteredCommissions
    .filter((c) => c.status === 'Pagada')
    .reduce((acc, c) => acc + c.commissionAmount, 0);
  const totalCommissionsPending = filteredCommissions
    .filter((c) => c.status === 'Pendiente')
    .reduce((acc, c) => acc + c.commissionAmount, 0);

  const sidebarItems: SidebarItem[] = [
    { id: 'reportes', label: 'Estadísticas de ventas', icon: <BarChart3 className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'productos', label: 'Productos y precios', icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'alumnos', label: 'Alumnos', icon: <GraduationCap className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'vendedores', label: 'Vendedores', icon: <Users className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'comisiones', label: 'Comisiones', icon: <DollarSign className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'ventas', label: 'Ventas', icon: <Receipt className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'visitantes', label: 'Visitantes', icon: <Eye className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'auditoria', label: 'Auditoría', icon: <ScrollText className="w-4 h-4" strokeWidth={1.75} /> }
  ];

  const auditActions: AuditAction[] = [
    'Cambio de precio',
    'Alta de producto',
    'Edición de producto',
    'Aprobación de vendedor',
    'Suspensión de vendedor',
    'Pago de comisión',
    'Cambio de comisión',
    'Ingreso al panel'
  ];
  const visibleAudit =
    auditFilter === 'todas' ? auditLog : auditLog.filter((a) => a.action === auditFilter);

  const auditColumns: TableColumn<AuditEntry>[] = [
    {
      key: 'when',
      header: 'Fecha y hora',
      render: (row) => (
        <span className="tabular-nums text-[#6B7280] whitespace-nowrap">
          {new Date(row.timestamp).toLocaleString('es-EC', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })}
        </span>
      )
    },
    {
      key: 'actor',
      header: 'Usuario',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.actor}</span>
    },
    {
      key: 'action',
      header: 'Acción',
      render: (row) => (
        <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-xs font-semibold text-[#0B1F3A] whitespace-nowrap">
          {row.action}
        </span>
      )
    },
    {
      key: 'detail',
      header: 'Detalle',
      render: (row) => <span className="text-[#1F2937]">{row.detail}</span>
    }
  ];

  const saleColumns: TableColumn<SaleRecord>[] = [
    {
      key: 'date',
      header: 'Fecha',
      render: (row) => <span className="tabular-nums text-[#6B7280]">{row.date}</span>
    },
    {
      key: 'student',
      header: 'Alumno',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.studentName}</span>
    },
    {
      key: 'course',
      header: 'Producto',
      render: (row) => (
        <div>
          <p className="font-medium text-[#1F2937]">{row.courseTitle}</p>
          <p className="text-xs text-[#6B7280]">{row.scopeLabel}</p>
        </div>
      )
    },
    {
      key: 'method',
      header: 'Método',
      render: (row) => <span className="capitalize text-[#6B7280]">{row.paymentMethod}</span>
    },
    {
      key: 'code',
      header: 'Código acceso',
      render: (row) => <span className="tabular-nums text-xs font-medium">{row.accessCode}</span>
    },
    {
      key: 'amount',
      header: 'Monto',
      align: 'right',
      render: (row) => <span className="font-semibold text-[#0B1F3A]">${row.amount.toFixed(2)}</span>
    }
  ];

  const studentColumns: TableColumn<StudentRecord>[] = [
    {
      key: 'name',
      header: 'Estudiante',
      render: (row) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.name}</p>
          <p className="text-xs text-[#6B7280]">{row.email}</p>
        </div>
      )
    },
    {
      key: 'cedula',
      header: 'Cédula',
      render: (row) => <span className="tabular-nums">{row.cedula}</span>
    },
    {
      key: 'phone',
      header: 'Teléfono',
      render: (row) => <span className="tabular-nums text-[#6B7280]">{row.phone}</span>
    },
    {
      key: 'interest',
      header: 'Curso de interés',
      render: (row) => {
        const course = courses.find((c) => c.id === row.interestCourseId);
        return course ? (
          <div>
            <p className="font-medium text-[#0B1F3A]">{course.title}</p>
            <p className="text-xs text-[#6B7280]">
              {row.interestSource === 'registro' ? 'Elegido al registrarse' : 'El que más vio'}
            </p>
          </div>
        ) : (
          <span className="text-[#6B7280]">—</span>
        );
      }
    },
    {
      key: 'courses',
      header: 'Cursos activos',
      align: 'right',
      render: (row) => <span className="font-semibold">{row.purchasedCourseIds.length}</span>
    },
    {
      key: 'code',
      header: 'Código único',
      render: (row) => <span className="tabular-nums text-[#047857] font-medium">{row.accessCode}</span>
    }
  ];

  const sellerColumns: TableColumn<SellerProfile>[] = [
    {
      key: 'name',
      header: 'Vendedor',
      render: (row) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.name}</p>
          <p className="text-xs text-[#6B7280]">{row.email}</p>
        </div>
      )
    },
    {
      key: 'ref',
      header: 'Código referido',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.referralCode}</span>
    },
    {
      key: 'bank',
      header: 'Cuenta bancaria',
      render: (row) => (
        <span className="text-xs text-[#6B7280]">
          {row.bankName} · {row.accountNumber}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row) => (
        <span
          className={`text-xs font-semibold ${
            row.status === 'Activo' ? 'text-[#047857]' : 'text-[#B45309]'
          }`}
        >
          {row.status}
        </span>
      )
    },
    {
      key: 'action',
      header: 'Gestión',
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => onToggleSellerStatus(row.id)}
          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
        >
          {row.status === 'Activo' ? 'Poner en revisión' : 'Activar'}
        </button>
      )
    }
  ];

  const commissionColumns: TableColumn<CommissionRecord>[] = [
    {
      key: 'seller',
      header: 'Vendedor',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.sellerName}</span>
    },
    {
      key: 'client',
      header: 'Cliente',
      render: (row) => <span>{row.clientName}</span>
    },
    {
      key: 'product',
      header: 'Producto',
      render: (row) => <span className="text-[#6B7280]">{row.productTitle}</span>
    },
    {
      key: 'amount',
      header: 'Comisión',
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-[#0B1F3A]">${row.commissionAmount.toFixed(2)}</span>
      )
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row) =>
        row.status === 'Pagada' ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
            <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
            <span>Pagada</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
            <Clock className="w-4 h-4" strokeWidth={1.75} />
            <span>Pendiente</span>
          </span>
        )
    },
    {
      key: 'pay',
      header: 'Liquidación',
      align: 'right',
      render: (row) =>
        row.status === 'Pendiente' ? (
          <button
            type="button"
            onClick={() => onMarkCommissionPaid(row.id)}
            className="px-3 py-1.5 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] cursor-pointer"
          >
            Marcar pagada
          </button>
        ) : (
          <span className="text-xs text-[#6B7280]">Liquidada</span>
        )
    }
  ];

  return (
    <SidebarLayout
      portalLabel="Panel del Administrador · Dirección"
      userName="Dirección Campus Trader"
      userMeta="Control de Academia"
      items={sidebarItems}
      activeId={section}
      onSelect={(id) => setSection(id as AdminSection)}
      onBackToSite={onBackToSite}
      onLogout={onLogout}
      headerAction={
        <div className="text-right">
          <p className="text-xs text-[#6B7280]">Comisión partners</p>
          <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
            {commissionRate}%
          </p>
        </div>
      }
    >
      {section === 'reportes' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Desde</label>
              <input
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(e) => setDateFrom(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Hasta</label>
              <input
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(e) => setDateTo(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Curso</label>
              <select
                value={reportCourse}
                onChange={(e) => setReportCourse(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos los cursos</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Método de pago</label>
              <select
                value={reportMethod}
                onChange={(e) => setReportMethod(e.target.value as 'todos' | PaymentMethod)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos</option>
                <option value="paypal">PayPal</option>
                <option value="payphone">PayPhone</option>
                <option value="transferencia">Transferencia</option>
              </select>
            </div>
            <button
              type="button"
              onClick={clearReportFilters}
              disabled={!reportFiltersActive}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Limpiar filtros</span>
            </button>
            {reportFiltersActive && (
              <p className="text-xs text-[#6B7280] basis-full">
                Totales calculados con los filtros aplicados. Las comisiones se filtran solo por fecha y curso.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">Estadísticas de ventas</h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => exportReportCsv(buildReport())}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-medium hover:bg-[#132F54] cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
                <span>Exportar CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!exportReportPdf(buildReport()))
                    alert('El navegador bloqueó la ventana emergente. Permítela para exportar a PDF.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-medium hover:bg-[#132F54] cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
                <span>Exportar PDF</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 @3xl:grid-cols-4 gap-4">
            {[
              { label: 'Ventas totales', value: `$${totalSalesAmount.toFixed(2)}`, icon: <DollarSign className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#0B1F3A]/10 text-[#0B1F3A]' },
              { label: 'Ventas confirmadas', value: String(filteredSales.length), icon: <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#047857]/10 text-[#047857]' },
              { label: 'Ticket promedio', value: `$${averageTicket.toFixed(2)}`, icon: <Receipt className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#F5B700]/20 text-[#92400E]' },
              { label: 'Comisiones pendientes', value: `$${totalCommissionsPending.toFixed(2)}`, icon: <Clock className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#B45309]/10 text-[#B45309]' }
            ].map((kpi) => (
              <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
                <span className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${kpi.tone}`}>
                  {kpi.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#6B7280]">{kpi.label}</p>
                  <p className="font-display text-xl font-bold text-[#0B1F3A] mt-0.5 tabular-nums truncate">
                    {kpi.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-4">
            <div className="@4xl:col-span-8 bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
              <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Evolución de ventas por mes</h3>
              <p className="text-xs text-[#6B7280] mb-2">Monto cobrado en cada mes</p>
              {salesByMonth.length === 0 ? (
                <p className="text-xs text-[#6B7280] py-10 text-center">Sin ventas para estos filtros.</p>
              ) : (
                <div className="flex items-end gap-3 h-56 pt-4 border-b border-slate-200">
                  {salesByMonth.map((m) => (
                    <div key={m.label} className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
                      <span className="text-[11px] font-semibold text-[#0B1F3A] tabular-nums mb-1">
                        ${m.amount.toFixed(0)}
                      </span>
                      <div
                        className="w-full max-w-[64px] rounded-t bg-[#047857]"
                        style={{ height: `${Math.max(4, (m.amount / maxMonthAmount) * 80)}%` }}
                        title={`${m.label}: ${m.count} ventas · $${m.amount.toFixed(2)}`}
                      />
                    </div>
                  ))}
                </div>
              )}
              {salesByMonth.length > 0 && (
                <div className="flex gap-3 pt-1.5">
                  {salesByMonth.map((m) => (
                    <span key={m.label} className="flex-1 text-center text-[11px] text-[#6B7280]">
                      {m.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="@4xl:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Ventas por método de pago</h3>
              <p className="text-xs text-[#6B7280] mb-4">Participación sobre el total</p>
              {salesByMethod.length === 0 || totalSalesAmount === 0 ? (
                <p className="text-xs text-[#6B7280] py-10 text-center">Sin ventas para estos filtros.</p>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-36 h-36">
                    <svg viewBox="0 0 42 42" className="w-full h-full -rotate-90" role="img" aria-label="Ventas por método de pago">
                      <circle cx="21" cy="21" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="6" />
                      {(() => {
                        let offset = 0;
                        return salesByMethod.map((row, i) => {
                          const pct = (row.amount / totalSalesAmount) * 100;
                          const el = (
                            <circle
                              key={row.label}
                              cx="21"
                              cy="21"
                              r="15.915"
                              fill="none"
                              stroke={DONUT_COLORS[i % DONUT_COLORS.length]}
                              strokeWidth="6"
                              strokeDasharray={`${pct} ${100 - pct}`}
                              strokeDashoffset={-offset}
                            />
                          );
                          offset += pct;
                          return el;
                        });
                      })()}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-lg font-bold text-[#0B1F3A] tabular-nums">
                        {filteredSales.length}
                      </span>
                      <span className="text-[10px] text-[#6B7280]">ventas</span>
                    </div>
                  </div>
                  <ul className="w-full space-y-2 text-xs">
                    {salesByMethod.map((row, i) => (
                      <li key={row.label} className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }}
                        />
                        <span className="text-[#1F2937] flex-1">
                          {row.label} <span className="text-[#6B7280]">({row.count})</span>
                        </span>
                        <span className="font-semibold text-[#0B1F3A] tabular-nums">${row.amount.toFixed(2)}</span>
                        <span className="text-[#6B7280] tabular-nums w-9 text-right">
                          {((row.amount / totalSalesAmount) * 100).toFixed(0)}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-4">
            <div className="@4xl:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Ventas por curso</h3>
                <p className="text-xs text-[#6B7280]">Ordenadas de mayor a menor monto</p>
              </div>
              {salesByCourse.length === 0 ? (
                <p className="text-xs text-[#6B7280] py-6 text-center">Sin ventas para estos filtros.</p>
              ) : (
                salesByCourse.map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between gap-3 text-xs mb-1">
                      <span className="text-[#1F2937] truncate">
                        {row.label} <span className="text-[#6B7280]">({row.count})</span>
                      </span>
                      <span className="font-semibold text-[#0B1F3A] tabular-nums shrink-0">
                        ${row.amount.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#047857]"
                        style={{ width: `${totalSalesAmount ? (row.amount / totalSalesAmount) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="@4xl:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Comisiones</h3>
                <p className="text-xs text-[#6B7280]">Pendientes vs pagadas</p>
              </div>
              {(() => {
                const total = totalCommissionsPaid + totalCommissionsPending;
                const paidPct = total ? (totalCommissionsPaid / total) * 100 : 0;
                return (
                  <>
                    <p className="font-display text-3xl font-bold text-[#0B1F3A] tabular-nums">
                      {paidPct.toFixed(0)}%
                      <span className="text-xs font-normal text-[#6B7280] ml-2">liquidado</span>
                    </p>
                    <div className="h-3 rounded-full bg-[#B45309]/25 overflow-hidden">
                      <div className="h-full bg-[#047857]" style={{ width: `${paidPct}%` }} />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[#047857] font-semibold">Pagadas ${totalCommissionsPaid.toFixed(2)}</span>
                      <span className="text-[#B45309] font-semibold">Pendientes ${totalCommissionsPending.toFixed(2)}</span>
                    </div>
                    {!total && <p className="text-xs text-[#6B7280]">Sin comisiones en este rango.</p>}
                  </>
                );
              })()}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
              Detalle de ventas
            </h2>
            <DataTable
              columns={saleColumns}
              data={filteredSales}
              keyExtractor={(row) => row.id}
              emptyTitle="Sin ventas para estos filtros"
              emptyDescription="Ajusta el rango de fechas, el curso o el método de pago."
            />
          </div>
        </div>
      )}

      {section === 'productos' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Gestión de cursos, módulos y precios
            </h2>
            <p className="text-sm text-[#6B7280]">
              Edita tarifas por curso completo, módulo individual o clase suelta; los cambios se reflejan en el catálogo público.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowNewCourse((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-medium hover:bg-[#132F54] cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#F5B700]" strokeWidth={1.75} />
              <span>Nuevo producto</span>
            </button>
          </div>

          {showNewCourse && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onCreateCourse({
                  ...newCourse,
                  title: newCourse.title.trim(),
                  subtitle: newCourse.subtitle.trim(),
                  instructor: newCourse.instructor.trim()
                });
                setNewCourse(emptyNewCourse);
                setShowNewCourse(false);
              }}
              className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 @lg:grid-cols-2 gap-4"
            >
              <div className="@lg:col-span-2">
                <label className="block text-xs text-[#6B7280] mb-1">Título</label>
                <input
                  required
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-slate-200 text-sm"
                />
              </div>
              <div className="@lg:col-span-2">
                <label className="block text-xs text-[#6B7280] mb-1">Descripción corta</label>
                <input
                  required
                  value={newCourse.subtitle}
                  onChange={(e) => setNewCourse({ ...newCourse, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Instructor</label>
                <input
                  required
                  value={newCourse.instructor}
                  onChange={(e) => setNewCourse({ ...newCourse, instructor: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#6B7280] mb-1">Nivel</label>
                <select
                  value={newCourse.level}
                  onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value as CourseLevel })}
                  className="w-full px-3 py-2 rounded border border-slate-200 text-sm bg-white"
                >
                  {(['Inicial', 'Intermedio', 'Avanzado', 'Ejecutivo'] as CourseLevel[]).map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap items-end gap-3 @lg:col-span-2">
                {(
                  [
                    ['fullPrice', 'Curso ($)'],
                    ['modulePrice', 'Módulo ($)'],
                    ['lessonPrice', 'Clase ($)']
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs text-[#6B7280] mb-1">{label}</label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={newCourse[key]}
                      onChange={(e) => setNewCourse({ ...newCourse, [key]: Number(e.target.value) })}
                      className="w-24 px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums"
                    />
                  </div>
                ))}
                <label className="inline-flex items-center gap-1.5 text-xs text-[#1F2937] pb-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newCourse.active}
                    onChange={(e) => setNewCourse({ ...newCourse, active: e.target.checked })}
                  />
                  <span>Publicar de inmediato</span>
                </label>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] cursor-pointer"
                >
                  Crear producto
                </button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {courses.map((course) => {
              const isEditing = editingCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-col @lg:flex-row @lg:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#6B7280]">
                        Nivel {course.level} · {course.totalModules} módulos · {course.totalLessons} clases
                      </p>
                      {isEditing ? (
                        <div className="space-y-2 mt-1">
                          <input
                            type="text"
                            value={priceDraft.title}
                            onChange={(e) => setPriceDraft({ ...priceDraft, title: e.target.value })}
                            aria-label="Título del producto"
                            className="w-full @lg:w-80 px-2.5 py-1.5 rounded border border-slate-200 text-sm font-semibold"
                          />
                          <input
                            type="text"
                            value={priceDraft.subtitle}
                            onChange={(e) => setPriceDraft({ ...priceDraft, subtitle: e.target.value })}
                            aria-label="Subtítulo del producto"
                            className="w-full @lg:w-80 px-2.5 py-1.5 rounded border border-slate-200 text-xs"
                          />
                        </div>
                      ) : (
                        <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                          {course.title}
                        </h3>
                      )}
                    </div>

                    {!isEditing ? (
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="tabular-nums">
                          <span className="text-xs text-[#6B7280] block">Curso</span>
                          <span className="font-semibold text-[#0B1F3A]">${course.fullPrice}</span>
                        </div>
                        <div className="tabular-nums">
                          <span className="text-xs text-[#6B7280] block">Módulo</span>
                          <span className="font-semibold text-[#1F2937]">${course.modulePrice}</span>
                        </div>
                        <div className="tabular-nums">
                          <span className="text-xs text-[#6B7280] block">Clase</span>
                          <span className="font-semibold text-[#1F2937]">${course.lessonPrice}</span>
                        </div>
                        <span
                          className={`text-xs font-semibold ${
                            course.active ? 'text-[#047857]' : 'text-[#DC2626]'
                          }`}
                        >
                          {course.active ? 'Publicado' : 'Oculto'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCourseId(course.id);
                            setPriceDraft({
                              title: course.title,
                              subtitle: course.subtitle,
                              fullPrice: course.fullPrice,
                              modulePrice: course.modulePrice,
                              lessonPrice: course.lessonPrice,
                              active: course.active
                            });
                          }}
                          className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
                        >
                          Editar producto
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-end gap-3">
                        <div>
                          <label className="block text-xs text-[#6B7280] mb-1">Curso ($)</label>
                          <input
                            type="number"
                            min={10}
                            value={priceDraft.fullPrice}
                            onChange={(e) =>
                              setPriceDraft({ ...priceDraft, fullPrice: Number(e.target.value) })
                            }
                            className="w-24 px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#6B7280] mb-1">Módulo ($)</label>
                          <input
                            type="number"
                            min={5}
                            value={priceDraft.modulePrice}
                            onChange={(e) =>
                              setPriceDraft({ ...priceDraft, modulePrice: Number(e.target.value) })
                            }
                            className="w-24 px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#6B7280] mb-1">Clase ($)</label>
                          <input
                            type="number"
                            min={1}
                            value={priceDraft.lessonPrice}
                            onChange={(e) =>
                              setPriceDraft({ ...priceDraft, lessonPrice: Number(e.target.value) })
                            }
                            className="w-20 px-2.5 py-1.5 rounded border border-slate-200 text-sm tabular-nums"
                          />
                        </div>
                        <label className="inline-flex items-center gap-1.5 text-xs text-[#1F2937] pb-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={priceDraft.active}
                            onChange={(e) =>
                              setPriceDraft({ ...priceDraft, active: e.target.checked })
                            }
                          />
                          <span>Publicado</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (!priceDraft.title.trim()) return;
                            onUpdateCourse(course.id, {
                              ...priceDraft,
                              title: priceDraft.title.trim(),
                              subtitle: priceDraft.subtitle.trim()
                            });
                            setEditingCourseId(null);
                          }}
                          className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] cursor-pointer"
                        >
                          Guardar
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCourseId(null)}
                          className="px-3 py-2 rounded-lg border border-slate-200 text-xs text-[#6B7280] hover:bg-slate-50 cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {section === 'alumnos' && (
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Registro de alumnos ({filteredStudents.length}
              {studentFiltersActive ? ` de ${students.length}` : ''})
            </h2>
            <p className="text-sm text-[#6B7280]">
              Cuentas verificadas por documento de identidad y accesos habilitados.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs text-[#6B7280] mb-1">Buscar</label>
              <input
                type="search"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Nombre, cédula o correo"
                className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Curso comprado</label>
              <select
                value={studentCourse}
                onChange={(e) => setStudentCourse(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos los cursos</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Curso de interés</label>
              <select
                value={studentInterest}
                onChange={(e) => setStudentInterest(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos los cursos</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                setStudentSearch('');
                setStudentCourse('todos');
                setStudentInterest('todos');
              }}
              disabled={!studentFiltersActive}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Limpiar filtros</span>
            </button>
          </div>
          <p className="text-xs text-[#6B7280]">
            Haz clic en un alumno para ver su historial de compras y pagos.
          </p>
          <DataTable
            columns={studentColumns}
            data={filteredStudents}
            keyExtractor={(row) => row.id}
            onRowClick={setHistoryStudent}
            emptyTitle="Ningún alumno coincide"
            emptyDescription="Prueba con otro nombre, cédula, correo o curso."
          />
        </div>
      )}

      {section === 'vendedores' && (
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Red de vendedores autorizados ({sellers.length})
            </h2>
            <p className="text-sm text-[#6B7280]">
              Gestión de socios comerciales, códigos de referido y cuentas de pago.
            </p>
          </div>
          <DataTable
            columns={sellerColumns}
            data={sellers}
            keyExtractor={(row) => row.id}
          />
        </div>
      )}

      {section === 'comisiones' && (
        <div className="space-y-6">
          {/* Configuración de porcentaje de comisión */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-3xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] text-[#F5B700] flex items-center justify-center shrink-0">
                <Percent className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Configuración del porcentaje de comisión
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Define el porcentaje aplicado automáticamente a las nuevas ventas referidas por vendedores.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateCommissionRate(rateDraft);
                setRateSaved(true);
                setTimeout(() => setRateSaved(false), 2000);
              }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={rateDraft}
                  onChange={(e) => setRateDraft(Number(e.target.value))}
                  className="w-24 px-3.5 py-2 rounded-lg border border-slate-200 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
                <span className="text-sm font-medium text-[#6B7280]">% sobre venta neta</span>
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] cursor-pointer"
              >
                Actualizar porcentaje
              </button>
              {rateSaved && (
                <span className="text-xs font-medium text-[#047857]">
                  Porcentaje guardado ({commissionRate}%)
                </span>
              )}
            </form>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
              Comisiones por pagar y liquidadas
            </h2>
            <DataTable
              columns={commissionColumns}
              data={commissions}
              keyExtractor={(row) => row.id}
            />
          </div>
        </div>
      )}

      {section === 'ventas' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Ventas ({salesFiltered.length}
              {salesFiltersActive ? ` de ${sales.length}` : ''})
            </h2>
            <p className="text-sm text-[#6B7280]">
              Lista completa de compras. Haz clic en una venta para ver su detalle.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Desde</label>
              <input
                type="date"
                value={salesFrom}
                max={salesTo || undefined}
                onChange={(e) => setSalesFrom(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Hasta</label>
              <input
                type="date"
                value={salesTo}
                min={salesFrom || undefined}
                onChange={(e) => setSalesTo(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Curso</label>
              <select
                value={salesCourse}
                onChange={(e) => setSalesCourse(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos los cursos</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Método de pago</label>
              <select
                value={salesMethod}
                onChange={(e) => setSalesMethod(e.target.value as 'todos' | PaymentMethod)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos</option>
                <option value="paypal">PayPal</option>
                <option value="payphone">PayPhone</option>
                <option value="transferencia">Transferencia</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#6B7280] mb-1">Vendedor</label>
              <select
                value={salesSeller}
                onChange={(e) => setSalesSeller(e.target.value)}
                className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
              >
                <option value="todos">Todos</option>
                <option value="directa">Venta directa (sin vendedor)</option>
                {sellers.map((sel) => (
                  <option key={sel.id} value={sel.id}>{sel.name}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={clearSalesFilters}
              disabled={!salesFiltersActive}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Limpiar filtros</span>
            </button>
          </div>

          <div className="bg-[#0B1F3A] text-white rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm">
              {salesFiltersActive ? 'Total cobrado del período filtrado' : 'Total cobrado del período'} (solo ventas pagadas)
            </p>
            <p className="font-display text-2xl font-bold tabular-nums">
              ${salesTotal.toFixed(2)}
              <span className="ml-2 text-xs font-normal text-white/70">
                {salesPaidCount} {salesPaidCount === 1 ? 'venta pagada' : 'ventas pagadas'} de {salesFiltered.length}
              </span>
            </p>
          </div>

          <DataTable
            columns={salesListColumns}
            data={salesFiltered}
            keyExtractor={(row) => row.id}
            onRowClick={setSelectedSale}
            emptyTitle="Sin ventas para estos filtros"
            emptyDescription="Ajusta el rango de fechas, curso, método de pago o vendedor."
          />
        </div>
      )}

      {historyStudent && (
        <ClientPaymentHistory
          client={historyStudent}
          sales={sales.filter((sale) => sale.studentName === historyStudent.name)}
          onClose={() => setHistoryStudent(null)}
        />
      )}

      {selectedSale &&
        (() => {
          const seller = sellerOfSale(selectedSale);
          const buyer = students.find((st) => st.name === selectedSale.studentName);
          const rows: [string, string][] = [
            ['Venta', selectedSale.id],
            ['Fecha', selectedSale.date],
            ['Alumno', selectedSale.studentName],
            ['Cédula', buyer?.cedula ?? '—'],
            ['Correo', buyer?.email ?? '—'],
            ['Curso', selectedSale.courseTitle],
            ['Alcance', selectedSale.scopeLabel],
            ['Método de pago', methodLabels[selectedSale.paymentMethod]],
            ['Estado del pago', selectedSale.status],
            ['Código de acceso', selectedSale.accessCode],
            ['Vendedor', seller ? `${seller.name} (${seller.email})` : 'Venta directa'],
            ['Código de referido', selectedSale.referralCode ?? '—']
          ];
          return createPortal(
            <div
              className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
              onClick={() => setSelectedSale(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Detalle de la venta"
            >
              <div
                className="w-full max-w-md bg-white rounded-xl p-6 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#6B7280]">Detalle de la venta</p>
                    <p className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
                      ${selectedSale.amount.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSale(null)}
                    aria-label="Cerrar detalle"
                    className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
                <dl className="divide-y divide-slate-100 text-sm">
                  {rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2">
                      <dt className="text-[#6B7280]">{k}</dt>
                      <dd className="text-right font-medium text-[#1F2937] break-all">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>,
            document.body
          );
        })()}

      {section === 'visitantes' && (
        <VisitorsReport
          visits={visits}
          showSeller
          sellerNameByCode={(code) =>
            sellers.find((sel) => sel.referralCode.toUpperCase() === code.toUpperCase())?.name
          }
        />
      )}

      {section === 'auditoria' && (
        <div className="space-y-4">
          <div className="flex flex-col @lg:flex-row @lg:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                Auditoría ({visibleAudit.length})
              </h2>
              <p className="text-sm text-[#6B7280]">
                Historial de acciones importantes. Solo lectura: los registros no se pueden editar ni borrar.
              </p>
            </div>
            <select
              value={auditFilter}
              onChange={(e) => setAuditFilter(e.target.value as 'todas' | AuditAction)}
              aria-label="Filtrar por acción"
              className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
            >
              <option value="todas">Todas las acciones</option>
              {auditActions.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <DataTable
            columns={auditColumns}
            data={visibleAudit as AuditEntry[]}
            keyExtractor={(row) => row.id}
            emptyTitle="Aún no hay acciones registradas"
            emptyDescription="Las acciones del panel aparecerán aquí con fecha, usuario y detalle."
          />
        </div>
      )}
    </SidebarLayout>
  );
};
