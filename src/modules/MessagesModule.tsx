import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, Phone, Trash2, Reply, Star } from 'lucide-react';

const MESSAGES = [
  { id: 1, name: 'Rahul Kumar', contact: '+91 98765 43210', email: 'rahul@example.com', message: 'Hi, I would like to know more about the distributor application process. Please share the details and required documents.', date: '2024-05-15 14:22', read: false, starred: true },
  { id: 2, name: 'Priya Sharma', contact: '+91 98765 11122', email: 'priya@designhub.in', message: 'Looking forward to partnering with Elexo. Can we schedule a call next week to discuss product pricing?', date: '2024-05-15 11:45', read: true, starred: false },
  { id: 3, name: 'Amit Enterprises', contact: '+91 98765 99988', email: 'amit@entp.com', message: 'Interested in bulk ordering of Fans and Heaters for upcoming season. Please send quotation.', date: '2024-05-14 18:12', read: false, starred: false },
  { id: 4, name: 'Sneha Rao', contact: '+91 98765 22233', email: 'sneha.rao@gmail.com', message: 'Query about the warranty registration for my product. Serial number SN-71293.', date: '2024-05-14 16:04', read: true, starred: true },
  { id: 5, name: 'Karthik Nair', contact: '+91 98765 33344', email: 'karthik@traders.in', message: 'Need follow up on order #ORD4888. When will it be shipped?', date: '2024-05-14 12:30', read: true, starred: false },
];

export function MessagesModule() {
  const [selected, setSelected] = useState(MESSAGES[0]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact Messages</h1>
        <p className="text-slate-500 mt-1">Inquiries from distributors and customers.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Total', v: '284', grad: 'from-rose-500 to-orange-500' },
          { l: 'Unread', v: '14', grad: 'from-amber-500 to-yellow-500' },
          { l: 'Starred', v: '6', grad: 'from-violet-500 to-fuchsia-500' },
          { l: 'This Week', v: '38', grad: 'from-emerald-500 to-teal-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm card-3d">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
            <p className={`text-3xl font-black bg-gradient-to-br bg-clip-text text-transparent ${s.grad}`} style={{WebkitTextFillColor:'transparent'}}>{s.v}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-3 shadow-sm">
          <div className="p-3 relative">
            <Search size={14} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input placeholder="Search..." className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 rounded-xl text-sm outline-none focus:border-rose-400"/>
          </div>
          <div className="space-y-1 mt-2 max-h-[560px] overflow-y-auto">
            {MESSAGES.map(m => (
              <button key={m.id} onClick={() => setSelected(m)}
                className={`w-full p-3 text-left rounded-2xl transition-colors ${selected.id === m.id ? 'bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100' : 'hover:bg-slate-50'}`}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0 shadow"
                    style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{m.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm truncate ${m.read ? 'text-slate-700' : 'font-black text-slate-900'}`}>{m.name}</p>
                      {!m.read && <span className="w-2 h-2 bg-rose-500 rounded-full shrink-0 ml-2"></span>}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{m.message.slice(0,50)}...</p>
                    <p className="text-[10px] text-slate-400 mt-1">{m.date.split(' ')[0]}</p>
                  </div>
                  {m.starred && <Star size={12} className="text-amber-500 fill-amber-500 shrink-0"/>}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white/90 backdrop-blur border border-white/60 rounded-[28px] shadow-sm overflow-hidden">
          {selected && (
            <motion.div key={selected.id} initial={{opacity:0}} animate={{opacity:1}}>
              <div className="p-6 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg"
                    style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{selected.name[0]}</div>
                  <div>
                    <h3 className="font-black text-lg">{selected.name}</h3>
                    <p className="text-xs text-slate-500">{selected.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-xl hover:bg-rose-50 text-slate-500 hover:text-rose-600"><Star size={18}/></button>
                  <button className="p-2 rounded-xl hover:bg-rose-50 text-slate-500 hover:text-rose-600"><Trash2 size={18}/></button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-5">
                  <span className="flex items-center gap-1"><Mail size={12}/> {selected.email}</span>
                  <span className="flex items-center gap-1"><Phone size={12}/> {selected.contact}</span>
                </div>
                <div className="text-slate-700 leading-relaxed bg-gradient-to-br from-rose-50/30 to-orange-50/30 rounded-2xl p-5 border border-rose-100/50">
                  {selected.message}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex gap-3">
                    <textarea placeholder="Write reply..." rows={3} className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-sm outline-none focus:border-rose-400 resize-none"/>
                    <button className="btn-primary flex items-center gap-2 px-5 rounded-2xl text-sm self-end py-3">
                      <Reply size={16}/> Reply
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
