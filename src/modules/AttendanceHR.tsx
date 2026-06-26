import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, XCircle, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { EMPLOYEES, generateAttendance } from '../data/employees';

export function AttendanceHR() {
  const [date, setDate] = useState('2024-05-15');
  const [emp, setEmp] = useState(EMPLOYEES[0].emp_id);
  const [filter, setFilter] = useState('all');

  const records = generateAttendance(emp, 2024, 5);
  const stats = {
    present: records.filter(r => r.status === 'Present').length,
    absent: records.filter(r => r.status === 'Absent').length,
    half: records.filter(r => r.status === 'Half Day').length,
    leave: records.filter(r => r.status === 'Leave').length,
    wo: records.filter(r => r.status === 'Weekly Off').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Management</h1>
          <p className="text-slate-500 mt-1">Biometric, manual, mobile import · overtime, night shift.</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={emp} onChange={e => setEmp(e.target.value)}
            className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
            {EMPLOYEES.map(e => <option key={e.emp_id} value={e.emp_id}>{e.first_name} {e.last_name} ({e.emp_id})</option>)}
          </select>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { l: 'Present', v: stats.present, c: 'from-emerald-500 to-teal-500', icon: CheckCircle },
          { l: 'Absent', v: stats.absent, c: 'from-rose-500 to-pink-500', icon: XCircle },
          { l: 'Half Day', v: stats.half, c: 'from-amber-500 to-yellow-500', icon: Clock },
          { l: 'On Leave', v: stats.leave, c: 'from-violet-500 to-fuchsia-500', icon: Calendar },
          { l: 'Weekly Off', v: stats.wo, c: 'from-slate-500 to-slate-700', icon: MapPin },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm card-3d relative overflow-hidden">
            <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${s.c}`} />
            <div className="relative">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${s.c} text-white w-fit mb-3`}><s.icon size={16} /></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.l}</p>
              <p className="text-3xl font-black num-tabular mt-1">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-black text-xl">May 2024 · {EMPLOYEES.find(e => e.emp_id === emp)?.first_name} {EMPLOYEES.find(e => e.emp_id === emp)?.last_name}</h3>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all', 'Present', 'Absent', 'Leave'].map(f => (
              <button key={f} onClick={() => setFilter(f.toLowerCase())}
                className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f.toLowerCase() ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>
                {f === 'all' ? 'All' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {records.map((r, i) => {
            if (filter !== 'all' && r.status.toLowerCase() !== filter) return null;
            const colorMap: Record<string, string> = {
              'Present': 'from-emerald-500 to-teal-500',
              'Absent': 'from-rose-500 to-pink-500',
              'Half Day': 'from-amber-500 to-yellow-500',
              'Leave': 'from-violet-500 to-fuchsia-500',
              'Weekly Off': 'from-slate-400 to-slate-600',
            };
            return (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }}
                className={`p-3 rounded-2xl text-center bg-gradient-to-br ${colorMap[r.status]} text-white cursor-pointer hover:scale-105 transition-transform shadow-lg`}>
                <p className="text-[10px] font-black uppercase text-white/80">{r.date.slice(-2)}</p>
                <p className="text-lg font-black mt-1">{r.check_in !== '--' ? r.check_in.slice(0, 5) : '—'}</p>
                <p className="text-[10px] text-white/80 mt-1">{r.status}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="text-rose-600 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-slate-800">Biometric Integration Ready</p>
              <p className="text-xs text-slate-600 mt-1">Supports Biometric, Manual entry, Mobile app, Excel import · Overtime and Night Shift auto-calculation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
