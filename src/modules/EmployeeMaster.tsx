import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Eye, Edit, Phone, Mail, MapPin, Calendar, Building2, CreditCard, FileText, X, User, CheckCircle } from 'lucide-react';
import { EMPLOYEES, type Employee } from '../data/employees';

export function EmployeeMaster() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('all');
  const [selected, setSelected] = useState<Employee | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const departments = ['all', ...Array.from(new Set(EMPLOYEES.map(e => e.department)))];
  const filtered = EMPLOYEES.filter(e => {
    if (dept !== 'all' && e.department !== dept) return false;
    if (search && !(`${e.first_name} ${e.last_name}`.toLowerCase().includes(search.toLowerCase())) && !e.emp_id.includes(search)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Master</h1>
          <p className="text-slate-500 mt-1">Complete employee profiles, bank, tax, PF, ESI details.</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
          <Plus size={18} /> Add Employee
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Total Employees', v: EMPLOYEES.length, grad: 'from-rose-500 to-orange-500' },
          { l: 'Active', v: EMPLOYEES.filter(e => e.status === 'Active').length, grad: 'from-emerald-500 to-teal-500' },
          { l: 'Departments', v: departments.length - 1, grad: 'from-violet-500 to-fuchsia-500' },
          { l: 'Avg Salary', v: '₹71K', grad: 'from-amber-500 to-yellow-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm card-3d relative overflow-hidden">
            <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${s.grad}`} />
            <div className="relative">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.l}</p>
              <p className="text-3xl font-black text-slate-900 num-tabular mt-1">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employees..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium w-80 outline-none focus:border-rose-400" />
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl flex-wrap">
            {departments.map(d => (
              <button key={d} onClick={() => setDept(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${dept === d ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>
                {d === 'all' ? 'All' : d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((e, i) => (
            <motion.div key={e.emp_id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(e)}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-rose-200 hover:shadow-lg transition-all cursor-pointer card-3d relative overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg"
                    style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                    {e.first_name[0]}{e.last_name[0]}
                  </div>
                  <div>
                    <p className="font-black text-sm">{e.first_name} {e.last_name}</p>
                    <p className="text-xs text-slate-400 font-mono">{e.emp_id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase ${e.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-700'}`}>{e.status}</span>
              </div>
              <div className="space-y-1.5 text-xs mb-4">
                <div className="flex items-center gap-2 text-slate-600"><FileText size={12} /> <span className="font-bold">{e.designation}</span> · {e.department}</div>
                <div className="flex items-center gap-2 text-slate-500"><Calendar size={12} /> Joined {e.date_of_joining}</div>
                <div className="flex items-center gap-2 text-slate-500"><Building2 size={12} /> Manager: {e.manager}</div>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Basic</p>
                    <p className="font-black text-sm num-tabular">₹{e.basic.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase">Net</p>
                    <p className="font-black text-sm num-tabular brand-gradient">₹{(e.basic + e.hra + e.conveyance + e.medical + e.special + e.incentive - e.pf - e.esi - e.pt - e.tds - e.loan).toLocaleString('en-IN')}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={(ev) => { ev.stopPropagation(); setSelected(e); }} className="p-2 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"><Eye size={14} /></button>
                    <button onClick={(ev) => ev.stopPropagation()} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400"><Edit size={14} /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl">
              <div className="p-6 border-b border-slate-100 flex items-start justify-between" style={{ background: "linear-gradient(135deg,#fff1f2,#fff7ed)" }}>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg"
                    style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                    {selected.first_name[0]}{selected.last_name[0]}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-black">{selected.first_name} {selected.last_name}</h2>
                    <p className="text-sm text-slate-500">{selected.designation} · {selected.department}</p>
                    <p className="text-xs text-slate-400 font-mono mt-1">{selected.emp_id}</p>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 rounded-xl hover:bg-white/60"><X size={20} /></button>
              </div>

              <div className="p-6 space-y-6">
                <Section title="Personal & Contact">
                  <Info label="Email" value={selected.email} icon={Mail} />
                  <Info label="Phone" value={selected.phone} icon={Phone} />
                  <Info label="Address" value={`${selected.address}, ${selected.city}`} icon={MapPin} />
                  <Info label="Date of Joining" value={selected.date_of_joining} icon={Calendar} />
                </Section>

                <Section title="Bank & Tax">
                  <Info label="Bank" value={selected.bank_name} icon={Building2} />
                  <Info label="Account No." value={selected.bank_account} icon={CreditCard} />
                  <Info label="IFSC" value={selected.ifsc} icon={FileText} />
                  <Info label="PAN" value={selected.pan} icon={FileText} />
                  <Info label="Aadhaar" value={selected.aadhaar} icon={FileText} />
                  <Info label="UAN (PF)" value={selected.uan} icon={FileText} />
                </Section>

                <Section title="Salary Structure (Monthly)">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-emerald-700 mb-2">Earnings</p>
                      <div className="space-y-1.5 bg-emerald-50 rounded-2xl p-4">
                        {[
                          ['Basic', selected.basic], ['HRA', selected.hra],
                          ['Conveyance', selected.conveyance], ['Medical', selected.medical],
                          ['Special', selected.special], ['Incentive', selected.incentive],
                        ].map(([k, v]) => (
                          <div key={k as string} className="flex justify-between text-sm">
                            <span className="text-slate-600">{k}</span>
                            <span className="font-bold num-tabular">₹{(v as number).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-sm pt-2 border-t border-emerald-200 font-black">
                          <span>GROSS</span>
                          <span>₹{(selected.basic + selected.hra + selected.conveyance + selected.medical + selected.special + selected.incentive).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-rose-700 mb-2">Deductions</p>
                      <div className="space-y-1.5 bg-rose-50 rounded-2xl p-4">
                        {[
                          ['PF', selected.pf], ['ESI', selected.esi],
                          ['PT', selected.pt], ['TDS', selected.tds],
                          ['Loan', selected.loan],
                        ].map(([k, v]) => (
                          <div key={k as string} className="flex justify-between text-sm">
                            <span className="text-slate-600">{k}</span>
                            <span className="font-bold num-tabular">₹{(v as number).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-sm pt-2 border-t border-rose-200 font-black">
                          <span>TOTAL DED.</span>
                          <span>₹{(selected.pf + selected.esi + selected.pt + selected.tds + selected.loan).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 p-5 rounded-2xl text-white text-center" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
                    <p className="text-xs uppercase tracking-widest text-white/80 font-black">Net Take Home</p>
                    <p className="text-4xl font-black num-tabular mt-1">
                      ₹{(selected.basic + selected.hra + selected.conveyance + selected.medical + selected.special + selected.incentive - selected.pf - selected.esi - selected.pt - selected.tds - selected.loan).toLocaleString('en-IN')}
                    </p>
                  </div>
                </Section>

                <Section title="Leave Balance">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      ['Casual Leave (CL)', selected.leave_balance.cl, 'from-rose-500 to-orange-500'],
                      ['Earned Leave (EL)', selected.leave_balance.el, 'from-amber-500 to-yellow-500'],
                      ['Sick Leave (SL)', selected.leave_balance.sl, 'from-violet-500 to-fuchsia-500'],
                    ].map(([k, v, g]) => (
                      <div key={k as string} className={`p-4 rounded-2xl text-white text-center bg-gradient-to-br ${g as string}`}>
                        <p className="text-xs font-bold text-white/80">{k}</p>
                        <p className="text-3xl font-black mt-1">{v as number}</p>
                        <p className="text-[10px] text-white/70">days remaining</p>
                      </div>
                    ))}
                  </div>
                </Section>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add modal */}
      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAdd(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between" style={{ background: "linear-gradient(135deg,#fff1f2,#fff7ed)" }}>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white"><User size={20} /></div>
                  <div>
                    <h2 className="font-display text-xl font-black">Add New Employee</h2>
                    <p className="text-xs text-slate-500">Fill in the basic details to create an employee record.</p>
                  </div>
                </div>
                <button onClick={() => setShowAdd(false)} className="p-2 rounded-xl hover:bg-white/60"><X size={20} /></button>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                {[
                  ['First Name', 'text'], ['Last Name', 'text'],
                  ['Email', 'email'], ['Phone', 'text'],
                  ['Designation', 'text'], ['Department', 'text'],
                  ['Date of Joining', 'date'], ['Basic Salary', 'number'],
                  ['PAN', 'text'], ['Aadhaar', 'text'],
                  ['Bank Name', 'text'], ['Account Number', 'text'],
                  ['IFSC Code', 'text'], ['UAN (PF)', 'text'],
                ].map(([label, type]) => (
                  <div key={label}>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</label>
                    <input type={type} className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-medium outline-none focus:border-rose-400 focus:bg-white" placeholder={label} />
                  </div>
                ))}
                <div className="col-span-2 flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button onClick={() => setShowAdd(false)} className="px-5 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                  <button onClick={() => { setShowAdd(false); }} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
                    <CheckCircle size={16} /> Create Employee
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display font-black text-lg mb-3 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
        {title}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{children}</div>
    </div>
  );
}

function Info({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div className="p-3 bg-slate-50 rounded-2xl">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1"><Icon size={10} /> {label}</p>
      <p className="text-sm font-bold text-slate-800 mt-0.5 break-all">{value}</p>
    </div>
  );
}
