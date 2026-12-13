import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CircleDot,
  Clock,
  Copy,
  DollarSign,
  Eye,
  FileImage,
  LayoutDashboard,
  Lock,
  UserCheck,
  Users
} from 'lucide-react';
import { ClientLead, CommissionRecord, Course, SaleRecord, SellerProfile, VisitRecord } from '../../types/campus';
import { ClientPaymentHistory } from '../common/ClientPaymentHistory';
import { VisitorsReport } from '../common/VisitorsReport';
import { DataTable, TableColumn } from '../common/DataTable';
import { SidebarItem, SidebarLayout } from '../common/SidebarLayout';

interface SellerDashboardScreenProps {
  isAuthenticated: boolean;
  onAuthenticate: () => void;
  seller: SellerProfile;
  courses: Course[];
  leads: ClientLead[];
  /** Solo compras referidas con el código de este vendedor. */
  sales: SaleRecord[];
  /** Solo visitas que llegaron con el código de este vendedor. */
  visits: VisitRecord[];
  commissions: CommissionRecord[];
  commissionRate: number;
  onUpdateSellerProfile: (updated: SellerProfile) => void;
  onBackToSite: () => void;
  onLogout: () => void;
}

type SellerSection = 'resumen' | 'clientes' | 'visitantes' | 'comisiones' | 'perfil';

