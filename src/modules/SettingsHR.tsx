import { useState } from 'react';
import { Settings, Shield, Bell, Users, Palette, CheckCircle } from 'lucide-react';

export function SettingsHR() {
  const [tab, setTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'roles', label: 'Roles & Access', icon: Users },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-slate-500 mt-1">Configure salary structures, compliance rules, and access control.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-3 shadow-sm h-fit">
          <nav className="space-y-1">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-sm transition-all ${tab === t.id ? 'sidebar-active' : 'text-slate-600 hover:bg-slate-50'}`}>
                <t.icon size={18} /> {t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm min-h-[500px]">
          {tab === 'general' && (
            <div>
              <h3 className="font-display font-black text-xl mb-5">General Settings</h3>
              <div className="space-y-4 max-w-2xl">
                {[
                  { l: 'Company Name', v: 'ElexoPlus Pvt Ltd' },
                  { l: 'Financial Year Start', v: 'April' },
                  { l: 'Default Currency', v: 'INR (₹)' },
                  { l: 'Time Zone', v: 'Asia/Kolkata (UTC+5:30)' },
                  { l: 'Pay Cycle', v: 'Monthly' },
                  { l: 'Pay Date', v: 'Last working day' },
                  { l: 'PF Employer Contribution', v: '12%' },
                  { l: 'ESI Threshold', v: '₹21,000' },
                  { l: 'Professional Tax Slab', v: 'Karnataka' },
                ].map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <span className="text-sm font-semibold text-slate-700">{f.l}</span>
                    <input defaultValue={f.v} className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold outline-none focus:border-rose-400 w-64" />
                  </div>
                ))}
                <button className="btn-primary px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2">
                  <CheckCircle size={16} /> Save Changes
                </button>
              </div>
            </div>
          )}

          {tab === 'security' && (
            <div>
              <h3 className="font-display font-black text-xl mb-5">Security & Access</h3>
              <div className="space-y-4 max-w-2xl">
                <div className="p-5 rounded-2xl" style={{ background: "linear-gradient(135deg,#fff1f2,#fff7ed)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white"><Shield size={20} /></div>
                  <div>
                    <p className="font-bold text-sm">Authentication</p>
                    <p className="text-xs text-slate-500">JWT + OAuth 2.0</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-xl"><p className="text-[10px] text-slate-400 font-black uppercase">JWT Secret</p><p className="font-mono font-bold text-xs">••••••••••••••</p></div>
                  <div className="bg-white p-3 rounded-xl"><p className="text-[10px] text-slate-400 font-black uppercase">OAuth 2.0</p><p className="font-bold text-xs text-emerald-600">Enabled</p></div>
                </div>
              </div>
              <div className="space-y-2">
                <Toggle label="Two-Factor Authentication" />
                <Toggle label="Session Timeout (30 min)" />
                <Toggle label="Password Policy (Strong 12+ chars)" defaultOn />
                <Toggle label="IP Whitelist Restrictions" />
              </div>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div>
              <h3 className="font-display font-black text-xl mb-5">Notification Preferences</h3>
              <div className="space-y-2 max-w-2xl">
                <Toggle label="Email Payslips to Employees" defaultOn />
                <Toggle label="SMS Alerts" defaultOn />
                <Toggle label="Approval Reminders" defaultOn />
                <Toggle label="Compliance Deadline Alerts" defaultOn />
                <Toggle label="Low Stock Warnings" defaultOn />
                <Toggle label="Weekly Payroll Summary" />
              </div>
            </div>
          )}

          {tab === 'roles' && (
            <div>
              <h3 className="font-display font-black text-xl mb-5">Role-Based Access Control (RBAC)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                {[
                  { n: 'Admin', u: 1, p: 42, c: 'from-rose-500 to-orange-500' },
                  { n: 'HR', u: 2, p: 28, c: 'from-violet-500 to-fuchsia-500' },
                  { n: 'ASM', u: 3, p: 14, c: 'from-amber-500 to-yellow-500' },
                  { n: 'Sales Executive', u: 124, p: 6, c: 'from-emerald-500 to-teal-500' },
                ].map((r, i) => (
                  <div key={i} className={`p-4 rounded-2xl bg-gradient-to-br ${r.c} text-white relative overflow-hidden`}>
                    <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/20 blur-2xl" />
                    <div className="relative">
                      <p className="font-black text-lg">{r.n}</p>
                      <p className="text-xs text-white/80 mt-1">{r.u} users · {r.p} permissions</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                The <code className="bg-slate-100 px-1.5 rounded">users</code> table manages all four roles through the <code className="bg-slate-100 px-1.5 rounded">role</code> ENUM column (<code className="bg-slate-100 px-1.5 rounded">Admin, HR, Vendor, Customer</code>). Additional granular permissions configured in application-level access.</p>
            </div>
          )}

          {tab === 'appearance' && (
            <div>
              <h3 className="font-display font-black text-xl mb-5">Appearance & Branding</h3>
              <div className="space-y-4 max-w-2xl">
                <div className="p-5 rounded-2xl" style={{ background: "linear-gradient(135deg,#fff1f2,#fff7ed)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Palette className="text-rose-600" />
                    <p className="font-bold text-sm">Brand Colors</p>
                  </div>
                  <div className="flex gap-3">
                    {['#e11d48', '#ff6b1a', '#fbbf24', '#10b981', '#06b6d4', '#8b5cf6'].map((c, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div className="w-12 h-12 rounded-xl shadow-lg" style={{ background: c }} />
                        <span className="text-[10px] font-mono text-slate-500">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50">
                  <p className="font-bold text-sm">Company Logo</p>
                  <p className="text-xs text-slate-500 mt-1">Upload your company logo for payslips and reports.</p>
                  <button className="mt-3 px-5 py-2.5 rounded-2xl text-sm font-bold bg-white border border-slate-200 hover:bg-slate-100">Choose File</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn || false);
  return (
    <button onClick={() => setOn(!on)} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors w-full">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className={`w-12 h-7 rounded-full p-0.5 transition-colors ${on ? 'bg-gradient-to-r from-rose-500 to-orange-500' : 'bg-slate-200'}`}>
        <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${on ? 'translate-x-5' : ''}`} />
      </div>
    </button>
  );
}
