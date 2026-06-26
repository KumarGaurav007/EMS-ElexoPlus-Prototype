import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Phone, Mail, MapPin, Calendar, Star, DollarSign, CheckCircle, Edit, Trash2, Search, Download, BarChart3, Activity } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  area: string;
  assigned_to: string;
  stage: 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Customer';
  total_orders: number;
  lifetime_value: number;
  last_contact: string;
  rating: number;
  notes: string;
}

const CUSTOMERS: Customer[] = [
  { id: 'CUST001', name: 'Rahul Sharma', company: 'Acme Appliances', email: 'rahul@acme.in', phone: '+91 98765 43210', city: 'Bangalore', area: 'North Bangalore', assigned_to: 'Arjun Verma', stage: 'Customer', total_orders: 24, lifetime_value: 285000, last_contact: '2024-05-15', rating: 4.8, notes: 'Key account — premium buyer' },
  { id: 'CUST002', name: 'Priya Nair', company: 'Priya Home Stores', email: 'priya@homestores.in', phone: '+91 98765 22233', city: 'Bangalore', area: 'South Bangalore', assigned_to: 'Vikram Reddy', stage: 'Customer', total_orders: 18, lifetime_value: 192000, last_contact: '2024-05-14', rating: 4.6, notes: 'Regular monthly buyer' },
  { id: 'CUST003', name: 'Amit Gupta', company: 'Amit Kirana', email: 'amit@kirana.in', phone: '+91 98765 99988', city: 'Bangalore', area: 'East Bangalore', assigned_to: 'Rohit Kapoor', stage: 'Negotiation', total_orders: 5, lifetime_value: 38500, last_contact: '2024-05-13', rating: 4.2, notes: 'Discussing bulk order for June' },
  { id: 'CUST004', name: 'Sneha Rao', company: 'Sneha Enterprises', email: 'sneha@entp.in', phone: '+91 98765 11122', city: 'Bangalore', area: 'Central Bangalore', assigned_to: 'Ankit Sharma', stage: 'Proposal', total_orders: 2, lifetime_value: 18500, last_contact: '2024-05-12', rating: 4.0, notes: 'Proposal sent — awaiting response' },
  { id: 'CUST005', name: 'Karthik Menon', company: 'Karthik Traders', email: 'karthik@traders.in', phone: '+91 98765 33344', city: 'Bangalore', area: 'South Bangalore', assigned_to: 'Vikram Reddy', stage: 'Qualified', total_orders: 0, lifetime_value: 0, last_contact: '2024-05-10', rating: 4.3, notes: 'Qualified — sent catalog' },
  { id: 'CUST006', name: 'Meena Iyer', company: 'Meena Stores', email: 'meena@stores.in', phone: '+91 98765 44455', city: 'Bangalore', area: 'West Bangalore', assigned_to: 'Suresh Kumar', stage: 'Lead', total_orders: 0, lifetime_value: 0, last_contact: '2024-05-08', rating: 3.8, notes: 'New lead from website' },
];

const STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Customer'];
const STAGE_COLORS: Record<string, string> = {
  Lead: '#94a3b8', Qualified: '#6366f1', Proposal: '#e11d48', Negotiation: '#ff6b1a', Customer: '#10b981'
};

