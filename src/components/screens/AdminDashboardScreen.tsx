import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  DollarSign,
  GraduationCap,
  Lock,
  Percent,
  Users
} from 'lucide-react';
import {
  CommissionRecord,
  Course,
  SaleRecord,
  SellerProfile,
  StudentRecord
} from '../../types/campus';
import { DataTable, TableColumn } from '../common/DataTable';
import { SidebarItem, SidebarLayout } from '../common/SidebarLayout';

interface AdminDashboardScreenProps {
  isAuthenticated: boolean;
  onAuthenticate: () => void;
  courses: Course[];
  students: StudentRecord[];
  sellers: SellerProfile[];
  sales: SaleRecord[];
  commissions: CommissionRecord[];
  commissionRate: number;
  onUpdateCoursePricing: (
    courseId: string,
    fullPrice: number,
    modulePrice: number,
    lessonPrice: number,
    active: boolean
  ) => void;
  onUpdateCommissionRate: (newRate: number) => void;
  onMarkCommissionPaid: (commissionId: string) => void;
  onToggleSellerStatus: (sellerId: string) => void;
  onBackToSite: () => void;
  onLogout: () => void;
}

type AdminSection = 'reportes' | 'productos' | 'alumnos' | 'vendedores' | 'comisiones';

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  isAuthenticated,
  onAuthenticate,
  courses,
  students,
  sellers,
  sales,
  commissions,
  commissionRate,
  onUpdateCoursePricing,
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
  const [priceDraft, setPriceDraft] = useState({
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
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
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
              onAuthenticate();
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

  const totalSalesAmount = sales.reduce((acc, s) => acc + s.amount, 0);
  const totalCommissionsPaid = commissions
    .filter((c) => c.status === 'Pagada')
    .reduce((acc, c) => acc + c.commissionAmount, 0);
  const totalCommissionsPending = commissions
    .filter((c) => c.status === 'Pendiente')
    .reduce((acc, c) => acc + c.commissionAmount, 0);

  const sidebarItems: SidebarItem[] = [
    { id: 'reportes', label: 'Resumen y reportes', icon: <BarChart3 className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'productos', label: 'Productos y precios', icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'alumnos', label: 'Alumnos', icon: <GraduationCap className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'vendedores', label: 'Vendedores', icon: <Users className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'comisiones', label: 'Comisiones', icon: <DollarSign className="w-4 h-4" strokeWidth={1.75} /> }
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
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Ingresos totales registrados</p>
              <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
                ${totalSalesAmount.toFixed(2)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Ventas confirmadas</p>
              <p className="font-display text-2xl font-bold text-[#047857] mt-1 tabular-nums">
                {sales.length}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Comisiones pagadas</p>
              <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
                ${totalCommissionsPaid.toFixed(2)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Comisiones por pagar</p>
              <p className="font-display text-2xl font-bold text-[#B45309] mt-1 tabular-nums">
                ${totalCommissionsPending.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
              Reporte de ventas recientes
            </h2>
            <DataTable
              columns={saleColumns}
              data={sales}
              keyExtractor={(row) => row.id}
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

          <div className="space-y-4">
            {courses.map((course) => {
              const isEditing = editingCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#6B7280]">
                        Nivel {course.level} · {course.totalModules} módulos · {course.totalLessons} clases
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                        {course.title}
                      </h3>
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
                              fullPrice: course.fullPrice,
                              modulePrice: course.modulePrice,
                              lessonPrice: course.lessonPrice,
                              active: course.active
                            });
                          }}
                          className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer"
                        >
                          Editar precios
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
                            onUpdateCoursePricing(
                              course.id,
                              priceDraft.fullPrice,
                              priceDraft.modulePrice,
                              priceDraft.lessonPrice,
                              priceDraft.active
                            );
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
              Registro de alumnos ({students.length})
            </h2>
            <p className="text-sm text-[#6B7280]">
              Cuentas verificadas por documento de identidad y accesos habilitados.
            </p>
          </div>
          <DataTable
            columns={studentColumns}
            data={students}
            keyExtractor={(row) => row.id}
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
        <div className="space-y-8">
          {/* Configuración de porcentaje de comisión */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-xl space-y-4">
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
    </SidebarLayout>
  );
};
