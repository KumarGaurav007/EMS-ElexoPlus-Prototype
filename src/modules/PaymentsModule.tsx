import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, XCircle, Clock, IndianRupee, Download } from 'lucide-react';

const PAYMENTS = [
  { id: 1, type: 'Order', ref: 'pay_O8xX2Kd9Q', vendor: 'Rahul Electronics', amount: 48500, status: 'paid', method: 'Razorpay', date: '2024-05-15 10:23' },
  { id: 2, type: 'Order', ref: 'pay_O8xQcKbF4', vendor: 'Priya Home Stores', amount: 6000, status: 'paid', method: 'Razorpay', date: '2024-05-15 09:45' },
  { id: 3, type: 'Distributor', ref: 'dp_VEN027_R1', vendor: 'Crown Electronics', amount: 25000, status: 'paid', method: 'Razorpay', date: '2024-05-14 18:12' },
  { id: 4, type: 'Order', ref: 'pay_O8xHqZf8T', vendor: 'Sneha Enterprises', amount: 0, status: 'pending', method: 'Awaiting', date: '2024-05-14 16:04' },
  { id: 5, type: 'Order', ref: 'pay_O8xGxRv7B', vendor: 'Karthik Traders', amount: 28750, status: 'paid', method: 'Razorpay', date: '2024-05-14 12:30' },
  { id: 6, type: 'Order', ref: 'pay_O8xCyPw3K', vendor: 'Meena Stores', amount: 0, status: 'failed', method: 'Razorpay', date: '2024-05-14 10:15' },
  { id: 7, type: 'Distributor', ref: 'dp_VEN031_R2', vendor: 'Delta Trading Co.', amount: 50000, status: 'paid', method: 'Razorpay', date: '2024-05-13 14:22' },
];

export function PaymentsModule() {
  const [filter, setFilter] = useState('all');
  const filtered = PAYMENTS.filter(p => filter === 'all' || p.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-slate-500 mt-1">Razorpay payments for orders & distributor fees.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-2xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition">
          <Download size={16}/> Reconcile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { l: 'Total Volume (30d)', v: '₹28.4L', grad: 'from-rose-500 to-orange-500' },
          { l: 'Successful', v: '892', grad: 'from-emerald-500 to-teal-500' },
          { l: 'Pending', v: '42', grad: 'from-amber-500 to-yellow-500' },
          { l: 'Failed', v: '8', grad: 'from-rose-600 to-pink-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm flex items-center gap-4 card-3d">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}>
              {i === 0 ? <IndianRupee size={20}/> : i === 1 ? <CheckCircle size={20}/> : i === 2 ? <Clock size={20}/> : <XCircle size={20}/>}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
              <p className="text-2xl font-black num-tabular">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h3 className="font-bold text-lg">Transaction Log</h3>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
              {['all','paid','pending','failed'].map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>{f}</button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {filtered.map((p, i) => (
              <motion.div key={p.id} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.04}}
                className="p-4 flex items-center justify-between flex-wrap gap-3 bg-slate-50 hover:bg-white rounded-2xl border border-transparent hover:border-rose-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    p.status === 'paid' ? 'bg-emerald-50 text-emerald-600' :
                    p.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                    'bg-rose-50 text-rose-600'
                  }`}>
                    {p.status === 'paid' ? <CheckCircle size={18}/> : p.status === 'pending' ? <Clock size={18}/> : <XCircle size={18}/>}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-sm">{p.vendor}</p>
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${p.type === 'Distributor' ? 'bg-rose-100 text-rose-700' : 'bg-orange-100 text-orange-700'}`}>{p.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 font-mono">{p.ref} · {p.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <p className="font-black text-lg num-tabular bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">₹{p.amount.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1 justify-end"><CreditCard size={10}/> {p.method}</p>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase ${
                    p.status === 'paid' ? 'bg-emerald-50 text-emerald-700' :
                    p.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                    'bg-rose-50 text-rose-700'
                  }`}>{p.status}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Razorpay status card */}
        <div className="rounded-[28px] p-6 shadow-xl text-white relative overflow-hidden"
          style={{background:"linear-gradient(135deg,#0b0f1a 0%,#4c0519 50%,#7c2d12 100%)"}}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-60" style={{background:"radial-gradient(circle,#ff6b1a,transparent 70%)"}}/>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-40" style={{background:"radial-gradient(circle,#e11d48,transparent 70%)"}}/>
          <div className="relative">
            <div className="flex items-center gap-2 mb-5">
              <CreditCard size={20} className="text-amber-300"/>
              <h3 className="font-black">Razorpay</h3>
              <span className="ml-auto text-[10px] font-black px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-dot"/>LIVE
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">Key ID</p>
                <p className="font-mono font-bold text-sm">rzp_live_xxx•••k8H</p>
              </div>
              <div className="flex justify-between text-sm"><span className="text-white/60">Currency</span><span className="font-black">INR</span></div>
              <div className="flex justify-between text-sm"><span className="text-white/60">Webhook</span><span className="font-black text-emerald-300">✓ Configured</span></div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-white/10">
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-[10px] text-white/50 font-black uppercase">Today</p>
                <p className="font-black text-lg">₹82,450</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-[10px] text-white/50 font-black uppercase">Success</p>
                <p className="font-black text-lg">98.2%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
