import { motion } from 'framer-motion';
import { Users, Calendar, FileText, Wallet, ArrowRight, Sparkles, Target, Trophy, BarChart3, MapPin, Zap, ChevronRight, Building2, Star, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell } from 'recharts';
import { EMPLOYEES, LEAVE_APPS, PAYROLL_RUNS, type User } from '../data/employees';

interface Props {
  user: User;
  onNavigate: (tab: string) => void;
}

// CRM data
const SALES_TEAM = [
  { id: 'EMP003', name: 'Arjun Verma', role: 'Sales Executive', area: 'North Bangalore', target: 500000, achieved: 385000, deals: 12, avg_order: 32083, rating: 4.7 },
  { id: 'EMP007', name: 'Vikram Reddy', role: 'Sales Executive', area: 'South Bangalore', target: 500000, achieved: 420000, deals: 14, avg_order: 30000, rating: 4.5 },
  { id: 'EMP008', name: 'Rohit Kapoor', role: 'Sales Executive', area: 'East Bangalore', target: 400000, achieved: 290000, deals: 9, avg_order: 32222, rating: 4.3 },
  { id: 'EMP009', name: 'Suresh Kumar', role: 'Sales Executive', area: 'West Bangalore', target: 400000, achieved: 310000, deals: 10, avg_order: 31000, rating: 4.4 },
  { id: 'EMP010', name: 'Ankit Sharma', role: 'Sales Executive', area: 'Central Bangalore', target: 300000, achieved: 225000, deals: 7, avg_order: 32142, rating: 4.6 },
];

const PIPELINE = [
  { stage: 'Leads', count: 142, value: 2850000, color: '#94a3b8' },
  { stage: 'Qualified', count: 87, value: 1950000, color: '#6366f1' },
  { stage: 'Proposal', count: 45, value: 1125000, color: '#e11d48' },
  { stage: 'Negotiation', count: 23, value: 680000, color: '#ff6b1a' },
  { stage: 'Won', count: 68, value: 1685000, color: '#10b981' },
];

const MONTHLY_SALES = [
  { m: 'Jan', revenue: 18.5, orders: 42, target: 20 },
  { m: 'Feb', revenue: 22.3, orders: 58, target: 20 },
  { m: 'Mar', revenue: 19.8, orders: 51, target: 20 },
  { m: 'Apr', revenue: 28.4, orders: 72, target: 25 },
  { m: 'May', revenue: 32.1, orders: 88, target: 30 },
  { m: 'Jun', revenue: 35.8, orders: 94, target: 35 },
];

const AREA_PERFORMANCE = [
  { area: 'North Bangalore', revenue: 8.5, orders: 24, target: 10, color: '#e11d48' },
  { area: 'South Bangalore', revenue: 9.2, orders: 28, target: 10, color: '#ff6b1a' },
  { area: 'East Bangalore', revenue: 6.4, orders: 19, target: 8, color: '#f59e0b' },
  { area: 'West Bangalore', revenue: 7.1, orders: 22, target: 8, color: '#8b5cf6' },
  { area: 'Central Bangalore', revenue: 5.2, orders: 15, target: 6, color: '#10b981' },
];

const CUSTOMER_INSIGHTS = [
  { label: 'New Customers', value: 124, sub: '+18%', icon: UserPlus, c: 'from-rose-500 to-orange-500' },
  { label: 'Repeat Orders', value: '68%', sub: 'of revenue', icon: RefreshCw, c: 'from-amber-500 to-yellow-500' },
  { label: 'Avg Order Value', value: '₹31,450', sub: '+12% MoM', icon: BarChart3, c: 'from-violet-500 to-fuchsia-500' },
  { label: 'Conversion Rate', value: '24.8%', sub: 'industry: 18%', icon: Percent, c: 'from-emerald-500 to-teal-500' },
];

// missing icon helper
function RefreshCw(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>
    </svg>
  );
}

