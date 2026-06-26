import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Package, Boxes, QrCode, Layers, AlertTriangle } from 'lucide-react';

const PRODUCTS = [
  { id: 1, item_code: 'EX-201', name: 'Premium Ceiling Fan 1200mm', category: 'Fans', price: 2499, stock: 847, batches: 12, warranty: 24, status: 'In Stock', img: 'https://images.unsplash.com/photo-1565374790951-194124a512c5?w=400' },
  { id: 2, item_code: 'EX-215', name: 'Room Heater 2000W ISI', category: 'Heaters', price: 3299, stock: 23, batches: 4, warranty: 12, status: 'Low Stock', img: 'https://images.unsplash.com/photo-1603618379143-9dbd1b669e4c?w=400' },
  { id: 3, item_code: 'EX-308', name: 'Electric Iron 1200W', category: 'Irons', price: 899, stock: 412, batches: 8, warranty: 12, status: 'In Stock', img: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400' },
  { id: 4, item_code: 'EX-412', name: 'Mixer Grinder 750W 3-Jar', category: 'Kitchen', price: 4599, stock: 189, batches: 6, warranty: 24, status: 'In Stock', img: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400' },
  { id: 5, item_code: 'EX-418', name: 'Induction Cooktop 2000W', category: 'Kitchen', price: 2799, stock: 0, batches: 0, warranty: 12, status: 'Out of Stock', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400' },
  { id: 6, item_code: 'EX-521', name: 'Water Heater 15L 5-Star', category: 'Appliances', price: 8999, stock: 67, batches: 3, warranty: 84, status: 'In Stock', img: 'https://images.unsplash.com/photo-1591736163-1c69b164de66?w=400' },
  { id: 7, item_code: 'EX-605', name: 'LED Bulb 9W Pack of 4', category: 'Lighting', price: 599, stock: 2104, batches: 5, warranty: 12, status: 'In Stock', img: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=400' },
  { id: 8, item_code: 'EX-220', name: 'Pedestal Fan High Speed', category: 'Fans', price: 3199, stock: 18, batches: 2, warranty: 24, status: 'Low Stock', img: 'https://images.unsplash.com/photo-1565374790951-194124a512c5?w=400' },
];

export function ProductsModule() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');
  const cats = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const filtered = PRODUCTS.filter(p => {
    if (cat !== 'all' && p.category !== cat) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.item_code.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-slate-500 mt-1">Catalog, batches, serials & inventory.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm">
          <Plus size={18}/> Add Product
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'SKUs', v: '342', icon: Package, grad: 'from-rose-500 to-orange-500' },
          { l: 'Batches', v: '87', icon: Layers, grad: 'from-orange-500 to-amber-500' },
          { l: 'Serials', v: '3,656', icon: QrCode, grad: 'from-rose-600 to-pink-600' },
          { l: 'Low Stock', v: '11', icon: AlertTriangle, grad: 'from-amber-500 to-yellow-500' },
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
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm w-80 outline-none focus:border-rose-400"/>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl flex-wrap">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-xl text-xs font-black transition ${cat === c ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>
                {c === 'all' ? 'All' : c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-rose-200 hover:shadow-xl transition-all cursor-pointer card-3d">
              <div className="relative h-40 overflow-hidden" style={{background:"linear-gradient(135deg,#fff1f2,#fff7ed)"}}>
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }}/>
                <div className="absolute top-3 left-3 font-mono text-[10px] font-black bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-slate-700">{p.item_code}</div>
                <span className={`absolute top-3 right-3 text-[10px] font-black px-2 py-1 rounded-lg uppercase ${
                  p.status === 'In Stock' ? 'bg-emerald-500 text-white' :
                  p.status === 'Low Stock' ? 'bg-amber-500 text-white' :
                  'bg-slate-800 text-white'
                }`}>{p.status}</span>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-black text-rose-600 uppercase tracking-wider">{p.category}</p>
                <p className="font-bold text-sm mt-1 leading-tight line-clamp-2 min-h-[40px]">{p.name}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xl font-black brand-gradient num-tabular">₹{p.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-1 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 text-[9px] text-slate-400 font-black uppercase"><Boxes size={9}/>STK</div>
                    <div className="text-sm font-black num-tabular">{p.stock}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-400 font-black uppercase">BATCH</div>
                    <div className="text-sm font-black">{p.batches}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-slate-400 font-black uppercase">WAR</div>
                    <div className="text-sm font-black">{p.warranty}m</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
