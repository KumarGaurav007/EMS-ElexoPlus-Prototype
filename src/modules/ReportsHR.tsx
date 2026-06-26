import { FileText, ShieldCheck, Download, Calendar, CreditCard, Sparkles, FileSpreadsheet } from 'lucide-react';

export function ReportsHR() {
  const reports = [
    { name: 'PF Monthly Return (Form 5A)', type: 'Statutory', date: 'May 2024', color: 'from-rose-500 to-orange-500' },
    { name: 'ESI Half-Yearly Report', type: 'Statutory', date: 'May 2024', color: 'from-amber-500 to-yellow-500' },
    { name: 'TDS Form 24Q - Q1 FY25', type: 'Taxation', date: 'Apr 2024', color: 'from-violet-500 to-fuchsia-500' },
    { name: 'Professional Tax Statement', type: 'State Tax', date: 'May 2024', color: 'from-emerald-500 to-teal-500' },
    { name: 'Annual Gratuity Valuation', type: 'Compliance', date: 'Mar 2024', color: 'from-sky-500 to-blue-500' },
    { name: 'Payroll Audit Trail', type: 'Internal', date: 'May 2024', color: 'from-rose-500 to-pink-500' },
    { name: 'Employee Master Data', type: 'MIS', date: 'Live', color: 'from-indigo-500 to-violet-500' },
    { name: 'Salary Register', type: 'MIS', date: 'May 2024', color: 'from-orange-500 to-amber-500' },
    { name: 'Department-wise Cost', type: 'Analytics', date: 'FY 2024-25', color: 'from-teal-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Compliance & Reports</h1>
        <p className="text-slate-500 mt-1">PF, ESI, TDS, PT, Gratuity reports · MIS, Dashboards, Audit Trail.</p>
      </div>

      {/* Statutory cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { l: 'PF Contribution', v: '₹28,500', sub: 'May 2024', icon: ShieldCheck, c: 'from-rose-500 to-orange-500' },
          { l: 'ESI Contribution', v: '₹8,750', sub: 'May 2024', icon: CreditCard, c: 'from-amber-500 to-yellow-500' },
          { l: 'PT Deducted', v: '₹1,200', sub: 'May 2024', icon: FileText, c: 'from-violet-500 to-fuchsia-500' },
          { l: 'TDS Deducted', v: '₹36,000', sub: 'May 2024', icon: FileSpreadsheet, c: 'from-emerald-500 to-teal-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-[24px] p-5 shadow-sm card-3d relative overflow-hidden">
            <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${s.c}`} />
            <div className="relative">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.c} text-white shadow-lg w-fit mb-3`}><s.icon size={18} /></div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.l}</p>
              <p className="text-3xl font-black num-tabular mt-1">{s.v}</p>
              <p className="text-xs text-slate-500 mt-1">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reports list */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-black text-xl">Generated Reports</h3>
          <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
            <Sparkles size={16} /> Generate Custom Report
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((r, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-orange-50 transition-all cursor-pointer border border-transparent hover:border-rose-200 hover:shadow-lg card-3d">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${r.color} text-white shadow`}>
                  <FileText size={18} />
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${
                  r.type === 'Statutory' ? 'bg-rose-50 text-rose-700' :
                  r.type === 'Taxation' ? 'bg-amber-50 text-amber-700' :
                  r.type === 'MIS' ? 'bg-emerald-50 text-emerald-700' :
                  'bg-slate-100 text-slate-700'
                }`}>{r.type}</span>
              </div>
              <p className="font-bold text-sm text-slate-800 leading-tight">{r.name}</p>
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 flex items-center gap-1"><Calendar size={10} /> {r.date}</span>
                <button className="flex items-center gap-1 text-xs font-bold text-rose-600 hover:gap-2 transition-all">
                  <Download size={12} /> Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <h3 className="font-display font-black text-xl mb-5 flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-orange-500"></span>
          Compliance Dashboard
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'PF Due Date', date: 'May 15, 2024', status: 'Paid', c: 'emerald' },
            { title: 'ESI Due Date', date: 'May 15, 2024', status: 'Paid', c: 'emerald' },
            { title: 'PT Due Date', date: 'May 30, 2024', status: 'Pending', c: 'amber' },
            { title: 'TDS Due Date', date: 'June 7, 2024', status: 'Upcoming', c: 'sky' },
            { title: 'Gratuity Valuation', date: 'Annual', status: 'Completed', c: 'emerald' },
            { title: 'Audit Log', date: 'Enabled', status: 'Active', c: 'emerald' },
          ].map((d, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{d.title}</p>
              <p className="font-black text-lg mt-1">{d.date}</p>
              <span className={`inline-block mt-2 text-[10px] font-black px-2 py-0.5 rounded-lg bg-${d.c}-50 text-${d.c}-700`}>{d.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
