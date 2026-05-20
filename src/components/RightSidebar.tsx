import React, { useState, useEffect } from 'react';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { User, Task } from '../types';

interface RightSidebarProps {
  user: User;
  tasks: Task[];
  isOpen?: boolean;
}

const QUOTES = [
  "Bukan tentang seberapa cepat kamu lulus, tapi seberapa banyak ilmu yang kamu pelajari di prosesnya.",
  "Setiap error dalam pekerjaanmu adalah satu langkah lebih dekat menuju pemahaman yang sesungguhnya.",
  "Tidak ada sistem yang sempurna pada iterasi pertama. Teruslah mencoba dan perbaiki setiap harinya.",
  "Menunda tugas hanya menggandakan rasa cemas. Mulailah sekarang, walau sekadar satu baris kalimat.",
  "Konsistensi harian jauh lebih berdampak dan bernilai daripada begadang semalaman sebelum deadline."
];

export default function RightSidebar({ user, tasks, isOpen = false }: RightSidebarProps) {
  const totalCompleted = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progressPercent = totalTasks > 0 ? (totalCompleted / totalTasks) * 100 : 0;

  const pending = tasks.filter(t => !t.completed).length;
  const highPriority = tasks.filter(t => !t.completed && t.priority === 'High').length;

  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 8000); // Change quote every 8 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className={`w-[280px] sm:w-[300px] bg-slate-50/50 border-l border-slate-200 flex flex-col shrink-0 p-6 overflow-y-auto space-y-8 absolute right-0 xl:relative z-30 h-full transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full xl:translate-x-0'}`}>
      {/* DAILY PROGRESS */}
      <div>
        <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-4">Daily Progress</h3>
        
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm mb-4">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Tugas Selesai</h4>
            <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-slate-900">{totalCompleted} / {Math.max(1, totalTasks)}</span>
            <span className="text-[11px] font-semibold text-slate-500">Goal Terselesaikan</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
             <div className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-in-out" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">Sejauh ini {Math.round(progressPercent)}% tugas Anda telah rampung.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-center flex flex-col justify-center items-center h-24">
            <span className="text-2xl font-bold text-blue-600">{pending}</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">Menunggu</span>
          </div>
          <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-center flex flex-col justify-center items-center h-24">
            <span className="text-2xl font-bold text-rose-500">{highPriority}</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">High Focus</span>
          </div>
        </div>
      </div>

      {/* ACADEMIC PERFORMANCE */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Academic Performance</h3>
          <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider border border-blue-200/50">{user.gpa} GPA</span>
        </div>
        
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[11px] font-bold text-slate-500">NIM Proyeksi</span>
            <span className="text-[11px] font-bold text-slate-800">Semester 1–6</span>
          </div>
          
          <div className="w-full h-24 mb-4 relative flex items-end justify-between px-2">
             {/* Chart Mockup Line / Area */}
             <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent"></div>
             <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,80 Q20,80 40,60 T80,40 T100,50 L100,100 L0,100 Z" fill="rgba(59, 130, 246, 0.05)" />
                <path d="M0,80 Q20,80 40,60 T80,40 T100,50" fill="none" stroke="currentColor" className="text-blue-300" strokeWidth="2" />
             </svg>

             {['S1','S2','S3','S4','S5'].map((s, i) => (
                <div key={s} className="relative flex flex-col items-center">
                   <div className="w-1 h-1 bg-blue-400 rounded-full absolute -top-3"></div>
                   <span className={`text-[9px] font-bold ${i === 3 ? 'text-blue-600' : 'text-slate-400'}`}>{s}</span>
                </div>
             ))}
          </div>
          <div className="border-t border-slate-100 pt-3">
             <p className="text-[9px] text-slate-400 font-medium leading-relaxed text-center px-2">
               Kemajuan belajar & penyelesaian tugas berbanding lurus dengan kestabilan indeks prestasi kumulatif.
             </p>
          </div>
        </div>
      </div>

      {/* INSPIRATION WIDGET */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col">
        <Sparkles className="w-5 h-5 text-blue-400 absolute top-4 right-4 opacity-30" />
        <div className="flex gap-3.5 relative z-10 mb-4 items-start pr-1">
          <div className="w-8 h-8 mt-0.5 shrink-0 bg-white rounded-xl shadow-sm border border-blue-100 flex items-center justify-center">
             <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
          </div>
          <div className="flex-1 flex min-h-[60px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.5 }}
                className="text-[11.5px] font-semibold text-slate-800 italic leading-relaxed w-full"
              >
                "{QUOTES[quoteIdx]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <button 
           onClick={() => setQuoteIdx((prev) => (prev + 1) % QUOTES.length)}
           className="text-[9px] font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700 transition-colors uppercase tracking-widest relative z-10 outline-none cursor-pointer w-max"
        >
           UBAH KUTIPAN <ArrowRight className="w-3 h-3" />
        </button>
      </div>

    </aside>
  );
}
