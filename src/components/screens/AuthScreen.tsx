import React, { useState } from 'react';
import { AlertCircle, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { ActiveRole, Course, StudentRecord } from '../../types/campus';

interface AuthScreenProps {
  initialTab: 'login' | 'register';
  existingStudents: StudentRecord[];
  courses: Course[];
  onRegisterStudent: (data: {
    name: string;
    cedula: string;
    email: string;
    phone: string;
    referralCode?: string;
    interestCourseId?: string;
  }) => void;
  onLoginSuccess: (role: ActiveRole, email?: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  initialTab,
  existingStudents,
  courses,
  onRegisterStudent,
  onLoginSuccess
}) => {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [loginUser, setLoginUser] = useState('gabriel.torres@ejemplo.com');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [loginError, setLoginError] = useState('');

  const [regForm, setRegForm] = useState({
    name: '',
    cedula: '',
    email: '',
    phone: '',
    password: '',
    referralCode: '',
    interestCourseId: ''
  });
  const [regError, setRegError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginUser.trim() || !loginPassword.trim()) {
      setLoginError('Ingresa tu usuario o correo y tu contraseña para continuar.');
      return;
    }

    const normalized = loginUser.trim().toLowerCase();
    if (normalized.includes('admin') || normalized.includes('dueno')) {
      onLoginSuccess('admin', loginUser);
      return;
    }
    if (normalized.includes('vendedor') || normalized.includes('camilo') || normalized.includes('partner')) {
      onLoginSuccess('seller', loginUser);
      return;
    }
    onLoginSuccess('student', loginUser);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    const cleanCedula = regForm.cedula.trim();
    if (cleanCedula.length < 8) {
      setRegError('Ingresa un número de cédula válido (mínimo 8 dígitos).');
      return;
    }

    const duplicateCedula = existingStudents.some(
      (s) => s.cedula.trim() === cleanCedula
    );
    if (duplicateCedula) {
      setRegError(
        'Esta cédula ya se encuentra registrada en Campus Trader. Por seguridad no se permiten cuentas duplicadas.'
      );
      return;
    }

    onRegisterStudent({
      name: regForm.name.trim(),
      cedula: cleanCedula,
      email: regForm.email.trim(),
      phone: regForm.phone.trim(),
      referralCode: regForm.referralCode.trim() || undefined,
      interestCourseId: regForm.interestCourseId || undefined
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna informativa izquierda */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#047857] mb-2">Acceso al Campus</p>
            <h1 className="font-display text-3xl font-bold text-[#0B1F3A] text-balance mb-3">
              {tab === 'register'
                ? 'Crea tu cuenta verificada de estudiante'
                : 'Ingresa a tu aula o panel comercial'}
            </h1>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Campus Trader asocia cada perfil a un documento de identidad único para proteger certificaciones, avances académicos y atribución de referidos.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#047857] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <h2 className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Verificación de identidad única
                </h2>
                <p className="text-xs text-[#6B7280] leading-relaxed mt-1">
                  Validamos tu número de cédula y teléfono durante el registro para evitar cuentas duplicadas y respaldar la emisión de certificados oficiales.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <p className="font-display text-xs font-semibold text-[#0B1F3A]">
              Accesos directos de demostración (Prototipo)
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onLoginSuccess('student', 'gabriel.torres@ejemplo.com')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-left text-xs font-medium text-[#1F2937] hover:bg-slate-50 flex items-center justify-between cursor-pointer"
              >
                <span>Entrar como Alumno (Gabriel Torres)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#047857]" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => onLoginSuccess('seller', 'camilo.navarro@ejemplo.com')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-left text-xs font-medium text-[#1F2937] hover:bg-slate-50 flex items-center justify-between cursor-pointer"
              >
                <span>Entrar como Vendedor (Camilo Navarro)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#047857]" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => onLoginSuccess('admin', 'direccion@campustrader.edu')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-left text-xs font-medium text-[#1F2937] hover:bg-slate-50 flex items-center justify-between cursor-pointer"
              >
                <span>Entrar como Administrador (Dueño)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#047857]" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Columna formulario derecha */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-1 p-1 bg-[#F5F7FA] rounded-lg mb-6">
            <button
              type="button"
              onClick={() => setTab('login')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                tab === 'login'
                  ? 'bg-white text-[#0B1F3A] shadow-sm font-semibold'
                  : 'text-[#6B7280] hover:text-[#0B1F3A]'
              }`}
            >
              Ingresar
            </button>
            <button
              type="button"
              onClick={() => setTab('register')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                tab === 'register'
                  ? 'bg-white text-[#0B1F3A] shadow-sm font-semibold'
                  : 'text-[#6B7280] hover:text-[#0B1F3A]'
              }`}
            >
              Inscríbete
            </button>
          </div>

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3.5 rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/25 flex items-center gap-2 text-xs text-[#DC2626] font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{loginError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                  Usuario o correo electrónico
                </label>
                <input
                  type="text"
                  required
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="correo@ejemplo.com"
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
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
              >
                Ingresar al campus
              </button>

              <p className="text-xs text-[#6B7280] text-center pt-2">
                Sugerencia de prueba: usa un correo con "admin" para panel administrador o "vendedor" para panel comercial.
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="p-3.5 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-start gap-2.5 text-xs text-[#1F2937]">
                <UserCheck className="w-4 h-4 text-[#047857] mt-0.5 shrink-0" strokeWidth={1.75} />
                <span>
                  <strong className="text-[#0B1F3A]">Verificación de identidad:</strong> tu número de cédula se valida para evitar cuentas duplicadas y proteger tus certificados académicos.
                </span>
              </div>

              {regError && (
                <div className="p-3.5 rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/25 flex items-center gap-2 text-xs text-[#DC2626] font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{regError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    placeholder="Ej. Valeria Castro"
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
                    value={regForm.cedula}
                    onChange={(e) => setRegForm({ ...regForm, cedula: e.target.value })}
                    placeholder="Ej. 1723904512"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    placeholder="valeria@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Teléfono celular
                  </label>
                  <input
                    type="tel"
                    required
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                    placeholder="+593 99 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Código de referido (opcional)
                  </label>
                  <input
                    type="text"
                    value={regForm.referralCode}
                    onChange={(e) =>
                      setRegForm({ ...regForm, referralCode: e.target.value.toUpperCase() })
                    }
                    placeholder="Ej. PARTNER-CAMILO26"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                    Curso de interés (opcional)
                  </label>
                  <select
                    value={regForm.interestCourseId}
                    onChange={(e) => setRegForm({ ...regForm, interestCourseId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]"
                  >
                    <option value="">Aún no lo sé</option>
                    {courses
                      .filter((c) => c.active)
                      .map((c) => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                      ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#047857] text-white text-sm font-medium hover:bg-[#065F46] transition-colors cursor-pointer"
              >
                Completar registro y verificar cuenta
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
