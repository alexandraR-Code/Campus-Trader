export interface ReportBreakdownRow {
  label: string;
  count: number;
  amount: number;
}

export interface ReportData {
  generatedAt: string;
  filtersLabel: string;
  totals: {
    salesAmount: number;
    salesCount: number;
    averageTicket: number;
    commissionsPaid: number;
    commissionsPending: number;
  };
  byCourse: ReportBreakdownRow[];
  byMethod: ReportBreakdownRow[];
  byMonth: ReportBreakdownRow[];
  sales: {
    date: string;
    student: string;
    product: string;
    scope: string;
    method: string;
    accessCode: string;
    amount: number;
  }[];
}

const money = (n: number) => n.toFixed(2);

const csvCell = (value: string | number) => {
  const text = String(value);
  // Evita que Excel interprete celdas como fórmulas.
  const safe = /^[=+\-@]/.test(text) && Number.isNaN(Number(text)) ? `'${text}` : text;
  return /[",\n;]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

const csvLine = (cells: (string | number)[]) => cells.map(csvCell).join(',');

const download = (filename: string, content: string, mime: string) => {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

const stamp = () => new Date().toISOString().slice(0, 10);

export const exportReportCsv = (r: ReportData) => {
  const lines: string[] = [
    csvLine(['Campus Trader - Reporte de ventas']),
    csvLine(['Generado', r.generatedAt]),
    csvLine(['Filtros', r.filtersLabel]),
    '',
    csvLine(['Indicador', 'Valor']),
    csvLine(['Ventas totales (USD)', money(r.totals.salesAmount)]),
    csvLine(['Número de ventas', r.totals.salesCount]),
    csvLine(['Ticket promedio (USD)', money(r.totals.averageTicket)]),
    csvLine(['Comisiones pagadas (USD)', money(r.totals.commissionsPaid)]),
    csvLine(['Comisiones pendientes (USD)', money(r.totals.commissionsPending)]),
    '',
    csvLine(['Ventas por curso']),
    csvLine(['Curso', 'Ventas', 'Monto (USD)']),
    ...r.byCourse.map((x) => csvLine([x.label, x.count, money(x.amount)])),
    '',
    csvLine(['Ventas por método de pago']),
    csvLine(['Método', 'Ventas', 'Monto (USD)']),
    ...r.byMethod.map((x) => csvLine([x.label, x.count, money(x.amount)])),
    '',
    csvLine(['Ventas por mes']),
    csvLine(['Mes', 'Ventas', 'Monto (USD)']),
    ...r.byMonth.map((x) => csvLine([x.label, x.count, money(x.amount)])),
    '',
    csvLine(['Detalle de ventas']),
    csvLine(['Fecha', 'Alumno', 'Producto', 'Alcance', 'Método', 'Código de acceso', 'Monto (USD)']),
    ...r.sales.map((s) =>
      csvLine([s.date, s.student, s.product, s.scope, s.method, s.accessCode, money(s.amount)])
    )
  ];
  // BOM para que Excel respete las tildes.
  download(`reporte-campus-trader-${stamp()}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8');
};

const esc = (t: string | number) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Abre una vista imprimible; en el diálogo de impresión se elige "Guardar como PDF". */
export const exportReportPdf = (r: ReportData): boolean => {
  const win = window.open('', '_blank');
  if (!win) return false;

  const breakdown = (rows: ReportBreakdownRow[]) =>
    `<table><thead><tr><th>Concepto</th><th class="r">Ventas</th><th class="r">Monto</th></tr></thead><tbody>${
      rows
        .map((x) => `<tr><td>${esc(x.label)}</td><td class="r">${x.count}</td><td class="r">$${money(x.amount)}</td></tr>`)
        .join('') || '<tr><td colspan="3">Sin datos</td></tr>'
    }</tbody></table>`;

  const bars = (rows: ReportBreakdownRow[]) => {
    const max = Math.max(1, ...rows.map((x) => x.amount));
    return (
      rows
        .map(
          (x) =>
            `<div class="bar"><span class="bl">${esc(x.label)} (${x.count})</span><span class="bt"><i style="width:${((x.amount / max) * 100).toFixed(1)}%"></i></span><span class="bv">$${money(x.amount)}</span></div>`
        )
        .join('') || '<p class="meta">Sin datos</p>'
    );
  };

  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<title>Reporte Campus Trader</title>
<style>
  body{font-family:Arial,Helvetica,sans-serif;color:#1F2937;margin:32px;font-size:12px}
  h1{color:#0B1F3A;font-size:20px;margin:0 0 4px} h2{color:#0B1F3A;font-size:14px;margin:24px 0 8px}
  .meta{color:#6B7280;margin:0 0 16px}
  .kpis{display:flex;gap:12px;flex-wrap:wrap}
  .kpi{border:1px solid #E2E8F0;border-radius:8px;padding:10px 14px;min-width:150px}
  .kpi b{display:block;font-size:18px;color:#0B1F3A;margin-top:2px}
  table{width:100%;border-collapse:collapse} th,td{border-bottom:1px solid #E2E8F0;padding:6px 8px;text-align:left}
  th{background:#F1F5F9;font-size:11px;color:#475569} .r{text-align:right}
  .bar{display:flex;align-items:center;gap:8px;margin:5px 0}
  .bl{width:210px;font-size:11px} .bv{width:70px;text-align:right;font-weight:bold}
  .bt{flex:1;height:10px;background:#F1F5F9;border-radius:5px;overflow:hidden}
  .bt i{display:block;height:100%;background:#047857;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @media print{body{margin:12mm}}
</style></head><body>
<h1>Campus Trader · Reporte de ventas</h1>
<p class="meta">Generado: ${esc(r.generatedAt)}<br>Filtros: ${esc(r.filtersLabel)}</p>
<div class="kpis">
  <div class="kpi">Ventas totales<b>$${money(r.totals.salesAmount)}</b></div>
  <div class="kpi">Número de ventas<b>${r.totals.salesCount}</b></div>
  <div class="kpi">Ticket promedio<b>$${money(r.totals.averageTicket)}</b></div>
  <div class="kpi">Comisiones pagadas<b>$${money(r.totals.commissionsPaid)}</b></div>
  <div class="kpi">Comisiones pendientes<b>$${money(r.totals.commissionsPending)}</b></div>
</div>
<h2>Evolución de ventas por mes</h2>${bars(r.byMonth)}
<h2>Ventas por curso</h2>${bars(r.byCourse)}${breakdown(r.byCourse)}
<h2>Ventas por método de pago</h2>${bars(r.byMethod)}${breakdown(r.byMethod)}
<h2>Detalle de ventas</h2>
<table><thead><tr><th>Fecha</th><th>Alumno</th><th>Producto</th><th>Método</th><th>Código</th><th class="r">Monto</th></tr></thead><tbody>${
    r.sales
      .map(
        (s) =>
          `<tr><td>${esc(s.date)}</td><td>${esc(s.student)}</td><td>${esc(s.product)} (${esc(s.scope)})</td><td>${esc(s.method)}</td><td>${esc(s.accessCode)}</td><td class="r">$${money(s.amount)}</td></tr>`
      )
      .join('') || '<tr><td colspan="6">Sin ventas para estos filtros</td></tr>'
  }</tbody></table>
<script>window.onload=function(){window.focus();window.print();}</script>
</body></html>`);
  win.document.close();
  return true;
};
