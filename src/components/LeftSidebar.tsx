import React from 'react';
import { Plus, RotateCcw, LayoutDashboard, CheckSquare, Clock, LayoutGrid, Monitor, PenTool, FileText, Building2, Circle, Settings2 } from 'lucide-react';
import type { ViewFilter, Priority, CustomTag } from '../types';

interface LeftSidebarProps {
  view: ViewFilter;
  setView: (v: ViewFilter) => void;
  tag: string;
  setTag: (t: string) => void;
  priority: Priority | 'All';
  setPriority: (p: Priority | 'All') => void;
  viewCounts: Record<string, number>;
  tagCounts: Record<string, number>;
  priorityCounts: Record<string, number>;
  tags: CustomTag[];
  onEditTags: () => void;
  onAdd: () => void;
  onReset: () => void;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export default function LeftSidebar({
  view, setView,
  tag, setTag,
  priority, setPriority,
  viewCounts, tagCounts, priorityCounts,
  tags, onEditTags,
  onAdd, onReset,
  isOpen = false, setIsOpen
}: LeftSidebarProps) {
  const views: { id: ViewFilter; icon: React.ReactNode; color: string }[] = [
    { id: 'Semua Agenda', icon: <LayoutDashboard className="w-4 h-4" />, color: 'text-orange-500' },
    { id: 'Tugas Menunggu', icon: <Clock className="w-4 h-4" />, color: 'text-slate-500' },
    { id: 'Selesai Dikerjakan', icon: <CheckSquare className="w-4 h-4" />, color: 'text-emerald-500' }
  ];

  const priorities: { id: Priority; color: string }[] = [
    { id: 'High', color: 'text-rose-500' },
    { id: 'Medium', color: 'text-amber-500' },
    { id: 'Low', color: 'text-blue-500' },
  ];

  return (
    <aside className={`w-[260px] bg-white border-r border-slate-200 flex flex-col shrink-0 absolute xl:relative z-30 h-full transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full xl:translate-x-0'}`}>
      <div className="px-5 py-6 flex-1 overflow-y-auto space-y-8">
        
        <button 
          onClick={onAdd} 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-md shadow-blue-200/50 transition-colors flex items-center justify-center gap-2 text-[13px]"
        >
          <Plus className="w-4 h-4" /> Tambah Tugas Baru
        </button>

        {/* MAIN VIEWS */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-3">Main Views</h3>
          <ul className="space-y-0.5">
            {views.map((v) => (
              <li key={v.id}>
                <button
                  onClick={() => setView(v.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-medium transition-all ${
                    view === v.id 
                      ? 'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`${view === v.id ? 'text-blue-500' : v.color}`}>
                      {v.icon}
                    </span>
                    <span>{v.id}</span>
                  </div>
                  <span className={`text-[10px] py-[2px] px-[6px] rounded-full font-bold ${
                    view === v.id ? 'bg-white text-blue-600 font-bold' : 'text-slate-500'
                  }`}>
                    {viewCounts[v.id] || 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ACADEMIC TAGS */}
        <div>
          <div className="flex items-center justify-between px-2 mb-3">
             <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Academic Tags</h3>
             <button onClick={onEditTags} className="text-slate-400 hover:text-blue-500 transition-colors" title="Edit Kategori">
                <Settings2 className="w-3.5 h-3.5" />
             </button>
          </div>
          <ul className="space-y-0.5">
            <li>
               <button
                  onClick={() => setTag('Semua Kategori')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-medium transition-all ${
                    tag === 'Semua Kategori' 
                      ? 'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutGrid className="w-4 h-4 text-amber-500" />
                    <span>Semua Kategori</span>
                  </div>
                  <span className={`text-[10px] py-[2px] px-[6px] rounded-full font-bold ${
                    tag === 'Semua Kategori' ? 'bg-white text-blue-600 font-bold' : 'text-slate-500'
                  }`}>
                    {tagCounts['Semua Kategori'] || 0}
                  </span>
               </button>
            </li>
            {tags.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => setTag(t.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-medium transition-all ${
                    tag === t.name 
                      ? 'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm">{t.emoji}</span>
                    <span>{t.name}</span>
                  </div>
                  <span className={`text-[10px] py-[2px] px-[6px] rounded-full font-bold ${
                    tag === t.name ? 'bg-white text-blue-600 font-bold' : 'text-slate-500'
                  }`}>
                    {tagCounts[t.name] || 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* PRIORITY FILTERS */}
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-3">Priority Filters</h3>
          <ul className="space-y-0.5">
            {priorities.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => setPriority(priority === p.id ? 'All' : p.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-medium transition-all ${
                    priority === p.id 
                      ? 'bg-slate-50 text-slate-900 border border-slate-200 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Circle className={`w-3 h-3 fill-current ${p.color}`} />
                    <span className={priority === p.id ? 'font-bold' : ''}>{p.id}</span>
                  </div>
                  <span className="text-[10px] py-[2px] px-[6px] text-slate-500 font-bold">
                    {priorityCounts[p.id] || 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="p-4 border-t border-slate-200/60">
        <button 
          onClick={onReset}
          className="w-full text-slate-500 hover:text-slate-800 text-[11px] font-bold tracking-wide py-2.5 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors bg-white shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Data Kuliah
        </button>
      </div>
    </aside>
  );
}
