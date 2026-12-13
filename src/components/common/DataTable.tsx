import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => React.ReactNode;
}

export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;
const ROW_FILLER_HEIGHT = 57; // altura aproximada de una fila, para que la tabla no "salte" en la última página

/** Páginas a mostrar: 1 … 4 5 6 … 20 */
const buildPageList = (current: number, total: number): (number | 'gap-left' | 'gap-right')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | 'gap-left' | 'gap-right')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(i === 1 ? 'gap-left' : 'gap-right');
    out.push(p);
  });
  return out;
};

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyTitle = 'Sin registros disponibles',
  emptyDescription = 'No hay elementos que coincidan con los criterios actuales.',
  onRowClick
}: DataTableProps<T>) {
  const [pageSize, setPageSize] = useState<number>(PAGE_SIZE_OPTIONS[0]);
  const [page, setPage] = useState(1);

  // Si cambia el conjunto de filas (filtro o búsqueda), vuelve a la página 1.
  // Editar una fila sin cambiar el conjunto (p. ej. marcar una comisión pagada) conserva la página.
  const rowsSignature = data.map(keyExtractor).join('|');
  useEffect(() => {
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowsSignature]);

  const total = data.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageRows = data.slice(startIndex, startIndex + pageSize);
  const showFooter = total > PAGE_SIZE_OPTIONS[0];
  const fillerRows = showFooter && totalPages > 1 ? pageSize - pageRows.length : 0;

  if (data.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="font-display text-base font-semibold text-[#1F2937]">{emptyTitle}</p>
        <p className="text-sm text-[#6B7280] mt-1">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`py-3.5 px-4 text-xs font-semibold text-[#6B7280] whitespace-nowrap ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {pageRows.map((row) => (
              <tr
                key={keyExtractor(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
                tabIndex={onRowClick ? 0 : undefined}
                // Resalte de fila común a todas las tablas: tono suave del dorado del logo.
                // Solo cambia el color de fondo (sin bordes ni padding) para no mover la fila.
                className={`bg-transparent hover:bg-[#F5B700]/[0.18] hover:shadow-[inset_3px_0_0_#F5B700] transition-colors duration-150 motion-reduce:transition-none ${
                  onRowClick
                    ? 'cursor-pointer focus:outline-none focus-visible:bg-[#F5B700]/[0.18] focus-visible:shadow-[inset_3px_0_0_#F5B700]'
                    : ''
                }`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`py-3.5 px-4 text-[#1F2937] ${
                      col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                    }`}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
            {Array.from({ length: fillerRows }).map((_, i) => (
              <tr key={`filler-${i}`} aria-hidden="true" style={{ height: ROW_FILLER_HEIGHT, borderWidth: 0 }}>
                <td colSpan={columns.length} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showFooter && (
        <div className="flex flex-col @4xl:flex-row @4xl:items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-[#6B7280]">
          <p className="tabular-nums" aria-live="polite">
            Mostrando {startIndex + 1} a {startIndex + pageRows.length} de {total} registros
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2">
              <span>Filas por página</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="px-2 py-1 rounded border border-slate-200 bg-white text-[#0B1F3A] text-xs"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>

            <nav className="flex items-center gap-1" aria-label="Paginación">
              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[#0B1F3A] font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Anterior</span>
              </button>

              {buildPageList(currentPage, totalPages).map((p) =>
                typeof p === 'number' ? (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPage(p)}
                    aria-current={p === currentPage ? 'page' : undefined}
                    aria-label={`Página ${p}`}
                    className={`min-w-8 px-2 py-1.5 rounded-lg border text-xs tabular-nums cursor-pointer ${
                      p === currentPage
                        ? 'bg-[#0B1F3A] border-[#0B1F3A] text-white font-semibold'
                        : 'bg-white border-slate-200 text-[#0B1F3A] hover:bg-slate-50'
                    }`}
                  >
                    {p}
                  </button>
                ) : (
                  <span key={p} className="px-1" aria-hidden="true">…</span>
                )
              )}

              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[#0B1F3A] font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
