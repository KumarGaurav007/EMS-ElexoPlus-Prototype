import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Plus, CheckCircle, XCircle, User } from 'lucide-react';
import { LEAVE_APPS, EMPLOYEES, type LeaveApplication } from '../data/employees';

export function LeaveHR() {
  const [apps, setApps] = useState<LeaveApplication[]>(LEAVE_APPS);
  const [filter, setFilter] = useState('all');
  const [showApply, setShowApply] = useState(false);

  const filtered = apps.filter(a => filter === 'all' || a.status.toLowerCase() === filter);

  const updateStatus = (id: string, status: LeaveApplication['status']) => {
    setApps(apps.map(a => a.id === id ? { ...a, status, approved_by: 'HR Priya' } : a));
  };

  const total = { cl: 8, el: 15, sl: 10 };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leave Management</h1>
          <p className="text-slate-500 mt-1">Leave types, accruals, encashment, carry forward.</p>
        </div>
        <button onClick={() => setShowApply(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
          <Plus size={18} /> Apply for Leave
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { l: 'Casual Leave (CL)', v: total.cl, c: 'from-rose-500 to-orange-500', sub: 'Accrued monthly' },
          { l: 'Earned Leave (EL)', v: total.el, c: 'from-amber-500 to-yellow-500', sub: 'Carry forward allowed' },
          { l: 'Sick Leave (SL)', v: total.sl, c: 'from-violet-500 to-fuchsia-500', sub: 'Encashable on exit' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="relative bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm card-3d overflow-hidden">
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${s.c}`} />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.c} text-white shadow-lg`}><Calendar size={20} /></div>
                <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-slate-100 text-slate-600">Per Employee</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.l}</p>
              <p className="text-5xl font-black text-slate-900 num-tabular mt-1">{s.v}</p>
              <p className="text-xs text-slate-500 mt-1">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-black text-xl">Leave Applications</h3>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all', 'pending', 'approved', 'rejected'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((l, i) => (
            <motion.div key={l.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all border border-transparent hover:border-rose-100">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg"
                    style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                    <User size={18} />
                  </div>
                  <div>
                    <p className="font-black text-sm">{l.emp_name} <span className="text-xs text-slate-400 font-mono ml-2">{l.emp_id}</span></p>
                    <p className="text-sm text-slate-600 mt-1"><b>{l.type}</b> · {l.from} → {l.to} · <b>{l.days} days</b></p>
                    <p className="text-xs text-slate-500 mt-1">Reason: {l.reason}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Applied: {l.applied_on}{l.approved_by ? ` · Approved by: ${l.approved_by}` : ''}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-black px-3 py-1.5 rounded-lg uppercase ${
                    l.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' :
                    l.status === 'Rejected' ? 'bg-rose-50 text-rose-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>{l.status}</span>
                  {l.status === 'Pending' && (
                    <div className="flex gap-1">
                      <button onClick={() => updateStatus(l.id, 'Approved')} className="p-2 rounded-xl bg-emerald-500 text-white hover:scale-105 transition-transform"><CheckCircle size={14} /></button>
                      <button onClick={() => updateStatus(l.id, 'Rejected')} className="p-2 rounded-xl bg-rose-500 text-white hover:scale-105 transition-transform"><XCircle size={14} /></button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Apply modal */}
      {showApply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowApply(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white w-full max-w-lg rounded-[28px] shadow-2xl p-6">
            <h2 className="font-display text-xl font-black mb-4">Apply for Leave</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Employee</label>
                  <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                    {EMPLOYEES.map(e => <option key={e.emp_id}>{e.first_name} {e.last_name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Leave Type</label>
                  <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                    <option>Casual Leave (CL)</option><option>Earned Leave (EL)</option><option>Sick Leave (SL)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">From</label>
                  <input type="date" className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">To</label>
                  <input type="date" className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Reason</label>
                <textarea rows={3} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400 resize-none" placeholder="Reason for leave..." />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button onClick={() => setShowApply(false)} className="px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button onClick={() => setShowApply(false)} className="btn-primary px-5 py-2.5 rounded-2xl text-sm font-black flex items-center gap-2"><FileText size={16} /> Submit</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
