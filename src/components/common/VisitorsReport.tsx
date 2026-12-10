import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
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

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-[#6B7280]">Visitas</p>
          <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">{filtered.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-[#6B7280]">Visitantes únicos</p>
          <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">{uniqueVisitors.size}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-[#6B7280]">Se registraron</p>
          <p className="font-display text-2xl font-bold text-[#047857] mt-1 tabular-nums">
            {registeredVisitors.size}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-[#6B7280]">Tasa de registro</p>
          <p className="font-display text-2xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
            {conversion.toFixed(0)}%
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">Cursos con más interés</h3>
        {topCourses.length === 0 ? (
          <p className="text-xs text-[#6B7280]">Aún no hay visitas a cursos.</p>
        ) : (
          topCourses.map(([title, count]) => (
            <div key={title}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#1F2937]">{title}</span>
                <span className="font-semibold text-[#0B1F3A] tabular-nums">{count}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-[#047857]" style={{ width: `${(count / maxCount) * 100}%` }} />
              </div>
            </div>
          ))
        )}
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
