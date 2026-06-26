import { useState } from 'react';
import { FileText, Printer, Download, ChevronDown, CreditCard, User } from 'lucide-react';
import { EMPLOYEES, computePayslip } from '../data/employees';

export function PayslipModule() {
  const [emp, setEmp] = useState(EMPLOYEES[0].emp_id);
  const [month, setMonth] = useState('May');
  const [year, setYear] = useState(2024);
  const [showDropdown, setShowDropdown] = useState(false);

  const employee = EMPLOYEES.find(e => e.emp_id === emp)!;
  const p = computePayslip(employee, month, year);

  const earnings = [
    { label: 'Basic Salary', v: p.basic },
    { label: 'House Rent Allowance (HRA)', v: p.hra },
    { label: 'Conveyance Allowance', v: p.conveyance },
    { label: 'Medical Allowance', v: p.medical },
    { label: 'Special Allowance', v: p.special },
    { label: 'Incentive / Performance Bonus', v: p.incentive },
  ];
  const deductions = [
    { label: 'Provident Fund (PF)', v: p.pf },
    { label: 'Employee State Insurance (ESI)', v: p.esi },
    { label: 'Professional Tax (PT)', v: p.pt },
    { label: 'Tax Deducted at Source (TDS)', v: p.tds },
    { label: 'Loan / Advance Repayment', v: p.loan },
  ];

  const handlePrint = () => window.print();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payslip Generation</h1>
          <p className="text-slate-500 mt-1">Bank transfer, bulk salary upload, pay slips via email / portal.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrint} className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-2xl font-bold text-sm text-slate-700 hover:bg-slate-50">
            <Printer size={16} /> Print
          </button>
          <button onClick={handlePrint} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Employee</label>
          <button onClick={() => setShowDropdown(!showDropdown)}
            className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-sm font-medium text-left flex items-center justify-between outline-none focus:border-rose-400">
            <span>{employee.first_name} {employee.last_name} ({employee.emp_id})</span>
            <ChevronDown size={16} />
          </button>
          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-2xl shadow-xl z-10 max-h-64 overflow-y-auto">
              {EMPLOYEES.map(e => (
                <button key={e.emp_id} onClick={() => { setEmp(e.emp_id); setShowDropdown(false); }}
                  className="w-full px-4 py-2.5 text-left text-sm hover:bg-rose-50 flex items-center gap-2">
                  <User size={14} className="text-rose-600" /> {e.first_name} {e.last_name}
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Month</label>
          <select value={month} onChange={e => setMonth(e.target.value)}
            className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Year</label>
          <select value={year} onChange={e => setYear(Number(e.target.value))}
            className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-sm font-medium outline-none focus:border-rose-400">
            {[2023, 2024, 2025].map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Days Paid</label>
          <input type="number" defaultValue={30}
            className="mt-1 w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl text-sm font-medium outline-none focus:border-rose-400" />
        </div>
      </div>

      {/* Payslip */}
      <div className="bg-white rounded-[28px] shadow-2xl overflow-hidden print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="p-8 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0b0f1a 0%,#4c0519 50%,#7c2d12 100%)" }}>
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-60" style={{ background: "radial-gradient(circle,#ff6b1a,transparent 70%)" }} />
          <div className="relative flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black shadow-lg"
                  style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>E</div>
                <div>
                  <h2 className="font-display text-3xl font-black">ElexoPlus</h2>
                  <p className="text-xs text-white/60">PAYSLIP FOR THE MONTH OF {month.toUpperCase()} {year}</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/60">Payslip No.</p>
              <p className="font-mono font-bold">{employee.emp_id}-{month.slice(0,3).toUpperCase()}{year}</p>
            </div>
          </div>
        </div>

        {/* Employee info */}
        <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-slate-100">
          <Info label="Employee ID" value={employee.emp_id} />
          <Info label="Employee Name" value={`${employee.first_name} ${employee.last_name}`} />
          <Info label="Department" value={employee.department} />
          <Info label="Designation" value={employee.designation} />
          <Info label="Date of Joining" value={employee.date_of_joining} />
          <Info label="PAN" value={employee.pan} />
          <Info label="UAN (PF)" value={employee.uan} />
          <Info label="Bank" value={`${employee.bank_name} - ${employee.bank_account.slice(-4)}`} />
        </div>

        {/* Earnings / Deductions */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display font-black text-lg mb-4 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500"></span>
              Earnings
            </h3>
            <table className="w-full">
              <tbody className="divide-y divide-slate-100">
                {earnings.map(e => (
                  <tr key={e.label}>
                    <td className="py-2.5 text-sm text-slate-700">{e.label}</td>
                    <td className="py-2.5 text-right font-bold num-tabular">₹{e.v.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-emerald-500 bg-emerald-50">
                  <td className="py-3 font-black text-emerald-700">GROSS EARNINGS</td>
                  <td className="py-3 text-right font-black text-emerald-700 num-tabular">₹{p.gross.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="font-display font-black text-lg mb-4 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-rose-500 to-pink-500"></span>
              Deductions
            </h3>
            <table className="w-full">
              <tbody className="divide-y divide-slate-100">
                {deductions.map(d => (
                  <tr key={d.label}>
                    <td className="py-2.5 text-sm text-slate-700">{d.label}</td>
                    <td className="py-2.5 text-right font-bold num-tabular">₹{d.v.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-rose-500 bg-rose-50">
                  <td className="py-3 font-black text-rose-700">TOTAL DEDUCTIONS</td>
                  <td className="py-3 text-right font-black text-rose-700 num-tabular">₹{p.deductions.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Net pay */}
        <div className="p-8 pt-0">
          <div className="p-6 rounded-2xl text-white text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg,#e11d48,#ff6b1a)" }}>
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
            <div className="relative">
              <p className="text-xs uppercase tracking-widest text-white/80 font-black">Net Pay (Take Home)</p>
              <p className="text-5xl font-black num-tabular mt-2">₹{p.net.toLocaleString('en-IN')}</p>
              <p className="text-xs text-white/80 mt-2">Rupees: {numberToWords(p.net)} only</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8 pt-2 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3 text-xs text-slate-500">
          <p>This is a system generated payslip. No signature required.</p>
          <p>Generated on: {new Date().toLocaleDateString('en-IN')}</p>
        </div>
      </div>

      {/* Bulk action */}
      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-display font-black text-xl">Bulk Salary Disbursement</h3>
            <p className="text-sm text-slate-500 mt-1">Upload bulk salary file for bank transfer or email payslips to all employees.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-2xl font-bold text-sm text-slate-700 hover:bg-slate-50">
              <FileText size={16} /> Generate All Payslips
            </button>
            <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-black">
              <CreditCard size={16} /> Initiate Bank Transfer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
      <p className="text-sm font-bold text-slate-800 mt-1">{value}</p>
    </div>
  );
}

function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const conv = (n: number): string => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + conv(n % 100) : '');
    return '';
  };
  const thousands = Math.floor(num / 1000);
  const remainder = num % 1000;
  let result = '';
  if (thousands > 0) {
    if (thousands >= 100) {
      result += conv(Math.floor(thousands / 100)) + ' Lakh ';
    }
    result += conv(thousands % 100) + ' Thousand ';
  }
  if (remainder > 0) result += conv(remainder);
  return result.trim() || 'Zero';
}
