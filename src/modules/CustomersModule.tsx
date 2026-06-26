import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Shield, MapPin, Phone, Calendar, CheckCircle, Clock } from 'lucide-react';

const WARRANTIES = [
  { id: 1, product: 'Premium Ceiling Fan', serial: 'SN-52841-EX201', customer: 'Rahul Sharma', phone: '+91 98765 43210', city: 'Bangalore', purchase: '2024-01-15', end: '2026-01-15', dealer: 'Acme Appliances', status: 'active' },
  { id: 2, product: 'Mixer Grinder 750W', serial: 'SN-71293-EX412', customer: 'Priya Nair', phone: '+91 98765 22233', city: 'Chennai', purchase: '2024-02-20', end: '2026-02-20', dealer: 'Delta Trading', status: 'active' },
  { id: 3, product: 'Water Heater 15L', serial: 'SN-34567-EX521', customer: 'Amit Verma', phone: '+91 98765 99988', city: 'Delhi', purchase: '2023-08-10', end: '2030-08-10', dealer: 'Crown Electronics', status: 'active' },
  { id: 4, product: 'Electric Iron 1200W', serial: 'SN-90123-EX308', customer: 'Sneha Rao', phone: '+91 98765 11122', city: 'Mumbai', purchase: '2022-03-01', end: '2024-03-01', dealer: 'Bharat Distributors', status: 'expired' },
  { id: 5, product: 'Induction Cooktop', serial: 'SN-45678-EX418', customer: 'Karthik Nair', phone: '+91 98765 33344', city: 'Hyderabad', purchase: '2024-04-05', end: '2025-04-05', dealer: 'Fine Marketing', status: 'active' },
];

export function CustomersModule() {
  const [filter, setFilter] = useState('all');
  const filtered = WARRANTIES.filter(w => filter === 'all' || w.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Warranty & Customers</h1>
        <p className="text-slate-500 mt-1">Product warranty registrations and customer details.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Registrations', v: '2,847', grad: 'from-rose-500 to-orange-500' },
          { l: 'Active', v: '2,612', grad: 'from-emerald-500 to-teal-500' },
          { l: 'Expiring Soon', v: '34', grad: 'from-amber-500 to-yellow-500' },
          { l: 'Expired', v: '201', grad: 'from-slate-500 to-slate-700' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm card-3d">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
            <p className={`text-3xl font-black bg-gradient-to-br bg-clip-text text-transparent ${s.grad}`} style={{WebkitTextFillColor:'transparent'}}>{s.v}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input placeholder="Search by name, serial, city..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm w-80 outline-none focus:border-rose-400"/>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all','active','expired'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>{f}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((w, i) => (
            <motion.div key={w.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-rose-200 hover:shadow-lg transition-all card-3d">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-sm shadow"
                    style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{w.customer.split(' ').map(n=>n[0]).join('')}</div>
                  <div>
                    <p className="font-black text-sm">{w.customer}</p>
                    <p className="text-xs text-slate-400 font-mono">{w.serial}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase flex items-center gap-1 ${
                  w.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'
                }`}>
                  {w.status === 'active' ? <CheckCircle size={10}/> : <Clock size={10}/>}
                  {w.status}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-700 mb-3 bg-gradient-to-r from-rose-50 to-orange-50 p-2 rounded-lg">{w.product}</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1 text-slate-500"><Phone size={11}/> {w.phone}</div>
                <div className="flex items-center gap-1 text-slate-500"><MapPin size={11}/> {w.city}</div>
                <div className="flex items-center gap-1 text-slate-500"><Calendar size={11}/> Purchased {w.purchase}</div>
                <div className="flex items-center gap-1 text-slate-500"><Shield size={11}/> Till {w.end}</div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-black uppercase">Dealer</span>
                <span className="text-xs font-black text-slate-700">{w.dealer}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
