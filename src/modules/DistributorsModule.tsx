import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Download, Eye, FileCheck, MapPin, Phone, MoreVertical } from 'lucide-react';

const DISTRIBUTORS = [
  { code: 'VEN001', company: 'Acme Appliances', vendor_type: 'Distributor', city: 'Bangalore', state: 'Karnataka', gstin: '29ABCDE1234F1Z5', contact: 'Ravi Kumar', phone: '+91 98765 43210', status: 'Active', joined: '2024-01-15', turnover: '₹4.2L', products: 'Fans, Heaters, Mixers', retailers: 18 },
  { code: 'VEN014', company: 'Bharat Distributors', vendor_type: 'Wholesaler', city: 'Mumbai', state: 'Maharashtra', gstin: '27BCDEF2345G1Z6', contact: 'Sunita Shah', phone: '+91 98765 11122', status: 'Active', joined: '2024-03-22', turnover: '₹3.1L', products: 'Heaters, Iron', retailers: 24 },
  { code: 'VEN027', company: 'Crown Electronics', vendor_type: 'Retailer', city: 'Delhi', state: 'Delhi', gstin: '07CDEFG3456H1Z7', contact: 'Manish Gupta', phone: '+91 98765 99988', status: 'Pending', joined: '2024-05-10', turnover: '₹0', products: 'Fans', retailers: 0 },
  { code: 'VEN031', company: 'Delta Trading Co.', vendor_type: 'Distributor', city: 'Chennai', state: 'Tamil Nadu', gstin: '33DEFGH4567I1Z8', contact: 'Priya Nair', phone: '+91 98765 22233', status: 'Active', joined: '2024-02-08', turnover: '₹5.7L', products: 'All Categories', retailers: 32 },
  { code: 'VEN042', company: 'Elite Home Needs', vendor_type: 'Retailer', city: 'Pune', state: 'Maharashtra', gstin: '27EFGHI5678J1Z9', contact: 'Deepak Joshi', phone: '+91 98765 33344', status: 'Active', joined: '2024-04-01', turnover: '₹1.8L', products: 'Mixers, Irons', retailers: 6 },
  { code: 'VEN055', company: 'Fine Marketing', vendor_type: 'Distributor', city: 'Hyderabad', state: 'Telangana', gstin: '36FGHIJ6789K1Z0', contact: 'Anjali Reddy', phone: '+91 98765 44455', status: 'Suspended', joined: '2023-11-19', turnover: '₹0.9L', products: 'Fans, Heaters', retailers: 11 },
];

export function DistributorsModule() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const filtered = DISTRIBUTORS.filter(d => {
    if (filter !== 'all' && d.status.toLowerCase() !== filter) return false;
    if (search && !d.company.toLowerCase().includes(search.toLowerCase()) && !d.code.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Distributors</h1>
          <p className="text-slate-500 mt-1">Vendor onboarding, KYC, and documentation.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-2xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition">
            <Download size={16}/> Export
          </button>
          <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm">
            <Plus size={18}/> New Distributor
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Total Vendors', v: '128', grad: 'from-rose-500 to-orange-500' },
          { l: 'Active', v: '106', grad: 'from-emerald-500 to-teal-500' },
          { l: 'Pending KYC', v: '14', grad: 'from-amber-500 to-yellow-500' },
          { l: 'Suspended', v: '8', grad: 'from-slate-600 to-slate-800' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm card-3d relative overflow-hidden">
            <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full blur-xl opacity-20 bg-gradient-to-br ${s.grad}`}/>
            <div className="relative">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
              <p className={`text-3xl font-black bg-gradient-to-br bg-clip-text text-transparent ${s.grad}`} style={{WebkitTextFillColor:'transparent'}}>{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by vendor code or company..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium w-80 outline-none focus:border-rose-400"/>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all', 'active', 'pending', 'suspended'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-xl text-xs font-black capitalize transition ${
                  filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Vendor</th>
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Location</th>
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Contact</th>
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Products</th>
                <th className="pb-3 text-right text-[11px] font-black uppercase tracking-widest text-slate-400">Turnover</th>
                <th className="pb-3 text-center text-[11px] font-black uppercase tracking-widest text-slate-400">Status</th>
                <th className="pb-3 text-center text-[11px] font-black uppercase tracking-widest text-slate-400">Docs</th>
                <th/>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((d, i) => (
                <motion.tr key={d.code} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}} className="hover:bg-gradient-to-r hover:from-rose-50/30 hover:to-orange-50/30">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg"
                        style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{d.company[0]}</div>
                      <div>
                        <p className="font-bold text-sm">{d.company}</p>
                        <p className="text-xs text-slate-400 font-mono">{d.code} · {d.vendor_type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-1.5 text-sm"><MapPin size={12} className="text-rose-500"/> {d.city}</div>
                    <div className="text-xs text-slate-400">{d.state}</div>
                  </td>
                  <td className="py-4">
                    <p className="text-sm font-bold">{d.contact}</p>
                    <div className="flex gap-1 text-xs text-slate-400"><Phone size={10}/>{d.phone}</div>
                  </td>
                  <td className="py-4 text-xs text-slate-600 max-w-48">{d.products}</td>
                  <td className="py-4 text-right font-black text-sm num-tabular">{d.turnover}</td>
                  <td className="py-4 text-center">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase ${
                      d.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                      d.status === 'Pending' ? 'bg-amber-50 text-amber-700' :
                      'bg-rose-50 text-rose-700'
                    }`}>{d.status}</span>
                  </td>
                  <td className="py-4 text-center">
                    {d.status === 'Active' ? <FileCheck size={14} className="text-emerald-500 inline"/> : <span className="text-[10px] text-amber-600 font-bold">Pending</span>}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <button className="p-2 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg transition"><Eye size={14}/></button>
                      <button className="p-2 hover:bg-slate-100 text-slate-400 rounded-lg"><MoreVertical size={14}/></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
