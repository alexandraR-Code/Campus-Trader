import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { PaymentMethod, SalePaymentStatus, SaleRecord } from '../../types/campus';
import { DataTable, TableColumn } from './DataTable';

export interface ClientSummary {
  name: string;
  email: string;
  cedula: string;
}

interface ClientPaymentHistoryProps {
  client: ClientSummary;
  /** Compras de este cliente (ya filtradas por quien llama). */
  sales: SaleRecord[];
  onClose: () => void;
}

const METHOD_LABELS: Record<PaymentMethod, string> = {
  paypal: 'PayPal',
  payphone: 'PayPhone',
  transferencia: 'Transferencia'
};

const STATUS_STYLES: Record<SalePaymentStatus, string> = {
  Pagado: 'bg-emerald-50 text-[#047857]',
  Pendiente: 'bg-amber-50 text-[#B45309]',
  Reembolsado: 'bg-slate-100 text-[#6B7280]'
};

export const ClientPaymentHistory: React.FC<ClientPaymentHistoryProps> = ({
  client,
  sales,
  onClose
}) => {
  const sum = (status: SalePaymentStatus) =>
    sales.filter((s) => s.status === status).reduce((acc, s) => acc + s.amount, 0);
  const totalPaid = sum('Pagado');
  const totalPending = sum('Pendiente');
  const totalRefunded = sum('Reembolsado');

  const columns: TableColumn<SaleRecord>[] = [
    {
      key: 'date',
      header: 'Fecha',
      render: (row) => <span className="tabular-nums text-[#6B7280] whitespace-nowrap">{row.date}</span>
    },
    {
      key: 'course',
      header: 'Curso',
      render: (row) => (
        <div>
          <p className="font-medium text-[#0B1F3A]">{row.courseTitle}</p>
          <p className="text-xs text-[#6B7280]">{row.scopeLabel}</p>
        </div>
      )
    },
    {
      key: 'amount',
      header: 'Monto',
      align: 'right',
      render: (row) => <span className="font-semibold text-[#0B1F3A]">${row.amount.toFixed(2)}</span>
    },
    {
      key: 'method',
      header: 'Método',
      render: (row) => <span className="text-[#6B7280]">{METHOD_LABELS[row.paymentMethod]}</span>
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row) => (
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${STATUS_STYLES[row.status]}`}>
          {row.status}
        </span>
      )
    }
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Historial de pagos de ${client.name}`}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F5F7FA] rounded-xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-[#6B7280]">Historial de compras y pagos</p>
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">{client.name}</h2>
            <p className="text-xs text-[#6B7280]">
              {client.email} · Cédula {client.cedula}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar historial"
            className="p-1.5 rounded-lg hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#0B1F3A] text-white rounded-xl p-4">
            <p className="text-xs text-white/70">Total pagado</p>
            <p className="font-display text-2xl font-bold tabular-nums">${totalPaid.toFixed(2)}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-[#6B7280]">Pendiente de verificación</p>
            <p className="font-display text-xl font-bold text-[#B45309] tabular-nums">
              ${totalPending.toFixed(2)}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-[#6B7280]">Reembolsado</p>
            <p className="font-display text-xl font-bold text-[#6B7280] tabular-nums">
              ${totalRefunded.toFixed(2)}
            </p>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={sales}
          keyExtractor={(row) => row.id}
          emptyTitle="Sin compras registradas"
          emptyDescription="Este cliente aún no tiene pagos en el sistema."
        />
      </div>
    </div>,
    document.body
  );
};
