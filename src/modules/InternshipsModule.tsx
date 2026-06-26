import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, GraduationCap, FileText, CheckCircle, XCircle, Clock, Mail } from 'lucide-react';

const APPLICATIONS = [
  { id: 1, fname: 'Ritika', lname: 'Singh', email: 'ritika.s@college.edu', college: 'IIT Delhi', degree: 'B.Tech CSE', cgpa: 8.7, year: '3rd Year', program: 'SDE Internship', duration: '6 months', start: '2024-06-01', status: 'pending', skills: 'React, Node.js, Python' },
  { id: 2, fname: 'Arjun', lname: 'Mehta', email: 'arjun.m@bits-pilani.ac.in', college: 'BITS Pilani', degree: 'B.E.', cgpa: 9.2, year: 'Final Year', program: 'Design Intern', duration: '3 months', start: '2024-06-15', status: 'shortlisted', skills: 'Figma, Illustrator, UX' },
  { id: 3, fname: 'Neha', lname: 'Kapoor', email: 'neha.k@nitk.edu.in', college: 'NIT Surathkal', degree: 'M.Tech', cgpa: 8.1, year: '2nd Year', program: 'Data Analyst', duration: '6 months', start: '2024-07-01', status: 'accepted', skills: 'SQL, Python, Tableau' },
  { id: 4, fname: 'Vikram', lname: 'Reddy', email: 'vikram.r@vit.ac.in', college: 'VIT Vellore', degree: 'B.Tech ECE', cgpa: 7.8, year: '3rd Year', program: 'Marketing', duration: '3 months', start: '2024-06-01', status: 'rejected', skills: 'SEO, Content' },
];

export function InternshipsModule() {
  const [filter, setFilter] = useState('all');
  const filtered = APPLICATIONS.filter(a => filter === 'all' || a.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Internship Applications</h1>
        <p className="text-slate-500 mt-1">Review and manage internship candidates.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Total', v: '42', grad: 'from-rose-500 to-orange-500' },
          { l: 'Shortlisted', v: '12', grad: 'from-violet-500 to-fuchsia-500' },
          { l: 'Accepted', v: '6', grad: 'from-emerald-500 to-teal-500' },
          { l: 'Pending', v: '18', grad: 'from-amber-500 to-yellow-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white/90 backdrop-blur border border-white/60 rounded-2xl p-5 shadow-sm flex items-center gap-4 card-3d">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}><GraduationCap size={20}/></div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.l}</p>
              <p className="text-2xl font-black">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur border border-white/60 rounded-[28px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input placeholder="Search applicants..." className="pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm w-80 outline-none focus:border-rose-400"/>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl">
            {['all','pending','shortlisted','accepted','rejected'].map(f => (
              <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize ${filter === f ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md' : 'text-slate-500'}`}>{f}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((a, i) => (
            <motion.div key={a.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-rose-200 hover:shadow-lg transition-all card-3d">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black shadow"
                    style={{background:"linear-gradient(135deg,#e11d48,#ff6b1a)"}}>{a.fname[0]}{a.lname[0]}</div>
                  <div>
                    <p className="font-black">{a.fname} {a.lname}</p>
                    <p className="text-xs text-slate-500">{a.program} · {a.duration}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase flex items-center gap-1 ${
                  a.status === 'accepted' ? 'bg-emerald-50 text-emerald-700' :
                  a.status === 'shortlisted' ? 'bg-violet-50 text-violet-700' :
                  a.status === 'rejected' ? 'bg-rose-50 text-rose-700' :
                  'bg-amber-50 text-amber-700'
                }`}>
                  {a.status === 'accepted' ? <CheckCircle size={10}/> : a.status === 'rejected' ? <XCircle size={10}/> : <Clock size={10}/>}
                  {a.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                <div className="bg-white rounded-xl p-2"><p className="text-[10px] text-slate-400 font-black uppercase">CGPA</p><p className="font-black">{a.cgpa}</p></div>
                <div className="bg-white rounded-xl p-2"><p className="text-[10px] text-slate-400 font-black uppercase">Year</p><p className="font-bold text-xs">{a.year}</p></div>
                <div className="bg-white rounded-xl p-2"><p className="text-[10px] text-slate-400 font-black uppercase">Start</p><p className="font-bold text-xs">{a.start}</p></div>
              </div>
              <p className="text-xs text-slate-600 mb-1"><span className="font-bold text-slate-500">College:</span> {a.college} · {a.degree}</p>
              <p className="text-xs text-slate-600"><span className="font-bold text-slate-500">Skills:</span> {a.skills}</p>
              <div className="flex gap-2 mt-4">
                <a href={`mailto:${a.email}`} className="flex-1 flex items-center justify-center gap-1 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-100"><Mail size={12}/> Email</a>
                <button className="flex-1 flex items-center justify-center gap-1 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-100"><FileText size={12}/> Resume</button>
                <button className="flex-1 py-2 rounded-xl text-xs font-black btn-primary">Review</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
