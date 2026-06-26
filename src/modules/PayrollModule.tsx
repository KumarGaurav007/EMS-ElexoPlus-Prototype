import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Play, CheckCircle, FileText, Calendar, Sparkles, CreditCard } from 'lucide-react';
import { EMPLOYEES, PAYROLL_RUNS, computePayslip, type PayrollRun } from '../data/employees';

export function PayrollModule() {
  const [runs, setRuns] = useState<PayrollRun[]>(PAYROLL_RUNS);
  const [selected, setSelected] = useState<string>('P202406');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(0);

  const current = runs.find(r => r.id === selected);

  const runPayroll = () => {
    if (processing) return;
    setProcessing(true);
    setStep(0);
    const steps = ['Validating employee data...', 'Calculating earnings...', 'Applying deductions (PF/ESI/PT/TDS)...', 'Generating payslips...', 'Finalizing net payout...'];
    steps.forEach((_, i) => {
      setTimeout(() => setStep(i + 1), (i + 1) * 800);
    });
    setTimeout(() => {
      setProcessing(false);
      const total = EMPLOYEES.reduce((s, e) => s + computePayslip(e, 'June', 2024).net, 0);
      const gross = EMPLOYEES.reduce((s, e) => s + computePayslip(e, 'June', 2024).gross, 0);
      const ded = gross - total;
      setRuns(runs.map(r => r.id === selected ? {
        ...r, status: 'Processed', total_employees: EMPLOYEES.length,
        total_gross: gross, total_deductions: ded, total_net: total,
        processed_on: new Date().toISOString().slice(0, 10)
      } : r));
    }, steps.length * 800 + 200);
  };

  const approvePayroll = () => {
    setRuns(runs.map(r => r.id === selected ? { ...r, status: 'Approved' } : r));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payroll Processing</h1>
          <p className="text-slate-500 mt-1">Monthly payroll run, validation, recalculation, arrears.</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={selected} onChange={e => setSelected(e.target.value)}
            className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
            {runs.map(r => <option key={r.id} value={r.id}>{r.month} {r.year}</option>)}
          </select>
        </div>
      </div>

      {/* Current run card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[28px] p-8 text-white shadow-xl"
        style={{ background: "linear-gradient(135deg,#0b0f1a 0%,#4c0519 50%,#7c2d12 100%)" }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-60 animate-float" style={{ background: "radial-gradient(circle,#ff6b1a,transparent 70%)" }} />
        <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full blur-3xl opacity-50 animate-float" style={{ animationDelay: '-2s', background: "radial-gradient(circle,#e11d48,transparent 70%)" }} />
        <div className="relative grid md:grid-cols-4 gap-6 items-center">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-amber-300" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-amber-200">Current Cycle</span>
            </div>
            <h2 className="font-display text-4xl font-black">{current?.month} {current?.year}</h2>
            <div className={`mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-black ${
              current?.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-300' :
              current?.status === 'Approved' ? 'bg-sky-500/20 text-sky-300' :
              current?.status === 'Processed' ? 'bg-amber-500/20 text-amber-300' :
              'bg-white/10 text-white/80'
            }`}>
              {current?.status === 'Paid' ? <CheckCircle size={12} /> : <Wallet size={12} />}
              {current?.status}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Employees</p>
            <p className="text-3xl font-black num-tabular mt-1">{current?.total_employees || EMPLOYEES.length}</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Total Net Payout</p>
            <p className="text-3xl font-black num-tabular mt-1 brand-gradient">
              ₹{current && current.total_net > 0 ? (current.total_net / 100000).toFixed(2) + 'L' : '—'}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {current?.status === 'Draft' && (
              <button onClick={runPayroll} disabled={processing}
                className="btn-primary py-3 rounded-2xl font-black flex items-center justify-center gap-2 disabled:opacity-70">
                {processing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Play size={16} />}
                {processing ? `Processing... (${step}/5)` : 'Run Payroll'}
              </button>
            )}
            {current?.status === 'Processed' && (
              <button onClick={approvePayroll} className="btn-primary py-3 rounded-2xl font-black flex items-center justify-center gap-2">
                <CheckCircle size={16} /> Approve & Lock
              </button>
            )}
            {(current?.status === 'Approved' || current?.status === 'Paid') && (
              <button className="btn-primary py-3 rounded-2xl font-black flex items-center justify-center gap-2">
                <CreditCard size={16} /> Disburse Salary
              </button>
            )}
          </div>
        </div>

        {processing && (
          <div className="relative mt-6 pt-6 border-t border-white/10">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${(step / 5) * 100}%` }} transition={{ duration: 0.5 }}
                className="h-full rounded-full" style={{ background: "linear-gradient(90deg,#e11d48,#ff6b1a)" }} />
            </div>
            <p className="text-xs text-white/80 mt-3 text-center font-bold">
              {['Validating employee data...', 'Calculating earnings...', 'Applying deductions (PF/ESI/PT/TDS)...', 'Generating payslips...', 'Finalizing net payout...'][step - 1] || 'Ready to run...'}
            </p>
          </div>
        )}
      </motion.div>

      {/* Payroll summary table */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <h3 className="font-display font-black text-xl mb-5 flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
          Employee Payroll Preview — {current?.month} {current?.year}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Employee</th>
                <th className="pb-3 text-left text-[11px] font-black uppercase tracking-widest text-slate-400">Designation</th>
                <th className="pb-3 text-right text-[11px] font-black uppercase tracking-widest text-emerald-700">Gross</th>
                <th className="pb-3 text-right text-[11px] font-black uppercase tracking-widest text-rose-700">Deductions</th>
                <th className="pb-3 text-right text-[11px] font-black uppercase tracking-widest text-slate-400">Net</th>
                <th className="pb-3 text-center text-[11px] font-black uppercase tracking-widest text-slate-400">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {EMPLOYEES.map((e, i) => {
                const p = computePayslip(e, current?.month || 'May', current?.year || 2024);
                return (
                  <motion.tr key={e.emp_id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-xs"
                          style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                          {e.first_name[0]}{e.last_name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{e.first_name} {e.last_name}</p>
                          <p className="text-xs text-slate-400 font-mono">{e.emp_id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-slate-600">{e.designation}</td>
                    <td className="py-3 text-right font-bold text-emerald-700 num-tabular">₹{p.gross.toLocaleString('en-IN')}</td>
                    <td className="py-3 text-right font-bold text-rose-700 num-tabular">₹{p.deductions.toLocaleString('en-IN')}</td>
                    <td className="py-3 text-right font-black text-lg num-tabular brand-gradient">₹{p.net.toLocaleString('en-IN')}</td>
                    <td className="py-3 text-center">
                      <button className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600"><FileText size={16} /></button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Past runs */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <h3 className="font-display font-black text-xl mb-5">Payroll History</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {runs.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(r.id)}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all card-3d relative overflow-hidden ${selected === r.id ? 'border-rose-500 bg-gradient-to-br from-rose-50 to-orange-50 shadow-lg' : 'border-slate-100 bg-white hover:border-rose-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-black">{r.month} {r.year}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{r.id}</p>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase ${
                  r.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
                  r.status === 'Approved' ? 'bg-sky-50 text-sky-700' :
                  r.status === 'Processed' ? 'bg-amber-50 text-amber-700' :
                  'bg-slate-100 text-slate-700'
                }`}>{r.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><p className="text-slate-400">Employees</p><p className="font-bold">{r.total_employees}</p></div>
                <div><p className="text-slate-400">Net Paid</p><p className="font-black brand-gradient num-tabular">{r.total_net > 0 ? `₹${(r.total_net / 100000).toFixed(2)}L` : '—'}</p></div>
              </div>
              {r.processed_on && <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1"><Calendar size={10} /> {r.processed_on}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