export function CRMModule() {
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState('all');
  const [selected, setSelected] = useState<Customer | null>(CUSTOMERS[0]);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = CUSTOMERS.filter(c => {
    if (stage !== 'all' && c.stage !== stage) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.company.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pipeline = STAGES.map(s => ({
    stage: s,
    count: CUSTOMERS.filter(c => c.stage === s).length,
    value: CUSTOMERS.filter(c => c.stage === s).reduce((sum, c) => sum + c.lifetime_value, 0)
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Advanced CRM</h1>
          <p className="text-slate-500 mt-1">Customer relationship management, pipeline, and sales tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-2xl font-bold text-sm text-slate-700 hover:bg-slate-50">
            <Download size={16} /> Export
          </button>
          <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
            <Plus size={18} /> Add Customer
          </button>
        </div>
      </div>

      {/* Pipeline */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-black text-xl flex items-center gap-2">
            <BarChart3 size={20} className="text-rose-600" />
            Sales Pipeline
          </h3>
          <div className="text-right">
            <p className="text-xs text-slate-500">Total Pipeline Value</p>
            <p className="text-2xl font-black brand-gradient num-tabular">₹{(CUSTOMERS.reduce((s, c) => s + c.lifetime_value, 0) / 100000).toFixed(1)}L</p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3">
        {pipeline.map((p) => (
          <div key={p.stage} className="p-4 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all border border-transparent hover:border-rose-200">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: STAGE_COLORS[p.stage] }} />
                <span className="font-bold text-xs text-slate-700">{p.stage}</span>
              </div>
              <p className="text-3xl font-black num-tabular">{p.count}</p>
              <p className="text-xs text-slate-500 mt-1">₹{(p.value / 100000).toFixed(1)}L</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Customer list */}
        <div className="lg:col-span-2 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h3 className="font-display font-black text-xl flex items-center gap-2">
              <Users size={20} className="text-rose-600" />
              Customers ({filtered.length})
            </h3>
            <div className="flex gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-rose-400 w-40" />
              </div>
              <select value={stage} onChange={e => setStage(e.target.value)} className="bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-medium outline-none focus:border-rose-400">
                <option value="all">All Stages</option>
                {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {filtered.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                onClick={() => setSelected(c)}
                className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${selected?.id === c.id ? 'border-rose-500 bg-gradient-to-r from-rose-50 to-orange-50 shadow-md' : 'border-transparent bg-slate-50 hover:bg-white hover:shadow-md'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shadow shrink-0" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                      {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-sm truncate">{c.name}</p>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-lg" style={{ background: `${STAGE_COLORS[c.stage]}20`, color: STAGE_COLORS[c.stage] }}>{c.stage}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{c.company} · {c.city}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-500">
                        <span className="flex items-center gap-1"><DollarSign size={10} /> ₹{c.lifetime_value.toLocaleString('en-IN')}</span>
                        <span className="flex items-center gap-1"><Star size={10} className="text-amber-500 fill-amber-500" /> {c.rating}</span>
                        <span className="flex items-center gap-1"><Phone size={10} /> {c.phone.slice(-5)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] text-slate-400">{c.total_orders} orders</p>
                    <p className="text-xs font-bold text-rose-700">ASM: {c.assigned_to.split(' ')[0]}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Customer detail */}
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
          {selected ? (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-black text-xl flex items-center gap-2">
                  <Activity size={20} className="text-rose-600" />
                  Customer Detail
                </h3>
                <div className="flex gap-1">
                  <button className="p-2 rounded-xl hover:bg-slate-50 text-slate-500"><Edit size={14} /></button>
                  <button className="p-2 rounded-xl hover:bg-rose-50 text-rose-500"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="text-center mb-5 pb-5 border-b border-slate-100">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg mx-auto mb-3" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                  {selected.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <p className="font-black text-lg">{selected.name}</p>
                <p className="text-sm text-slate-500">{selected.company}</p>
                <span className="inline-block mt-2 text-[10px] font-black px-2.5 py-1 rounded-lg" style={{ background: `${STAGE_COLORS[selected.stage]}20`, color: STAGE_COLORS[selected.stage] }}>{selected.stage}</span>
              </div>

              <div className="space-y-3">
                <InfoRow icon={Mail} label="Email" value={selected.email} />
                <InfoRow icon={Phone} label="Phone" value={selected.phone} />
                <InfoRow icon={MapPin} label="Location" value={`${selected.area}, ${selected.city}`} />
                <InfoRow icon={Users} label="Assigned to" value={selected.assigned_to} />
                <InfoRow icon={DollarSign} label="Lifetime Value" value={`₹${selected.lifetime_value.toLocaleString('en-IN')}`} />
                <InfoRow icon={BarChart3} label="Total Orders" value={`${selected.total_orders} orders`} />
                <InfoRow icon={Star} label="Rating" value={`${selected.rating} / 5.0`} />
                <InfoRow icon={Calendar} label="Last Contact" value={selected.last_contact} />
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-rose-700 mb-1">Notes</p>
                <p className="text-sm text-slate-700">{selected.notes}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="p-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                  <Phone size={14} /> Call
                </button>
                <button className="p-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                  <Mail size={14} /> Email
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <Users size={48} className="mx-auto mb-3 opacity-50" />
              <p className="font-bold">Select a customer</p>
            </div>
          )}
        </div>
      </div>

      {/* Add modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl p-6">
            <h2 className="font-display text-xl font-black mb-5">Add New Customer</h2>
            <div className="grid grid-cols-2 gap-3">
              {['Name', 'Company', 'Email', 'Phone', 'City', 'Area'].map(label => (
                <div key={label}>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</label>
                  <input className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" placeholder={label} />
                </div>
              ))}
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Stage</label>
                <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                  {STAGES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Assigned To</label>
                <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                  {['Arjun Verma', 'Vikram Reddy', 'Rohit Kapoor', 'Suresh Kumar', 'Ankit Sharma'].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Notes</label>
              <textarea rows={3} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" placeholder="Customer notes..." />
            </div>
            <div className="flex justify-end gap-2 pt-4 mt-4 border-t border-slate-100">
              <button onClick={() => setShowAdd(false)} className="px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={() => setShowAdd(false)} className="btn-primary px-5 py-2.5 rounded-2xl text-sm font-black flex items-center gap-2"><CheckCircle size={16} /> Save Customer</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-white shadow-sm"><Icon size={12} className="text-rose-600" /></div>
        <span className="text-xs font-bold text-slate-600">{label}</span>
      </div>
      <span className="text-xs font-bold text-slate-800 text-right truncate max-w-[60%]">{value}</span>
    </div>
  );
}
