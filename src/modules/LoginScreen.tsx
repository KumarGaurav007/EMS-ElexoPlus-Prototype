import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck, FileText, Wallet } from 'lucide-react';
import { Logo } from '../components/Logo';
import { USERS, type Role, type User } from '../data/employees';

interface Props {
  onLogin: (user: User) => void;
}

const ROLE_INFO: Record<Role, { title: string; color: string; features: string[] }> = {
  Admin: {
    title: 'Full Control',
    color: 'from-rose-500 to-orange-500',
    features: ['All modules access', 'User & role management', 'System settings', 'Payroll processing'],
  },
  HR: {
    title: 'People Operations',
    color: 'from-violet-500 to-fuchsia-500',
    features: ['Employee master data', 'Attendance & leave', 'Payroll approval', 'Compliance reports'],
  },
  ASM: {
    title: 'Area Sales Manager',
    color: 'from-amber-500 to-yellow-500',
    features: ['Team attendance', 'Leave approvals', 'Payslip access', 'Sales reports'],
  },
  Sales: {
    title: 'Sales Executive',
    color: 'from-emerald-500 to-teal-500',
    features: ['Self-service portal', 'View payslips', 'Apply for leave', 'Incentive tracker'],
  },
};

export function LoginScreen({ onLogin }: Props) {
  const [email, setEmail] = useState('admin@elexoplus.com');
  const [password, setPassword] = useState('admin123');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>('Admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password. Please try again.');
      }
      setLoading(false);
    }, 600);
  };

  const quickLogin = (role: Role) => {
    const user = USERS.find(u => u.role === role);
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
      setSelectedRole(role);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Left: Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 text-white overflow-hidden" style={{ background: "linear-gradient(135deg,#0b0f1a 0%,#4c0519 50%,#7c2d12 100%)" }}>
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-60 animate-float" style={{ background: "radial-gradient(circle,#ff6b1a,transparent 70%)" }} />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-50 animate-float" style={{ animationDelay: '-3s', background: "radial-gradient(circle,#e11d48,transparent 70%)" }} />
        <div className="absolute top-1/3 right-1/4 w-20 h-20 rounded-full blur-2xl opacity-70 animate-float" style={{ animationDelay: '-1.5s', background: "radial-gradient(circle,#fbbf24,transparent 70%)" }} />

        <div className="relative">
          <Logo size={56} withText />
        </div>

        <div className="relative max-w-md">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-amber-300" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-200">Employee Management System</span>
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.05] mb-4">
              Manage your<br/>
              <span className="brand-gradient">entire workforce</span><br/>
              in one place.
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Complete HR, payroll, attendance, and compliance suite for modern Indian enterprises.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="grid grid-cols-2 gap-3 mt-10">
            {[
              { icon: FileText, label: 'Employee Master', value: 'Complete profiles' },
              { icon: FileText, label: 'Payroll', value: 'Automated processing' },
              { icon: Wallet, label: 'Payslips', value: 'PDF generation' },
              { icon: ShieldCheck, label: 'Compliance', value: 'PF/ESI/PT/TDS' },
            ].map((f, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 transition">
                <f.icon size={18} className="text-amber-300 mb-2" />
                <p className="text-sm font-bold">{f.label}</p>
                <p className="text-[11px] text-white/50">{f.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative text-xs text-white/40">
          © {new Date().getFullYear()} ElexoPlus · Secure & audited access
        </div>
      </div>

      {/* Right: Login form */}
      <div className="flex items-center justify-center p-6 md:p-12 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo size={50} withText />
          </div>

          <div className="mb-8">
            <h2 className="font-display text-3xl font-black tracking-tight mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Sign in to access the Employee Management System</p>
          </div>

          {/* Role quick switch */}
          <div className="mb-6">
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-3">Quick role preview</p>
            <div className="grid grid-cols-4 gap-2">
              {(['Admin', 'HR', 'ASM', 'Sales'] as Role[]).map(r => (
                <button key={r} onClick={() => quickLogin(r)}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all border ${selectedRole === r
                    ? 'text-white border-transparent shadow-lg scale-105'
                    : 'text-slate-600 border-slate-200 hover:border-rose-200 hover:text-rose-600'}`}
                  style={selectedRole === r ? { background: "linear-gradient(135deg,#e11d48,#ff6b1a)" } : {}}>
                  {r}
                </button>
              ))}
            </div>
            <div className={`mt-3 p-3 rounded-2xl bg-gradient-to-r ${ROLE_INFO[selectedRole].color} text-white text-xs`}>
              <p className="font-black mb-1">{selectedRole} · {ROLE_INFO[selectedRole].title}</p>
              <p className="text-white/80">{ROLE_INFO[selectedRole].features.join(' · ')}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Email Address</label>
              <div className="mt-2 relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400 focus:bg-white transition-all"
                  placeholder="you@elexoplus.com" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Password</label>
              <div className="mt-2 relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 pl-12 pr-12 py-3.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400 focus:bg-white transition-all"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-600">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
                {error}
              </motion.div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500" />
                Remember me
              </label>
              <a href="#" className="font-bold text-rose-600 hover:text-rose-700">Forgot password?</a>
            </div>

            <button type="submit" disabled={loading}
              className="w-full btn-primary py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 disabled:opacity-70">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100">
            <p className="text-xs font-bold text-rose-700 mb-2">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div className="p-2 bg-white rounded-lg"><b>Admin:</b> admin@elexoplus.com / admin123</div>
              <div className="p-2 bg-white rounded-lg"><b>HR:</b> hr@elexoplus.com / hr123</div>
              <div className="p-2 bg-white rounded-lg"><b>ASM:</b> asm@elexoplus.com / asm123</div>
              <div className="p-2 bg-white rounded-lg"><b>Sales:</b> sales@elexoplus.com / sales123</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
