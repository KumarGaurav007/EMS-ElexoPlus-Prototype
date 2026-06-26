import { Users, Package, ShoppingCart, Wallet, TrendingUp, Activity, ArrowRight, CheckCircle2, AlertTriangle, Building2, Shield, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const revenueData = [
  { m: 'Jan', rev: 2.4, orders: 42 },
  { m: 'Feb', rev: 3.1, orders: 58 },
  { m: 'Mar', rev: 2.8, orders: 51 },
  { m: 'Apr', rev: 3.9, orders: 72 },
  { m: 'May', rev: 4.6, orders: 88 },
  { m: 'Jun', rev: 5.2, orders: 94 },
];

const barData = [
  { name: 'Fans', v: 45, c: '#e11d48' },
  { name: 'Heaters', v: 28, c: '#ff6b1a' },
  { name: 'Irons', v: 18, c: '#f59e0b' },
  { name: 'Mixers', v: 35, c: '#ec4899' },
  { name: 'Appl.', v: 22, c: '#8b5cf6' },
];

const recentOrders = [
  { id: '#ORD4892', customer: 'Rahul Electronics', amount: '₹48,500', status: 'Paid', color: 'emerald', date: '2 min ago' },
  { id: '#ORD4891', customer: 'Priya Home Stores', amount: '₹12,300', status: 'Shipped', color: 'sky', date: '15 min ago' },
  { id: '#ORD4890', customer: 'Amit Kirana', amount: '₹3,840', status: 'Processing', color: 'amber', date: '1 hour ago' },
  { id: '#ORD4889', customer: 'Sneha Enterprises', amount: '₹1,25,000', status: 'Pending', color: 'amber', date: '2 hours ago' },
  { id: '#ORD4888', customer: 'Karthik Traders', amount: '₹28,750', status: 'Paid', color: 'emerald', date: '3 hours ago' },
];

export function DashboardModule({ onNavigate }: { onNavigate: (t: string) => void }) {
  return (
    <div className="space-y-6">
      {/* Hero banner */}
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
        className="relative overflow-hidden rounded-[28px] p-8 md:p-10 text-white glow"
        style={{background:"linear-gradient(135deg,#0b0f1a 0%,#4c0519 45%,#7c2d12 100%)"}}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-50 animate-float"
          style={{background:"radial-gradient(circle,#ff6b1a,transparent 70%)"}}/>
        <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full blur-3xl opacity-40"
          style={{background:"radial-gradient(circle,#e11d48,transparent 70%)"}}/>
        <div className="absolute top-10 right-1/3 w-20 h-20 rounded-full blur-xl opacity-60 animate-float" style={{animationDelay:"-3s",background:"radial-gradient(circle,#fbbf24,transparent 70%)"}}/>

        <div className="relative grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-amber-300"/>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-200">Welcome back</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black leading-[1.05]">
              Hello, Admin<br/>
              <span className="brand-gradient">Let's ship today.</span>
            </h1>
            <p className="mt-3 text-slate-300 text-sm md:text-base max-w-md">
              You have <b className="text-white">14 orders</b> awaiting approval and <b className="text-white">8 new applications</b> from distributors.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={()=>onNavigate('orders')} className="btn-primary px-5 py-2.5 rounded-2xl text-sm flex items-center gap-2">
                Review Orders <ArrowRight size={16}/>
              </button>
              <button onClick={()=>onNavigate('distributors')} className="px-5 py-2.5 rounded-2xl text-sm font-bold bg-white/10 hover:bg-white/20 backdrop-blur transition flex items-center gap-2 border border-white/20">
                <Building2 size={16}/> Pending Vendors
              </button>
            </div>
          </div>

          {/* 3D Floating stat card */}
          <div className="relative h-52 hidden md:block">
            <motion.div animate={{y:[0,-10,0], rotate:[0,3,0]}} transition={{duration:5, repeat:Infinity, ease:'easeInOut'}}
              className="absolute right-0 top-0 w-52 p-5 rounded-3xl shadow-2xl"
              style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)", transform:"perspective(800px) rotateY(-15deg) rotateX(10deg)"}}>
              <Wallet className="text-white/80 mb-2" size={22}/>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/80">Revenue MTD</div>
              <div className="text-4xl font-black text-white num-tabular">₹48.2L</div>
              <div className="mt-2 flex items-center gap-1 text-emerald-200 text-xs font-bold">
                <TrendingUp size={14}/> +18.4%
              </div>
            </motion.div>
            <motion.div animate={{y:[0,-8,0], rotate:[0,-2,0]}} transition={{duration:6, repeat:Infinity, ease:'easeInOut', delay:-2}}
              className="absolute left-0 bottom-0 w-44 p-4 rounded-2xl bg-white text-slate-900 shadow-2xl"
              style={{transform:"perspective(800px) rotateY(10deg) rotateX(-5deg)"}}>
              <ShoppingCart className="mb-2 text-rose-600" size={20}/>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Orders Today</div>
              <div className="text-3xl font-black num-tabular">127</div>
              <div className="text-emerald-600 text-xs font-bold">+12 vs yesterday</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Distributors', value: '128', sub: '+12 this month', icon: Users, trend: '+12%', grad: 'from-rose-500 to-orange-500' },
          { label: 'Products Live', value: '342', sub: '8 added recently', icon: Package, trend: '+8', grad: 'from-orange-500 to-amber-500' },
          { label: 'Orders 30d', value: '1,284', sub: '+23% MoM', icon: ShoppingCart, trend: '+23%', grad: 'from-rose-600 to-pink-600' },
          { label: 'Revenue MTD', value: '₹48.2L', sub: '18.4% growth', icon: Wallet, trend: '+18%', grad: 'from-amber-500 to-yellow-500' },
        ].map((c,i) => (
          <motion.div key={i} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}
            className="relative card-3d bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm overflow-hidden">
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${c.grad}`}/>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center bg-gradient-to-br ${c.grad} text-white shadow-lg`}>
                  <c.icon size={20}/>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  <TrendingUp size={10}/> {c.trend}
                </span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{c.label}</p>
              <p className="text-3xl font-black text-slate-900 num-tabular mt-1">{c.value}</p>
              <p className="text-xs text-slate-500 mt-2">{c.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-xl">Revenue & Orders Trend</h3>
              <p className="text-xs text-slate-500">Last 6 months performance</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500"></div><span className="text-xs font-bold text-slate-600">Revenue (₹L)</span></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div><span className="text-xs font-bold text-slate-600">Orders</span></div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e11d48" stopOpacity={0.35}/>
                    <stop offset="100%" stopColor="#e11d48" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gOrd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9"/>
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:11, fontWeight:600 }}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:11 }}/>
                <Tooltip contentStyle={{borderRadius:'16px', border:'none', boxShadow:'0 25px 50px -12px rgba(0,0,0,0.15)'}}/>
                <Area type="monotone" dataKey="rev" stroke="#e11d48" strokeWidth={3} fill="url(#gRev)" activeDot={{r:6,strokeWidth:0}}/>
                <Area type="monotone" dataKey="orders" stroke="#f59e0b" strokeWidth={3} fill="url(#gOrd)" activeDot={{r:6,strokeWidth:0}}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category sales */}
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <h3 className="font-display font-bold text-xl mb-1">Category Breakdown</h3>
          <p className="text-xs text-slate-500 mb-4">Top product lines this month</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barSize={18}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:10, fill:'#64748b', fontWeight:600}}/>
                <Tooltip contentStyle={{borderRadius:'12px', border:'none'}}/>
                <Bar dataKey="v" radius={[8,8,0,0]}>
                  {barData.map((e,i)=>(<Cell key={i} fill={e.c}/>))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {barData.map(b=>(
              <div key={b.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{background:b.c}}/>
                  <span className="font-semibold text-slate-600">{b.name}</span>
                </div>
                <span className="font-black num-tabular">{b.v}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-xl">Recent Orders</h3>
            <button onClick={()=>onNavigate('orders')} className="text-xs font-black text-rose-600 flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight size={12}/>
            </button>
          </div>
          <div className="space-y-2">
            {recentOrders.map((o,i)=>(
              <motion.div key={o.id} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.07}}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-gradient-to-r hover:from-rose-50/50 hover:to-orange-50/50 transition-all cursor-pointer border border-transparent hover:border-rose-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-lg"
                    style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{o.id.slice(-2)}</div>
                  <div>
                    <p className="font-bold text-sm">{o.id}</p>
                    <p className="text-xs text-slate-500">{o.customer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-black text-sm num-tabular">{o.amount}</p>
                    <p className="text-[10px] text-slate-400">{o.date}</p>
                  </div>
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase bg-${o.color}-50 text-${o.color}-700`}>{o.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-rose-950 to-orange-900 rounded-[28px] p-6 shadow-xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-52 h-52 bg-rose-500/30 rounded-full blur-3xl"/>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl"/>
          <div className="relative">
            <div className="flex items-center gap-2 mb-5">
              <Activity size={18} className="text-amber-300"/>
              <h3 className="font-display font-bold text-lg">Live Activity</h3>
              <span className="ml-auto flex items-center gap-1 text-[10px] font-black text-emerald-300">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot"/> REAL-TIME
              </span>
            </div>
            <div className="space-y-3">
              {[
                { t: 'Payment captured', d: '#ORD4892 · ₹48,500', icon: CheckCircle2, c: 'emerald' },
                { t: 'New vendor signup', d: 'Acme Appliances', icon: Building2, c: 'amber' },
                { t: 'Low stock alert', d: 'EX-201 · 18 units', icon: AlertTriangle, c: 'rose' },
                { t: 'Warranty registered', d: 'SN-52841 · Rahul S.', icon: Shield, c: 'sky' },
                { t: 'Internship application', d: 'Ritika Singh · IITD', icon: Sparkles, c: 'violet' },
              ].map((a,i)=>(
                <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                  className="flex items-start gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-2xl cursor-pointer border border-white/5 backdrop-blur transition-all">
                  <div className={`p-2 rounded-xl bg-${a.c}-400/20 text-${a.c}-300 shrink-0`}><a.icon size={14}/></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{a.t}</p>
                    <p className="text-[11px] text-white/50">{a.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