export const SellerDashboardScreen: React.FC<SellerDashboardScreenProps> = ({
  isAuthenticated,
  onAuthenticate,
  seller,
  courses,
  leads,
  sales,
  visits,
  commissions,
  commissionRate,
  onUpdateSellerProfile,
  onBackToSite,
  onLogout
}) => {
  const [userInput, setUserInput] = useState(seller.email);
  const [passInput, setPassInput] = useState('••••••••');

  const [section, setSection] = useState<SellerSection>('resumen');
  const [copiedType, setCopiedType] = useState<'code' | 'link' | null>(null);
  const [leadFilter, setLeadFilter] = useState<'Todos' | 'Registrado' | 'Compró'>('Todos');
  const [leadSearch, setLeadSearch] = useState('');
  const [leadInterest, setLeadInterest] = useState('todos');

  const [historyLead, setHistoryLead] = useState<ClientLead | null>(null);
  const [profileForm, setProfileForm] = useState<SellerProfile>(seller);
  const [profileSaved, setProfileSaved] = useState(false);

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
            <p className="text-xs font-semibold text-[#047857] mb-1">Portal Comercial</p>
            <h1 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Acceso al Panel del Vendedor
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">
              Ingresa con tu usuario y contraseña de partner autorizado.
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
                Usuario o correo de vendedor
              </label>
              <input
                type="text"
                required
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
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
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" strokeWidth={1.75} />
              <span>Ingresar al panel</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const sellerCommissions = commissions.filter((c) => c.sellerId === seller.id);
  const totalRegistered = leads.length;
  const totalBought = leads.filter((l) => l.status === 'Compró').length;
  const earnedTotal = sellerCommissions
    .filter((c) => c.status === 'Pagada')
    .reduce((acc, c) => acc + c.commissionAmount, 0);
  const pendingTotal = sellerCommissions
    .filter((c) => c.status === 'Pendiente')
    .reduce((acc, c) => acc + c.commissionAmount, 0);

  const referralLink = `https://campustrader.edu/registro?ref=${seller.referralCode}`;

  const copyValue = (text: string, type: 'code' | 'link') => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1800);
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = leadFilter === 'Todos' || lead.status === leadFilter;
    const q = leadSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lead.name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      lead.cedula.includes(q);
    const matchesInterest = leadInterest === 'todos' || lead.interestCourseId === leadInterest;
    return matchesStatus && matchesQuery && matchesInterest;
  });

  const leadColumns: TableColumn<ClientLead>[] = [
    {
      key: 'name',
      header: 'Cliente',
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
      render: (row) => <span className="tabular-nums text-[#6B7280]">{row.cedula}</span>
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
      key: 'date',
      header: 'Fecha registro',
      render: (row) => <span className="tabular-nums text-[#6B7280]">{row.registeredAt}</span>
    },
    {
      key: 'product',
      header: 'Programa',
      render: (row) => (
        <span className="text-[#1F2937]">{row.coursePurchased || 'Pendiente de compra'}</span>
      )
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row) =>
        row.status === 'Compró' ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
            <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
            <span>Compró</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280]">
            <CircleDot className="w-4 h-4" strokeWidth={1.75} />
            <span>Registrado</span>
          </span>
        )
    }
  ];

  const commissionColumns: TableColumn<CommissionRecord>[] = [
    {
      key: 'date',
      header: 'Fecha',
      render: (row) => <span className="tabular-nums text-[#6B7280]">{row.date}</span>
    },
    {
      key: 'client',
      header: 'Cliente referido',
      render: (row) => <span className="font-medium text-[#0B1F3A]">{row.clientName}</span>
    },
    {
      key: 'product',
      header: 'Producto vendido',
      render: (row) => <span>{row.productTitle}</span>
    },
    {
      key: 'sale',
      header: 'Venta',
      align: 'right',
      render: (row) => <span>${row.saleAmount.toFixed(2)}</span>
    },
    {
      key: 'commission',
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
    }
  ];

  const sidebarItems: SidebarItem[] = [
    { id: 'resumen', label: 'Resumen', icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'clientes', label: 'Mis clientes', icon: <Users className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'visitantes', label: 'Visitantes', icon: <Eye className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'comisiones', label: 'Comisiones', icon: <DollarSign className="w-4 h-4" strokeWidth={1.75} /> },
    { id: 'perfil', label: 'Mi perfil', icon: <UserCheck className="w-4 h-4" strokeWidth={1.75} /> }
  ];

  return (
    <SidebarLayout
      portalLabel="Panel del Vendedor · Campus Trader"
      userName={seller.name}
      userMeta={`Código ${seller.referralCode}`}
      items={sidebarItems}
      activeId={section}
      onSelect={(id) => setSection(id as SellerSection)}
      onBackToSite={onBackToSite}
      onLogout={onLogout}
      headerAction={
        <div className="text-right">
          <p className="text-xs text-[#6B7280]">Tasa vigente</p>
          <p className="font-display text-sm font-bold text-[#047857] tabular-nums">
            {commissionRate}% por venta
          </p>
        </div>
      }
    >
      {section === 'resumen' && (
        <div className="space-y-6">
          {/* 4 KPIs */}
          <div className="grid grid-cols-1 @lg:grid-cols-2 @3xl:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Clientes registrados</p>
              <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
                {totalRegistered}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Clientes que compraron</p>
              <p className="font-display text-2xl font-bold text-[#047857] mt-1 tabular-nums">
                {totalBought}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Comisiones ganadas (pagadas)</p>
              <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
                ${earnedTotal.toFixed(2)}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Comisión pendiente</p>
              <p className="font-display text-2xl font-bold text-[#B45309] mt-1 tabular-nums">
                ${pendingTotal.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Enlace y código de referido */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                Tu enlace y código de referido
              </h2>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Comparte tu enlace directo o pide al alumno ingresar tu código en el formulario de inscripción.
              </p>
            </div>

            <div className="grid grid-cols-1 @4xl:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-[#6B7280]">Enlace de referido</p>
                  <p className="text-sm font-medium text-[#0B1F3A] truncate">{referralLink}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(referralLink, 'link')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium hover:bg-[#065F46] shrink-0 cursor-pointer"
                >
                  {copiedType === 'link' ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={2} />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Copiar enlace</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-[#6B7280]">Código de referido</p>
                  <p className="font-display text-sm font-bold text-[#0B1F3A] tabular-nums">
                    {seller.referralCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(seller.referralCode, 'code')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-[#0B1F3A] text-xs font-medium hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  {copiedType === 'code' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#047857]" strokeWidth={2} />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Copiar código</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Vista reciente */}
          <div className="space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
              Últimos clientes referidos
            </h2>
            <DataTable
              columns={leadColumns}
              data={leads.slice(0, 4)}
              keyExtractor={(row) => row.id}
            />
          </div>
        </div>
      )}

      {section === 'clientes' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col @lg:flex-row @lg:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-[#F5F7FA] rounded-lg">
              {(['Todos', 'Registrado', 'Compró'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setLeadFilter(status)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    leadFilter === status
                      ? 'bg-white text-[#0B1F3A] shadow-sm font-semibold'
                      : 'text-[#6B7280] hover:text-[#0B1F3A]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <select
              value={leadInterest}
              onChange={(e) => setLeadInterest(e.target.value)}
              aria-label="Filtrar por curso de interés"
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white"
            >
              <option value="todos">Curso de interés: todos</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>

            <input
              type="search"
              value={leadSearch}
              onChange={(e) => setLeadSearch(e.target.value)}
              placeholder="Buscar por nombre, correo o cédula..."
              className="w-full @lg:w-72 px-3.5 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
            />
          </div>

          <p className="text-xs text-[#6B7280]">
            Haz clic en un cliente para ver el historial de sus compras referidas por ti.
          </p>
          <DataTable
            columns={leadColumns}
            data={filteredLeads}
            keyExtractor={(row) => row.id}
            onRowClick={setHistoryLead}
          />
        </div>
      )}

      {historyLead && (
        <ClientPaymentHistory
          client={historyLead}
          sales={sales.filter((s) => s.studentName === historyLead.name)}
          onClose={() => setHistoryLead(null)}
        />
      )}

      {section === 'visitantes' && <VisitorsReport visits={visits} />}

      {section === 'comisiones' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 @lg:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Total pagado histórico</p>
              <p className="font-display text-2xl font-bold text-[#047857] mt-1 tabular-nums">
                ${earnedTotal.toFixed(2)} USD
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-[#6B7280]">Por liquidar en próximo corte</p>
              <p className="font-display text-2xl font-bold text-[#B45309] mt-1 tabular-nums">
                ${pendingTotal.toFixed(2)} USD
              </p>
            </div>
          </div>

          <DataTable
            columns={commissionColumns}
            data={sellerCommissions}
            keyExtractor={(row) => row.id}
          />
        </div>
      )}

      {section === 'perfil' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onUpdateSellerProfile(profileForm);
            setProfileSaved(true);
            setTimeout(() => setProfileSaved(false), 2500);
          }}
          className="max-w-5xl bg-white border border-slate-200 rounded-xl p-6 @lg:p-8 space-y-6"
        >
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Perfil del vendedor y datos de pago
            </h2>
            <p className="text-sm text-[#6B7280]">
              Mantén actualizada tu dirección, documento de identidad y cuenta bancaria para liquidación de comisiones.
            </p>
          </div>

          {profileSaved && (
            <div className="p-3.5 rounded-lg bg-[#10B981]/15 text-[#047857] text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Datos actualizados correctamente en el perfil comercial.</span>
            </div>
          )}

          <div className="grid grid-cols-1 @lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                Número de cédula
              </label>
              <input
                type="text"
                required
                value={profileForm.cedula}
                onChange={(e) => setProfileForm({ ...profileForm, cedula: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
              Dirección domiciliaria o de oficina
            </label>
            <input
              type="text"
              required
              value={profileForm.address}
              onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
            />
          </div>

          {/* Foto de cédula */}
          <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Foto de cédula (verificación documental)
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#047857]">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Documento verificado</span>
              </span>
            </div>
            <div className="flex flex-col @lg:flex-row @lg:items-center justify-between gap-4 bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-9 rounded bg-[#0B1F3A]/10 text-[#0B1F3A] flex items-center justify-center shrink-0">
                  <FileImage className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1F2937]">
                    {profileForm.idPhotoSideA}
                  </p>
                  <p className="text-xs text-[#6B7280]">Anverso y reverso legibles</p>
                </div>
              </div>
              <label className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 cursor-pointer text-center">
                <span>Actualizar foto</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setProfileForm({ ...profileForm, idPhotoSideA: file.name });
                    }
                  }}
                />
              </label>
            </div>
          </div>

          {/* Datos bancarios */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
              Datos bancarios para pago de comisiones
            </h3>
            <div className="grid grid-cols-1 @lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">Banco</label>
                <input
                  type="text"
                  required
                  value={profileForm.bankName}
                  onChange={(e) => setProfileForm({ ...profileForm, bankName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Tipo de cuenta
                </label>
                <select
                  value={profileForm.accountType}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      accountType: e.target.value as 'Ahorros' | 'Corriente'
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
                >
                  <option value="Ahorros">Ahorros</option>
                  <option value="Corriente">Corriente</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Número de cuenta
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.accountNumber}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, accountNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
          >
            Guardar cambios de perfil
          </button>
        </form>
      )}
    </SidebarLayout>
  );
};
