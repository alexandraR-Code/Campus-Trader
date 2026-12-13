import React, { useState } from 'react';
import { Eye, Percent, RotateCcw, UserCheck, Users } from 'lucide-react';
import { VisitRecord } from '../../types/campus';
import { DataTable, TableColumn } from './DataTable';

interface VisitorsReportProps {
  visits: readonly VisitRecord[];
  /** Muestra la columna del vendedor que refirió (solo administrador). */
  showSeller?: boolean;
  sellerNameByCode?: (code: string) => string | undefined;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('es-EC', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

export const VisitorsReport: React.FC<VisitorsReportProps> = ({
  visits,
  showSeller = false,
  sellerNameByCode
}) => {
  const [pageFilter, setPageFilter] = useState('todas');
  const [regFilter, setRegFilter] = useState<'todos' | 'si' | 'no'>('todos');

  // El reporte mide interés de quien NO compró.
  const nonBuyers = visits.filter((v) => !v.purchased);
  const pageOptions = [
    ...new Set(nonBuyers.map((v) => (v.courseTitle ? `Curso: ${v.courseTitle}` : v.page)))
  ].sort();

  const filtered = nonBuyers.filter((v) => {
    const label = v.courseTitle ? `Curso: ${v.courseTitle}` : v.page;
    return (
      (pageFilter === 'todas' || label === pageFilter) &&
      (regFilter === 'todos' || (regFilter === 'si') === v.registered)
    );
  });

  const uniqueVisitors = new Set(filtered.map((v) => v.visitorId));
  const registeredVisitors = new Set(filtered.filter((v) => v.registered).map((v) => v.visitorId));
  const conversion = uniqueVisitors.size
    ? (registeredVisitors.size / uniqueVisitors.size) * 100
    : 0;

  const courseCounts = new Map<string, number>();
  filtered
    .filter((v) => v.courseTitle)
    .forEach((v) => courseCounts.set(v.courseTitle!, (courseCounts.get(v.courseTitle!) ?? 0) + 1));
  const topCourses = [...courseCounts.entries()].sort((a, b) => b[1] - a[1]);
  const maxCount = topCourses[0]?.[1] ?? 1;

  const MONTH_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const dayMap = new Map<string, number>();
  filtered.forEach((v) => {
    const key = v.timestamp.slice(0, 10);
    dayMap.set(key, (dayMap.get(key) ?? 0) + 1);
  });
  const visitsByDay = [...dayMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([key, count]) => ({
      key,
      count,
      label: `${key.slice(8, 10)} ${MONTH_SHORT[Number(key.slice(5, 7)) - 1]}`
    }));
  const maxDayCount = Math.max(1, ...visitsByDay.map((d) => d.count));

  const filtersActive = pageFilter !== 'todas' || regFilter !== 'todos';

  const columns: TableColumn<VisitRecord>[] = [
    {
      key: 'when',
      header: 'Fecha y hora',
      render: (row) => (
        <span className="tabular-nums text-[#6B7280] whitespace-nowrap">{formatDate(row.timestamp)}</span>
      )
    },
    {
      key: 'visitor',
      header: 'Visitante',
      render: (row) => <span className="tabular-nums text-xs font-medium">{row.visitorId}</span>
    },
    {
      key: 'page',
      header: 'Página / curso visto',
      render: (row) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.courseTitle ?? row.page}</p>
          {row.courseTitle && <p className="text-xs text-[#6B7280]">{row.page}</p>}
        </div>
      )
    },
    {
      key: 'registered',
      header: '¿Se registró?',
      render: (row) => (
        <span className={`text-xs font-semibold ${row.registered ? 'text-[#047857]' : 'text-[#6B7280]'}`}>
          {row.registered ? 'Sí' : 'No'}
        </span>
      )
    },
    ...(showSeller
      ? [
          {
            key: 'seller',
            header: 'Referido por',
            render: (row: VisitRecord) => (
              <span className="text-[#6B7280]">
                {row.referralCode ? sellerNameByCode?.(row.referralCode) ?? row.referralCode : 'Directo'}
              </span>
            )
          }
        ]
      : [])
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
          Visitantes que no han comprado
        </h2>
        <p className="text-sm text-[#6B7280]">
          Interés en el sitio: cada visita guarda fecha, página o curso visto y si el visitante se registró.
          No se almacenan datos personales hasta que la persona se registra.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs text-[#6B7280] mb-1">Página o curso</label>
          <select
            value={pageFilter}
            onChange={(e) => setPageFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
          >
            <option value="todas">Todas</option>
            {pageOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-[#6B7280] mb-1">¿Se registró?</label>
          <select
            value={regFilter}
            onChange={(e) => setRegFilter(e.target.value as 'todos' | 'si' | 'no')}
            className="px-2.5 py-1.5 rounded border border-slate-200 text-sm bg-white"
          >
            <option value="todos">Todos</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => {
            setPageFilter('todas');
            setRegFilter('todos');
          }}
          disabled={!filtersActive}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Limpiar filtros</span>
        </button>
      </div>

      <div className="grid grid-cols-2 @3xl:grid-cols-4 gap-4">
        {[
          { label: 'Visitas', value: String(filtered.length), icon: <Eye className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#0B1F3A]/10 text-[#0B1F3A]' },
          { label: 'Visitantes únicos', value: String(uniqueVisitors.size), icon: <Users className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#F5B700]/20 text-[#92400E]' },
          { label: 'Se registraron', value: String(registeredVisitors.size), icon: <UserCheck className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#047857]/10 text-[#047857]' },
          { label: 'Tasa de registro', value: `${conversion.toFixed(0)}%`, icon: <Percent className="w-5 h-5" strokeWidth={1.75} />, tone: 'bg-[#B45309]/10 text-[#B45309]' }
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
            <span className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${kpi.tone}`}>
              {kpi.icon}
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#6B7280]">{kpi.label}</p>
              <p className="font-display text-xl font-bold text-[#0B1F3A] mt-0.5 tabular-nums">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-4">
        <div className="@4xl:col-span-8 bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
          <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Visitas por día</h3>
          <p className="text-xs text-[#6B7280] mb-2">Últimos días con actividad</p>
          {visitsByDay.length === 0 ? (
            <p className="text-xs text-[#6B7280] py-10 text-center">Aún no hay visitas.</p>
          ) : (
            <>
              <div className="flex items-end gap-2 h-52 pt-4 border-b border-slate-200">
                {visitsByDay.map((d) => (
                  <div key={d.key} className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
                    <span className="text-[11px] font-semibold text-[#0B1F3A] tabular-nums mb-1">{d.count}</span>
                    <div
                      className="w-full max-w-[40px] rounded-t bg-[#0B1F3A]"
                      style={{ height: `${Math.max(4, (d.count / maxDayCount) * 80)}%` }}
                      title={`${d.label}: ${d.count} visitas`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-1.5">
                {visitsByDay.map((d) => (
                  <span key={d.key} className="flex-1 text-center text-[10px] text-[#6B7280]">
                    {d.label}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="@4xl:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Registro de visitantes</h3>
          <p className="text-xs text-[#6B7280] mb-4">Únicos que se registraron vs no</p>
          {uniqueVisitors.size === 0 ? (
            <p className="text-xs text-[#6B7280] py-10 text-center">Aún no hay visitantes.</p>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-36 h-36">
                <svg viewBox="0 0 42 42" className="w-full h-full -rotate-90" role="img" aria-label="Visitantes registrados">
                  <circle cx="21" cy="21" r="15.915" fill="none" stroke="#CBD5E1" strokeWidth="6" />
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="none"
                    stroke="#047857"
                    strokeWidth="6"
                    strokeDasharray={`${conversion} ${100 - conversion}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-lg font-bold text-[#0B1F3A] tabular-nums">
                    {conversion.toFixed(0)}%
                  </span>
                  <span className="text-[10px] text-[#6B7280]">registrados</span>
                </div>
              </div>
              <ul className="w-full space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#047857]" />
                  <span className="flex-1 text-[#1F2937]">Se registraron</span>
                  <span className="font-semibold text-[#0B1F3A] tabular-nums">{registeredVisitors.size}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#CBD5E1]" />
                  <span className="flex-1 text-[#1F2937]">Solo visitaron</span>
                  <span className="font-semibold text-[#0B1F3A] tabular-nums">
                    {uniqueVisitors.size - registeredVisitors.size}
                  </span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <div>
          <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Cursos con más interés</h3>
          <p className="text-xs text-[#6B7280]">Visitas por curso, de mayor a menor</p>
        </div>
        {topCourses.length === 0 ? (
          <p className="text-xs text-[#6B7280] py-4 text-center">Aún no hay visitas a cursos.</p>
        ) : (
          topCourses.map(([title, count], i) => (
            <div key={title} className="flex items-center gap-3">
              <span className="w-5 text-xs font-semibold text-[#6B7280] tabular-nums">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-3 text-xs mb-1">
                  <span className="text-[#1F2937] truncate">{title}</span>
                  <span className="font-semibold text-[#0B1F3A] tabular-nums shrink-0">{count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#047857]" style={{ width: `${(count / maxCount) * 100}%` }} />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(row) => row.id}
        emptyTitle="Sin visitas registradas"
        emptyDescription="Las visitas al sitio público aparecerán aquí."
      />
    </div>
  );
};
