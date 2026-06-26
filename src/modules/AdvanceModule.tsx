import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, CreditCard, User, TrendingUp, FileText } from 'lucide-react';
import { EMPLOYEES } from '../data/employees';

interface Advance {
  id: string;
  emp_id: string;
  emp_name: string;
  type: 'Advance' | 'Loan';
  amount: number;
  reason: string;
  date: string;
  interest: number;
  term: number;
  paid: number;
  balance: number;
  status: 'Active' | 'Paid' | 'Pending';
}

const ADVANCES: Advance[] = [
  { id: 'ADV001', emp_id: 'EMP001', emp_name: 'Rahul Sharma', type: 'Loan', amount: 50000, reason: 'Personal Loan', date: '2024-03-15', interest: 8, term: 12, paid: 25000, balance: 25000, status: 'Active' },
  { id: 'ADV002', emp_id: 'EMP003', emp_name: 'Arjun Verma', type: 'Advance', amount: 15000, reason: 'Salary Advance', date: '2024-04-01', interest: 0, term: 6, paid: 10000, balance: 5000, status: 'Active' },
  { id: 'ADV003', emp_id: 'EMP005', emp_name: 'Karthik Menon', type: 'Loan', amount: 100000, reason: 'Home Renovation', date: '2024-01-10', interest: 9, term: 24, paid: 37500, balance: 62500, status: 'Active' },
  { id: 'ADV004', emp_id: 'EMP006', emp_name: 'Meena Iyer', type: 'Advance', amount: 8000, reason: 'Emergency Advance', date: '2024-05-05', interest: 0, term: 4, paid: 2000, balance: 6000, status: 'Active' },
  { id: 'ADV005', emp_id: 'EMP002', emp_name: 'Priya Nair', type: 'Loan', amount: 25000, reason: 'Vehicle Loan', date: '2023-11-20', interest: 7, term: 18, paid: 25000, balance: 0, status: 'Paid' },
];

export function AdvanceModule() {
  const [advances] = useState<Advance[]>(ADVANCES);
  const [showApply, setShowApply] = useState(false);
  const [filter, setFilter] = useState('all');

  const filtered = advances.filter(a => filter === 'all' || a.status.toLowerCase() === filter);
  const total = advances.reduce((s, a) => s + a.amount, 0);
  const totalBalance = advances.reduce((s, a) => s + a.balance, 0);
  const totalPaid = advances.reduce((s, a) => s + a.paid, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Advance & Loan Management</h1>
          <p className="text-slate-500 mt-1">Loan & Advance Management with Interest Calculation</p>
        </div>
        <button onClick={() => setShowApply(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
          <Plus size={18} /> New Advance / Loan
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { l: 'Total Disbursed', v: `₹${(total / 1000).toFixed(1)}L`, c: 'from-rose-500 to-orange-500', icon: CreditCard },
          { l: 'Total Paid', v: `₹${totalPaid.toLocaleString('en-IN')}`, c: 'from-emerald-500 to-teal-500', icon: TrendingUp },
          { l: 'Outstanding', v: `₹${totalBalance.toLocaleString('en-IN')}`, c: 'from-amber-500 to-yellow-500', icon: FileText },
          { l: 'Active Accounts', v: advances.filter(a => a.status === 'Active').length, c: 'from-violet-500 to-fuchsia-500', icon: FileText },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm card-3d relative overflow-hidden">
            <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${s.c}`} />
            <div className="relative">
              <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${s.c} text-white shadow-lg w-fit mb-3`}><s.icon size={18} /></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.l}</p>
              <p className="text-3xl font-black num-tabular mt-1">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-black text-xl">Active Advances & Loans</h3>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all', 'active', 'paid'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all border border-transparent hover:border-rose-200">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                    <User size={18} />
                  </div>
                  <div>
                    <p className="font-black text-sm">{a.emp_name} <span className="text-xs text-slate-400 font-mono ml-2">{a.emp_id}</span></p>
                    <p className="text-sm text-slate-600 mt-1"><b>{a.type}</b> · {a.reason} · {a.date}</p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-[10px] font-black uppercase bg-rose-50 text-rose-700 px-2 py-0.5 rounded-lg">{a.interest}% Interest</span>
                      <span className="text-[10px] font-black uppercase bg-amber-50 text-amber-700 px-2 py-0.5 rounded-lg">{a.term} months</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Principal</p>
                  <p className="font-black text-xl brand-gradient num-tabular">₹{a.amount.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Paid</p>
                  <p className="font-black text-xl text-emerald-700 num-tabular">₹{a.paid.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Balance</p>
                  <p className="font-black text-xl text-amber-600 num-tabular">₹{a.balance.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${
                    a.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                    a.status === 'Paid' ? 'bg-slate-100 text-slate-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>{a.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interest calculator */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <h3 className="font-display font-black text-xl mb-5 flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
          Interest Calculator
        </h3>
        <InterestCalculator />
      </div>

      {/* Apply modal */}
      {showApply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowApply(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white w-full max-w-lg rounded-[28px] shadow-2xl p-6">
            <h2 className="font-display text-xl font-black mb-5">Apply for Advance / Loan</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Employee</label>
                  <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                    {EMPLOYEES.map(e => <option key={e.emp_id}>{e.first_name} {e.last_name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Type</label>
                  <select className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
                    <option>Advance</option><option>Loan</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Amount (₹)</label>
                  <input type="number" defaultValue={25000} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Interest %</label>
                  <input type="number" defaultValue={8} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Term (months)</label>
                  <input type="number" defaultValue={12} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Date</label>
                  <input type="date" className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Reason</label>
                <textarea rows={3} placeholder="Reason for advance / loan" className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button onClick={() => setShowApply(false)} className="px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button onClick={() => setShowApply(false)} className="btn-primary px-5 py-2.5 rounded-2xl text-sm font-black flex items-center gap-2"><Plus size={16} /> Submit</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function InterestCalculator() {
  const [principal, setPrincipal] = useState(50000);
  const [rate, setRate] = useState(8);
  const [term, setTerm] = useState(12);
  const interest = (principal * rate * term) / (100 * 12);
  const total = principal + interest;
  const emi = Math.ceil(total / term);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Principal (₹)</label>
        <input type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
      </div>
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Rate (%)</label>
        <input type="number" value={rate} onChange={e => setRate(Number(e.target.value))} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
      </div>
      <div>
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Term (months)</label>
        <input type="number" value={term} onChange={e => setTerm(Number(e.target.value))} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
      </div>
      <div className="p-4 rounded-2xl text-white text-center" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
        <p className="text-xs uppercase tracking-widest text-white/80 font-black">Monthly EMI</p>
        <p className="text-2xl font-black num-tabular">₹{emi.toLocaleString('en-IN')}</p>
      </div>
      <div className="bg-slate-50 rounded-2xl p-4">
        <p className="text-xs text-slate-500 font-black uppercase">Total Interest</p>
        <p className="text-xl font-black num-tabular">₹{Math.round(interest).toLocaleString('en-IN')}</p>
      </div>
      <div className="bg-slate-50 rounded-2xl p-4">
        <p className="text-xs text-slate-500 font-black uppercase">Total Payable</p>
        <p className="text-xl font-black num-tabular">₹{Math.round(total).toLocaleString('en-IN')}</p>
      </div>
      <div className="bg-slate-50 rounded-2xl p-4">
        <p className="text-xs text-slate-500 font-black uppercase">Term</p>
        <p className="text-xl font-black">{term} months</p>
      </div>
    </div>
  );
}