export function DashboardHR({ user, onNavigate }: Props) {
  const activeEmp = EMPLOYEES.filter(e => e.status === 'Active').length;
  const pendingLeaves = LEAVE_APPS.filter(l => l.status === 'Pending').length;
  const latestPayroll = PAYROLL_RUNS.find(r => r.status === 'Paid');

  // Scope for Sales Executive
  const isSales = user.role === 'Sales';
  const isASM = user.role === 'ASM';
  const myArea = 'North Bangalore'; // simulated for the Sales Executive
  const myTeam = isASM ? SALES_TEAM : isSales ? [SALES_TEAM[0]] : SALES_TEAM;
  const myTarget = isSales ? SALES_TEAM[0].target : isASM ? 2100000 : 2500000;
  const myAchieved = isSales ? SALES_TEAM[0].achieved : isASM ? myTeam.reduce((s, t) => s + t.achieved, 0) : myTeam.reduce((s, t) => s + t.achieved, 0);
  const myPct = Math.round((myAchieved / myTarget) * 100);

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[28px] p-6 md:p-8 text-white shadow-xl"
        style={{ background: "linear-gradient(135deg,#0b0f1a 0%,#4c0519 50%,#7c2d12 100%)" }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-60 animate-float" style={{ background: "radial-gradient(circle,#ff6b1a,transparent 70%)" }} />
        <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full blur-3xl opacity-50 animate-float" style={{ animationDelay: '-2s', background: "radial-gradient(circle,#e11d48,transparent 70%)" }} />
        <div className="absolute top-10 right-1/3 w-16 h-16 rounded-full blur-2xl opacity-70 animate-float" style={{ animationDelay: '-1s', background: "radial-gradient(circle,#fbbf24,transparent 70%)" }} />

        <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Sparkles size={16} className="text-amber-300" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-200">
                {isSales ? 'Sales Executive Dashboard' : isASM ? 'Area Sales Manager — Team Overview' : 'Advanced CRM Dashboard'}
              </span>
              {isSales && (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-white/10 text-white/80 ml-2">{myArea}</span>
              )}
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black leading-[1.05] mb-3">
              Welcome back, {user.name.split(' ')[0]}<br/>
              <span className="brand-gradient">Let's close more deals today.</span>
            </h1>
            <p className="text-white/70 text-sm max-w-xl">
              {isSales
                ? `Your area ${myArea} is currently at ${myPct}% of monthly target. ${myPct >= 75 ? 'Great momentum — keep pushing!' : 'Focus on converting qualified leads to close the gap.'}`
                : isASM
                ? `You manage ${myTeam.length} Sales Executives across Bangalore. Team attainment: ${myPct}% of monthly target.`
                : `Advanced CRM view — monitor team performance, pipeline health, and area-wise attainment.`}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => onNavigate(isSales ? 'payslip' : 'payroll')} className="btn-primary px-5 py-2.5 rounded-2xl text-sm font-black flex items-center gap-2">
                {isSales ? 'View My Payslip' : 'Run Payroll'} <ArrowRight size={16} />
              </button>
              {isSales && (
                <button onClick={() => onNavigate('leave')} className="px-5 py-2.5 rounded-2xl text-sm font-bold bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 flex items-center gap-2">
                  Apply for Leave
                </button>
              )}
              {isASM && (
                <button onClick={() => onNavigate('employees')} className="px-5 py-2.5 rounded-2xl text-sm font-bold bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 flex items-center gap-2">
                  Manage Team
                </button>
              )}
            </div>
          </div>

          {/* Target ring */}
          <div className="relative w-48 h-48 mx-auto hidden md:block">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="url(#g1)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={`${(myPct / 100) * 238.76} 238.76`} transform="rotate(-90 50 50)" />
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e11d48" />
                  <stop offset="100%" stopColor="#ff6b1a" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Target Attainment</p>
              <p className="text-4xl font-black num-tabular">{myPct}%</p>
              <p className="text-[10px] text-white/60 mt-1">₹{(myAchieved / 100000).toFixed(1)}L / ₹{(myTarget / 100000).toFixed(1)}L</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Customer insights KPI */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {CUSTOMER_INSIGHTS.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="relative bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm card-3d overflow-hidden">
            <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${c.c}`} />
            <div className="relative">
              <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${c.c} text-white shadow-lg w-fit mb-3`}><c.icon size={18} /></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{c.label}</p>
              <p className="text-3xl font-black num-tabular mt-1">{c.value}</p>
              <p className="text-xs text-emerald-600 font-bold mt-1">{c.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sales chart + Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <h3 className="font-display font-black text-xl flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
                Sales Performance — Revenue vs Target
              </h3>
              <p className="text-xs text-slate-500">Monthly revenue (₹ Lakhs) and target attainment</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-rose-500" /><span className="font-bold text-slate-600">Revenue</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500" /><span className="font-bold text-slate-600">Target</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span className="font-bold text-slate-600">Orders</span></div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_SALES}>
                <defs>
                  <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e11d48" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#e11d48" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gTgt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#e11d48" strokeWidth={3} fill="url(#gRev)" activeDot={{ r: 6, strokeWidth: 0 }} />
                <Area type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 6" fill="url(#gTgt)" activeDot={{ r: 5, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pipeline */}
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-black text-xl flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
              Sales Pipeline
            </h3>
            <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-rose-50 text-rose-700">Live</span>
          </div>
          <div className="space-y-2">
            {PIPELINE.map((p, i) => {
              const pct = Math.round((p.value / 825000) * 100);
              return (
                <div key={i} className="p-3 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                      <span className="font-bold text-sm">{p.stage}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-sm num-tabular">{p.count}</p>
                      <p className="text-[10px] text-slate-500">₹{(p.value / 100000).toFixed(1)}L</p>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: p.color }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 p-3 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100 text-center">
            <p className="text-[10px] font-black uppercase tracking-widest text-rose-700">Total Pipeline Value</p>
            <p className="text-2xl font-black brand-gradient num-tabular">₹8.25L</p>
          </div>
        </div>
      </div>

      {/* Area Performance + Team Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-black text-xl flex items-center gap-2">
              <MapPin size={20} className="text-rose-600" />
              {isSales ? 'My Area Performance' : 'Area-wise Performance'}
            </h3>
            <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-100 text-slate-600">MTD</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={isSales ? [AREA_PERFORMANCE[0]] : AREA_PERFORMANCE} layout="vertical">
                <CartesianGrid strokeDasharray="4 4" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis dataKey="area" type="category" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} width={120} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                <Bar dataKey="revenue" radius={[0, 8, 8, 0]}>
                  {(isSales ? [AREA_PERFORMANCE[0]] : AREA_PERFORMANCE).map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-black text-xl flex items-center gap-2">
              <Trophy size={20} className="text-amber-500" />
              {isSales ? 'My Performance' : 'Team Leaderboard'}
            </h3>
            <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-amber-50 text-amber-700">Top Performers</span>
          </div>
          <div className="space-y-2">
            {myTeam.slice(0, 5).map((t, i) => {
              const pct = Math.round((t.achieved / t.target) * 100);
              return (
                <div key={t.id} className="p-3 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-white shadow ${
                    i === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600' :
                    i === 1 ? 'bg-gradient-to-br from-slate-400 to-slate-600' :
                    i === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                    'bg-gradient-to-br from-slate-300 to-slate-500'
                  }`}>{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold text-sm truncate">{t.name}</p>
                      <div className="flex items-center gap-2 text-xs">
                        <Star size={12} className="text-amber-500 fill-amber-500" />
                        <span className="font-bold text-slate-600">{t.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#e11d48,#ff6b1a)" }} />
                      </div>
                      <span className="text-[10px] font-black text-rose-700 whitespace-nowrap">{pct}%</span>
                    </div>
                    <div className="flex items-center justify-between mt-1.5 text-[10px] text-slate-500">
                      <span>{t.deals} deals · Avg ₹{t.avg_order.toLocaleString('en-IN')}</span>
                      <span className="font-bold num-tabular">₹{(t.achieved / 100000).toFixed(1)}L</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* HR / Payroll cards (only for non-sales) */}
      {!isSales && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { l: 'Active Employees', v: activeEmp, sub: `${EMPLOYEES.length} total`, icon: Users, grad: 'from-rose-500 to-orange-500', action: () => onNavigate('employees') },
            { l: 'Leave Requests', v: pendingLeaves, sub: 'awaiting approval', icon: FileText, grad: 'from-violet-500 to-fuchsia-500', action: () => onNavigate('leave') },
            { l: 'Latest Payroll', v: latestPayroll ? `₹${(latestPayroll.total_net / 100000).toFixed(1)}L` : '—', sub: latestPayroll ? `${latestPayroll.month} ${latestPayroll.year}` : 'Draft', icon: Wallet, grad: 'from-amber-500 to-yellow-500', action: () => onNavigate('payroll') },
          ].map((c, i) => (
            <motion.button key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              onClick={c.action}
              className="relative bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm card-3d text-left overflow-hidden group">
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${c.grad}`} />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${c.grad} text-white shadow-lg w-fit mb-3`}><c.icon size={20} /></div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{c.l}</p>
                  <p className="text-3xl font-black num-tabular mt-1">{c.v}</p>
                  <p className="text-xs text-slate-500 mt-1">{c.sub}</p>
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(isSales
          ? [
              { t: 'My Payslips', icon: FileText, grad: 'from-rose-500 to-orange-500', action: () => onNavigate('payslip') },
              { t: 'Apply Leave', icon: Calendar, grad: 'from-amber-500 to-yellow-500', action: () => onNavigate('leave') },
              { t: 'My Targets', icon: Target, grad: 'from-violet-500 to-fuchsia-500', action: () => onNavigate('dashboard') },
              { t: 'Contact HR', icon: Building2, grad: 'from-emerald-500 to-teal-500', action: () => onNavigate('settings') },
            ]
          : [
              { t: 'Add Employee', icon: UserPlus, grad: 'from-rose-500 to-orange-500', action: () => onNavigate('employees') },
              { t: 'Run Payroll', icon: Zap, grad: 'from-amber-500 to-yellow-500', action: () => onNavigate('payroll') },
              { t: 'Generate Reports', icon: BarChart3, grad: 'from-violet-500 to-fuchsia-500', action: () => onNavigate('reports') },
              { t: 'System Settings', icon: Settings, grad: 'from-emerald-500 to-teal-500', action: () => onNavigate('settings') },
            ]
        ).map((a, i) => (
          <button key={i} onClick={a.action}
            className="p-5 rounded-2xl text-white text-left shadow-lg hover:scale-[1.03] transition-transform card-3d relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${a.grad === 'from-rose-500 to-orange-500' ? '#e11d48,#ff6b1a' : a.grad === 'from-amber-500 to-yellow-500' ? '#d97706,#f59e0b' : a.grad === 'from-violet-500 to-fuchsia-500' ? '#7c3aed,#ec4899' : '#059669,#14b8a6'})` }}>
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20 blur-2xl" />
            <div className="relative">
              <div className="p-2.5 rounded-xl bg-white/20 w-fit mb-3"><a.icon size={18} /></div>
              <p className="font-black text-sm">{a.t}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// missing icon helpers
function UserPlus(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>
    </svg>
  );
}
function Settings(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2.83l-.06.06a1.65 1.65 0 0 0-1.82.33 1.65 1.65 0 0 0-1.11 2.68 2 2 0 0 1-3.5 3.5 2 2 0 0 1 2.68-1.11 1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.11-2.68 2 2 0 0 1-3.5-3.5 2 2 0 0 1 2.68 1.11 1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0 .33-1.82l-.06-.06a2 2 0 0 1 0-2.83-2.83l.06-.06a1.65 1.65 0 0 0 1.82-.33 1.65 1.65 0 0 0 1.11-2.68 2 2 0 0 1 3.5-3.5 2 2 0 0 1-2.68-1.11 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1-2.83 2.83l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1.11 2.68 2 2 0 0 1 3.5 3.5 2 2 0 0 1-2.68 1.11z"/>
    </svg>
  );
}
