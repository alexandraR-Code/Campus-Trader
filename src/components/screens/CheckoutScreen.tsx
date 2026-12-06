import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Lock,
  Smartphone
} from 'lucide-react';
import { CheckoutSelection, PaymentMethod, StudentRecord } from '../../types/campus';

interface CheckoutScreenProps {
  selection: CheckoutSelection;
  student: StudentRecord;
  onBack: () => void;
  onConfirmPayment: (
    selection: CheckoutSelection,
    method: PaymentMethod,
    referralCode?: string
  ) => string;
  onGoToClassroom: () => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  selection,
  student,
  onBack,
  onConfirmPayment,
  onGoToClassroom
}) => {
  const [method, setMethod] = useState<PaymentMethod>('paypal');
  const [referralCode, setReferralCode] = useState(student.referralCodeUsed ?? '');
  const [transferRef, setTransferRef] = useState('TRF-2026-88412');
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const accessCode = onConfirmPayment(
      selection,
      method,
      referralCode.trim() || undefined
    );
    setGeneratedCode(accessCode);
  };

  const handleCopyCode = () => {
    if (!generatedCode) return;
    navigator.clipboard?.writeText(generatedCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (generatedCode) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#10B981]/15 text-[#047857] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" strokeWidth={1.75} />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#047857] mb-1">Confirmación de inscripción</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Compra exitosa
            </h1>
            <p className="text-sm text-[#6B7280] mt-2 max-w-md mx-auto">
              Tu acceso a <strong className="text-[#1F2937]">{selection.title}</strong> ha sido habilitado en el Aula Virtual.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0B1F3A] text-white space-y-2">
            <p className="text-xs text-slate-300">Código único de acceso generado</p>
            <div className="flex items-center justify-center gap-3">
              <span className="font-display text-2xl font-bold tracking-wider text-[#F5B700] tabular-nums">
                {generatedCode}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Copiar código único de acceso"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#10B981]" strokeWidth={2} />
                ) : (
                  <Copy className="w-4 h-4 text-white" strokeWidth={1.75} />
                )}
              </button>
            </div>
            <p className="text-xs text-slate-300">
              {copied ? 'Código copiado al portapapeles' : 'Guarda este código como respaldo de matrícula'}
            </p>
          </div>

          <div className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-4 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Estudiante</span>
              <span className="font-medium text-[#1F2937]">{student.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Cédula verificada</span>
              <span className="font-medium text-[#1F2937] tabular-nums">{student.cedula}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Producto adquirido</span>
              <span className="font-medium text-[#1F2937]">{selection.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Total pagado (simulado)</span>
              <span className="font-semibold text-[#047857] tabular-nums">${selection.price} USD</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={onGoToClassroom}
              className="px-6 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
            >
              Ir al Aula Virtual
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3 rounded-lg border border-slate-200 text-[#0B1F3A] text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Volver al catálogo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#0B1F3A] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
        <span>Volver al curso</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <p className="text-xs font-semibold text-[#047857] mb-1">Checkout Simulado</p>
            <h1 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Selecciona tu método de pago
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">
              Prototipo visual sin cobro real. Al confirmar se genera tu código único de acceso.
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setMethod('paypal')}
              className={`w-full p-4 rounded-lg border flex items-start gap-3.5 text-left transition-colors cursor-pointer ${
                method === 'paypal'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <CreditCard className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">PayPal</p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Pago internacional con cuenta PayPal o tarjeta de crédito/débito.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMethod('payphone')}
              className={`w-full p-4 rounded-lg border flex items-start gap-3.5 text-left transition-colors cursor-pointer ${
                method === 'payphone'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Smartphone className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">Payphone</p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Pago rápido desde aplicación Payphone o tarjeta Visa / Mastercard.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMethod('transferencia')}
              className={`w-full p-4 rounded-lg border flex items-start gap-3.5 text-left transition-colors cursor-pointer ${
                method === 'transferencia'
                  ? 'border-[#047857] bg-[#047857]/5'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Transferencia bancaria
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Depósito directo a cuenta corriente institucional de Campus Trader.
                </p>
              </div>
            </button>
          </div>

          {method === 'transferencia' && (
            <div className="p-4 rounded-lg bg-[#F5F7FA] border border-slate-200 space-y-3 text-xs">
              <p className="font-semibold text-[#0B1F3A]">Datos bancarios para transferencia</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#1F2937]">
                <p>Banco: Banco Internacional</p>
                <p>Cuenta corriente: <span className="tabular-nums">040-889120-5</span></p>
                <p>Titular: Campus Trader S.A.S.</p>
                <p>RUC: <span className="tabular-nums">1793184920001</span></p>
              </div>
              <div>
                <label className="block font-medium text-[#1F2937] mb-1">
                  Número de comprobante (ejemplo)
                </label>
                <input
                  type="text"
                  required
                  value={transferRef}
                  onChange={(e) => setTransferRef(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
              Código de referido del asesor (opcional)
            </label>
            <input
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
              placeholder="Ej. PARTNER-CAMILO26"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" strokeWidth={1.75} />
            <span>Confirmar compra simulada (${selection.price} USD)</span>
          </button>
        </form>

        {/* Resumen del pedido */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
            Resumen de tu compra
          </h2>

          <div className="pb-4 border-b border-slate-100 space-y-1">
            <p className="font-display text-base font-semibold text-[#1F2937]">
              {selection.title}
            </p>
            <p className="text-xs text-[#6B7280]">{selection.subtitle}</p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Titular de cuenta</span>
              <span className="font-medium text-[#1F2937]">{student.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Cédula</span>
              <span className="font-medium text-[#1F2937] tabular-nums">{student.cedula}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Subtotal</span>
              <span className="font-medium text-[#1F2937] tabular-nums">${selection.price}.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Emisión de acceso</span>
              <span className="text-[#047857] font-medium">Incluida</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="font-display text-base font-semibold text-[#0B1F3A]">Total a pagar</span>
            <span className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
              ${selection.price} USD
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
