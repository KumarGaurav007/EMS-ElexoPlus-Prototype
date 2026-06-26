import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Calendar, FileText, Wallet, Shield, LogOut, Menu, X, Bell, ChevronDown, Sparkles, CreditCard, AlertTriangle, Settings } from 'lucide-react';
import { Logo } from './components/Logo';
import { type User, type Role } from './data/employees';
import { LoginScreen } from './modules/LoginScreen';
import { DashboardHR } from './modules/DashboardHR';
import { EmployeeMaster } from './modules/EmployeeMaster';
import { AttendanceHR } from './modules/AttendanceHR';
import { LeaveHR } from './modules/LeaveHR';
import { PayrollModule } from './modules/PayrollModule';
import { PayslipModule } from './modules/PayslipModule';
import { ReportsHR } from './modules/ReportsHR';
import { SettingsHR } from './modules/SettingsHR';
import { AdvanceModule } from './modules/AdvanceModule';
import { CRMModule } from './modules/CRMModule';

interface NavItem {
  id: string;
  label: string;
  icon: any;
  roles: Role[];
  group: string;
}

const NAV: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin', 'HR', 'ASM', 'Sales'], group: 'Overview' },
  { id: 'employees', label: 'Employee Master', icon: Users, roles: ['Admin', 'HR'], group: 'Employee Mgmt' },
  { id: 'attendance', label: 'Attendance', icon: Calendar, roles: ['Admin', 'HR', 'ASM'], group: 'Employee Mgmt' },
  { id: 'leave', label: 'Leave Management', icon: FileText, roles: ['Admin', 'HR', 'ASM'], group: 'Employee Mgmt' },
  { id: 'payroll', label: 'Payroll Processing', icon: Wallet, roles: ['Admin', 'HR'], group: 'Payroll' },
  { id: 'payslip', label: 'Payslips & PDF', icon: CreditCard, roles: ['Admin', 'HR', 'ASM', 'Sales'], group: 'Payroll' },
  { id: 'advance', label: 'Advance / Loans', icon: AlertTriangle, roles: ['Admin', 'HR'], group: 'Payroll' },
  { id: 'reports', label: 'Statutory Reports', icon: Shield, roles: ['Admin', 'HR'], group: 'Compliance' },
  { id: 'settings', label: 'Settings', icon: Settings, roles: ['Admin'], group: 'System' },
  { id: 'crm', label: 'CRM', icon: Users, roles: ['Admin', 'HR', 'ASM'], group: 'Sales' },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  if (!user) {
    return <LoginScreen onLogin={(u) => { setUser(u); setActiveTab('dashboard'); }} />;
  }

  const visibleNav = NAV.filter(n => n.roles.includes(user.role));
  const groups = Array.from(new Set(visibleNav.map(n => n.group)));

  const renderModule = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardHR user={user} onNavigate={setActiveTab} />;
      case 'employees': return <EmployeeMaster />;
      case 'attendance': return <AttendanceHR />;
      case 'leave': return <LeaveHR />;
      case 'payroll': return <PayrollModule />;
      case 'payslip': return <PayslipModule />;
      case 'advance': return <AdvanceModule />;
      case 'reports': return <ReportsHR />;
      case 'settings': return <SettingsHR />;
      case 'crm': return <CRMModule />;
      default: return <DashboardHR user={user} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex mesh-bg">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-[76px]'} hidden md:flex flex-col shrink-0 transition-all duration-300 bg-white/75 backdrop-blur-2xl border-r border-slate-200/60 fixed h-screen z-40`}>
        <div className={`p-5 flex items-center gap-3 border-b border-slate-100 ${sidebarOpen ? '' : 'justify-center'}`}>
          <Logo size={40} withText={sidebarOpen} />
        </div>

        <nav className="flex-1 p-3 overflow-y-auto space-y-5">
          {groups.map(g => (
            <div key={g}>
              {sidebarOpen && (
                <div className="px-3 pb-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">{g}</div>
              )}
              <div className="space-y-1">
                {visibleNav.filter(n => n.group === g).map(item => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-semibold text-sm transition-all ${sidebarOpen ? '' : 'justify-center'} ${active ? 'sidebar-active' : 'text-slate-600 hover:bg-slate-100/80'}`}
                    >
                      {active && (
                        <motion.span layoutId="nav-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
                      )}
                      <item.icon size={19} className="shrink-0" />
                      {sidebarOpen && <span className="flex-1 text-left truncate">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-100 space-y-2">
          <div className={`rounded-2xl p-4 text-white overflow-hidden relative ${sidebarOpen ? '' : 'hidden'}`} style={{ background: "linear-gradient(135deg,#0b0f1a,#4c0519,#7c2d12)" }}>
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-60" style={{ background: "radial-gradient(circle,#ff6b1a,transparent 70%)" }} />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={14} className="text-amber-300" />
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-200">Role: {user.role}</span>
              </div>
              <p className="text-sm font-bold leading-tight">{user.name}</p>
              <p className="text-[10px] text-white/60 mt-1">{user.email}</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-full flex items-center justify-center p-2 rounded-xl text-slate-400 hover:bg-slate-100 transition">
            <Menu size={16} />
          </button>
        </div>
      </aside>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileNav && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileNav(false)} className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden" />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 md:hidden flex flex-col shadow-2xl">
              <div className="p-5 flex items-center justify-between border-b border-slate-100">
                <Logo size={36} withText />
                <button onClick={() => setMobileNav(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
              </div>
              <nav className="flex-1 p-3 overflow-y-auto">
                {visibleNav.map(item => (
                  <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileNav(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-semibold text-sm mb-1 ${activeTab === item.id ? 'sidebar-active' : 'text-slate-600 hover:bg-slate-100'}`}>
                    <item.icon size={18} /> {item.label}
                  </button>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <main className={`flex-1 min-w-0 transition-all duration-300 ${sidebarOpen ? 'md:ml-72' : 'md:ml-[76px]'}`}>
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-2xl border-b border-slate-200/60">
          <div className="px-6 md:px-8 py-4 flex items-center gap-4">
            <button onClick={() => setMobileNav(true)} className="md:hidden p-2 rounded-xl hover:bg-slate-100"><Menu size={20} /></button>

            <div className="flex-1">
              <h1 className="font-display text-xl font-black tracking-tight capitalize">{activeTab.replace(/-/g, ' ')}</h1>
              <p className="text-xs text-slate-500">Employee Management System · {user.role}</p>
            </div>

            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-emerald-700">System Live</span>
            </div>

            <button className="relative p-2.5 rounded-2xl hover:bg-slate-100 transition">
              <Bell size={18} className="text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
            </button>

            <button onClick={() => setShowProfile(!showProfile)} className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-2xl hover:bg-slate-100 transition">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-bold leading-tight">{user.name}</div>
                <div className="text-[10px] text-slate-500">{user.role}</div>
              </div>
              <ChevronDown size={12} className="text-slate-400" />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  className="absolute right-8 top-20 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                  <div className="p-5 border-b border-slate-100" style={{ background: "linear-gradient(135deg,#fff1f2,#fff7ed)" }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black shadow-lg mb-3" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                      {user.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                    </div>
                    <p className="font-black">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                    <span className="inline-block mt-2 text-[10px] font-black px-2 py-0.5 rounded-lg bg-rose-100 text-rose-700">{user.role}</span>
                  </div>
                  <div className="p-2">
                    <button onClick={() => setShowProfile(false)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      <FileText size={16} /> My Profile
                    </button>
                    <button onClick={() => { setUser(null); setShowProfile(false); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50">
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
