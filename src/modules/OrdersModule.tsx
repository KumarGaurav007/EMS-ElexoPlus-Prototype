import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Truck, CreditCard, Package, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

const ORDERS = [
  { id: 4892, rp_oid: 'pay_O8xX2Kd9Q', customer: 'Rahul Electronics', total: 48500, status: 'Paid', items: 3, advance: 48500, cod: 0, tracking: 'DVN123456789', date: '2024-05-15 10:23' },
  { id: 4891, rp_oid: 'pay_O8xQcKbF4', customer: 'Priya Home Stores', total: 12300, status: 'Shipped', items: 2, advance: 6000, cod: 6300, tracking: 'DVN987654321', date: '2024-05-15 09:45' },
  { id: 4890, rp_oid: 'pay_O8xLpMn2W', customer: 'Amit Kirana', total: 3840, status: 'Processing', items: 1, advance: 0, cod: 3840, tracking: null, date: '2024-05-14 18:12' },
  { id: 4889, rp_oid: 'pay_O8xHqZf8T', customer: 'Sneha Enterprises', total: 125000, status: 'Pending', items: 8, advance: 0, cod: 125000, tracking: null, date: '2024-05-14 16:04' },
  { id: 4888, rp_oid: 'pay_O8xGxRv7B', customer: 'Karthik Traders', total: 28750, status: 'Paid', items: 5, advance: 28750, cod: 0, tracking: 'DVN556677889', date: '2024-05-14 12:30' },
  { id: 4887, rp_oid: 'pay_O8xCyPw3K', customer: 'Meena Stores', total: 7420, status: 'Failed', items: 2, advance: 0, cod: 7420, tracking: null, date: '2024-05-14 10:15' },
  { id: 4886, rp_oid: 'pay_O8xAjYu9M', customer: 'Vignesh Hardware', total: 56000, status: 'Delivered', items: 6, advance: 28000, cod: 28000, tracking: 'DVN112233445', date: '2024-05-13 14:22' },
];

const COLORS: Record<string,string> = {
  Paid:'emerald', Pending:'amber', Processing:'rose', Shipped:'sky', Delivered:'violet', Failed:'rose', Cancelled:'slate'
};

export function OrdersModule() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const filtered = ORDERS.filter(o => {
    if (filter !== 'all' && o.status.toLowerCase() !== filter) return false;
    if (search && !o.customer.toLowerCase().includes(search.toLowerCase()) && !String(o.id).includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-slate-500 mt-1">Payments, shipments, and order lifecycle.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl">
          <CreditCard size={16} className="text-emerald-600"/>
          <span className="text-xs font-black text-emerald-700">Razorpay Connected</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Orders', v: '1,284', icon: Package, grad: 'from-rose-500 to-orange-500' },
          { l: 'Paid', v: '892', icon: CheckCircle, grad: 'from-emerald-500 to-teal-500' },
          { l: 'Pending', v: '218', icon: Clock, grad: 'from-amber-500 to-yellow-500' },
          { l: 'Failed', v: '42', icon: XCircle, grad: 'from-rose-600 to-pink-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm flex items-center gap-4 card-3d">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}><s.icon size={20}/></div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
              <p className="text-2xl font-black num-tabular">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm w-80 outline-none focus:border-rose-400"/>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl flex-wrap">
            {['all','paid','pending','processing','shipped','delivered','failed'].map(s => (
              <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === s ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>{s}</button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((o, i) => {
            const c = COLORS[o.status];
            return (
              <motion.div key={o.id} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.04}}
                className="p-4 bg-slate-50 hover:bg-white rounded-2xl border border-transparent hover:border-rose-200 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white flex items-center justify-center shadow-lg`}>
                      {o.status === 'Paid' ? <CheckCircle size={22}/> : o.status === 'Failed' ? <XCircle size={22}/> : o.status === 'Shipped' || o.status === 'Delivered' ? <Truck size={22}/> : o.status === 'Pending' ? <AlertCircle size={22}/> : <Clock size={22}/>}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-black">Order #{o.id}</p>
                        <span className="text-[10px] font-mono text-slate-400">{o.rp_oid}</span>
                      </div>
                      <p className="text-xs text-slate-500">{o.customer} · {o.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="text-center"><p className="text-[10px] font-black text-slate-400 uppercase">Items</p><p className="font-black">{o.items}</p></div>
                    {o.tracking && <div className="text-center"><p className="text-[10px] font-black text-slate-400 uppercase">Track</p><p className="font-mono font-bold text-xs">{o.tracking}</p></div>}
                    <div className="text-right">
                      <p className="font-black text-lg num-tabular bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">₹{o.total.toLocaleString('en-IN')}</p>
                      {o.cod > 0 && <p className="text-[10px] font-black text-amber-600">COD ₹{o.cod.toLocaleString('en-IN')}</p>}
                    </div>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase bg-${c}-50 text-${c}-700`}>{o.status}</span>
                    <button className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg"><Eye size={16}/></button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
