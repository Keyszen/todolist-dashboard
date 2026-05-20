import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, BookOpen, Sparkles, Calendar, Clock, ChevronDown, PlusCircle, Plus, Trash2, Circle, Link as LinkIcon } from 'lucide-react';
import type { Task, ViewFilter, Priority, CustomTag, User } from '../types';
import TodoItem from './TodoItem';

interface MainContentProps {
  user: User;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  view: ViewFilter;
  tag: string;
  setTag: (t: string) => void;
  priority: Priority | 'All';
  tags: CustomTag[];
  resetFilters: () => void;
  isAdding: boolean;
  setIsAdding: (val: boolean) => void;
}

export default function MainContent({
  user, tasks, setTasks, view, tag, setTag, priority, tags, resetFilters, isAdding, setIsAdding
}: MainContentProps) {

  const handleToggle = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };
  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const [sortOrder, setSortOrder] = React.useState<string>('Prioritas');

  // Filtering
  const filteredTasks = tasks.filter(t => {
    if (view === 'Selesai Dikerjakan' && !t.completed) return false;
    if (view === 'Tugas Menunggu' && t.completed) return false;
    if (tag !== 'Semua Kategori' && t.category !== tag) return false;
    if (priority !== 'All' && t.priority !== priority) return false;
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortOrder === 'Abjad') {
      return a.title.localeCompare(b.title);
    } else if (sortOrder === 'Terbaru') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else if (sortOrder === 'Deadline') {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    } else {
      // Prioritas
      const priorityWeight: Record<Priority, number> = {
        'High': 3,
        'Medium': 2,
        'Low': 1
      };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
  });

  const [newTaskTitle, setNewTaskTitle] = React.useState('');
  const [newTaskTag, setNewTaskTag] = React.useState<string>(tags[0]?.name || 'Semua Kategori');
  const [newTaskPriority, setNewTaskPriority] = React.useState<Priority>('High');
  const [newTaskDeadline, setNewTaskDeadline] = React.useState<string>(new Date().toISOString().split('T')[0]);
  const [newTaskEstimation, setNewTaskEstimation] = React.useState<string>('');
  
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [newTaskDescription, setNewTaskDescription] = React.useState('');
  
  const [newTaskSubtasks, setNewTaskSubtasks] = React.useState<{id: string, title: string}[]>([]);
  const [newSubtaskInput, setNewSubtaskInput] = React.useState('');
  
  const [newTaskLinks, setNewTaskLinks] = React.useState<string[]>([]);
  const [newLinkInput, setNewLinkInput] = React.useState('');
  
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      category: newTaskTag,
      priority: newTaskPriority,
      deadline: new Date(newTaskDeadline).toISOString(),
      estimation: newTaskEstimation,
      description: newTaskDescription,
      links: [...newTaskLinks, ...(newLinkInput.trim() ? [newLinkInput.trim()] : [])],
      subtasks: [...newTaskSubtasks.map(s => ({ ...s, completed: false })), ...(newSubtaskInput.trim() ? [{ id: crypto.randomUUID(), title: newSubtaskInput.trim(), completed: false }] : [])],
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskTitle('');
    setNewTaskEstimation('');
    setNewTaskDescription('');
    setNewTaskSubtasks([]);
    setNewSubtaskInput('');
    setNewTaskLinks([]);
    setNewLinkInput('');
    setShowAdvanced(false);
    setIsAdding(false);
  };

  const handleAddSubtask = () => {
    if (!newSubtaskInput.trim()) return;
    setNewTaskSubtasks([...newTaskSubtasks, { id: crypto.randomUUID(), title: newSubtaskInput.trim() }]);
    setNewSubtaskInput('');
  };

  const handleAddLink = () => {
    if (!newLinkInput.trim()) return;
    setNewTaskLinks([...newTaskLinks, newLinkInput.trim()]);
    setNewLinkInput('');
  };

  const hasActiveFilters = view !== 'Semua Agenda' || tag !== 'Semua Kategori' || priority !== 'All';

  const todayStr = new Date().toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50/20 relative">
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto min-h-full flex flex-col space-y-6">
        
        {/* HEADER */}
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Today's Focus</h1>
            <p className="text-xs font-medium text-slate-500 mt-1">{todayStr} • Workspace Mahasiswa {user.major}</p>
          </div>
          <div>
            <select 
               value={sortOrder}
               onChange={(e) => setSortOrder(e.target.value)}
               className="bg-white border border-slate-200 text-slate-700 text-[11px] font-bold rounded-lg px-3 py-2 cursor-pointer shadow-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            >
               <option value="Prioritas">🔥 Prioritas</option>
               <option value="Terbaru">⏱ Terbaru</option>
               <option value="Abjad">🔤 Abjad</option>
               <option value="Deadline">📅 Deadline</option>
            </select>
          </div>
        </header>

        {/* ACTIVE FILTERS BANNER */}
        <AnimatePresence>
          {hasActiveFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex justify-between items-center"
            >
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-blue-500" />
                <p className="text-[12px] font-medium text-blue-800">
                  Menampilkan filter aktif: status <span className="font-bold">{view}</span>, 
                  kategori <span className="font-bold">{tag}</span>, 
                  prioritas <span className="font-bold">{priority}</span>
                </p>
              </div>
              <button onClick={resetFilters} className="bg-white border border-blue-200 text-blue-600 px-4 py-1.5 text-[11px] font-bold rounded-lg shadow-sm hover:bg-blue-100 transition-colors">
                Reset Filter
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* INLINE ADD FORM */}
        <AnimatePresence>
          {isAdding && (
             <motion.form 
             initial={{ opacity: 0, y: -10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, scale: 0.95 }}
             onSubmit={handleAddSubmit}
             className="bg-white border border-slate-200 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col space-y-6 mb-6 relative z-10"
           >
             {/* Header */}
             <div className="flex justify-between items-center border-b border-slate-100 pb-4">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                   <Sparkles className="w-4 h-4" />
                 </div>
                 <h2 className="font-bold text-slate-800 text-[15px]">Tambah Tugas & Agenda Kuliah</h2>
               </div>
               <button type="button" onClick={() => setIsAdding(false)} className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Batal</button>
             </div>
 
             {/* Nama Tugas */}
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nama Tugas / Kegiatan *</label>
               <input 
                 autoFocus 
                 required
                 type="text" 
                 value={newTaskTitle}
                 onChange={e => setNewTaskTitle(e.target.value)}
                 placeholder="Contoh: Membuat rancangan schema DB perpustakaan..." 
                 className="w-full bg-slate-50/50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:border-blue-300 focus:ring-4 focus:ring-blue-50 transition-all placeholder:text-slate-400 text-slate-700" 
               />
             </div>
 
             {/* Kategori */}
             <div className="space-y-2">
               <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kategori Mata Kuliah / Bidang</label>
               <div className="flex overflow-x-auto pb-2 -mx-2 px-2 gap-3 snap-x">
                 {tags.map(t => (
                   <button 
                     key={t.id}
                     type="button" 
                     onClick={() => setNewTaskTag(t.name)} 
                     className={`flex flex-col shrink-0 min-w-[120px] items-center justify-center gap-2 p-3 rounded-xl border transition-all snap-start ${
                       newTaskTag === t.name 
                         ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' 
                         : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                     }`}
                   >
                     <span className="text-xl">{t.emoji}</span>
                     <span className="text-[11px] font-bold text-center leading-tight">{t.name}</span>
                   </button>
                 ))}
               </div>
             </div>
 
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Prioritas */}
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tingkat Prioritas</label>
                   <div className="flex p-1 bg-slate-50 rounded-xl border border-slate-100 h-11 relative">
                      {['High', 'Medium', 'Low'].map((p) => {
                        const color = p === 'High' ? 'text-rose-500' : p === 'Medium' ? 'text-amber-500' : 'text-blue-500';
                        const icon = p === 'High' ? '🔥' : p === 'Medium' ? '⚡' : '💤';
                        const isActive = newTaskPriority === p;
                        return (
                          <button 
                            key={p} type="button" onClick={() => setNewTaskPriority(p as Priority)}
                            className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-bold rounded-lg transition-all z-10 ${
                              isActive ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                            }`}
                          >
                            <span className={isActive ? color : 'grayscale opacity-50'}>{icon}</span> {p === 'Medium' ? 'Med' : p}
                          </button>
                        )
                      })}
                   </div>
                </div>
                {/* Deadline */}
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5"/> Tenggat Waktu (Deadline)</label>
                   <input 
                     type="date" 
                     required
                     value={newTaskDeadline}
                     onChange={e => setNewTaskDeadline(e.target.value)}
                     className="w-full h-11 bg-slate-50/50 border border-slate-100 rounded-xl px-3 text-sm font-semibold outline-none focus:bg-white focus:border-blue-300 text-slate-700" 
                   />
                </div>
                {/* Estimasi */}
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Estimasi Waktu Pengerjaan</label>
                   <input 
                     type="text" 
                     value={newTaskEstimation}
                     onChange={e => setNewTaskEstimation(e.target.value)}
                     placeholder="Contoh: 3 Jam, 2 Hari..." 
                     className="w-full h-11 bg-slate-50/50 border border-slate-100 rounded-xl px-3 text-sm font-medium outline-none focus:bg-white focus:border-blue-300 placeholder:text-slate-400 text-slate-700" 
                   />
                </div>
             </div>
 
             <AnimatePresence>
              {showAdvanced && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6 pt-2 border-t border-slate-100 overflow-hidden"
                >
                  <div className="space-y-2 flex flex-col">
                     <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">DESKRIPSI DETAIL / INSTRUKSI DOSEN</label>
                     <textarea 
                       value={newTaskDescription}
                       onChange={e => setNewTaskDescription(e.target.value)}
                       placeholder="Masukkan detail instruksi tugas, cakupan materi, atau catatan praktikum..." 
                       className="w-full h-20 bg-slate-50/50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:border-blue-300 transition-all placeholder:text-slate-400 text-slate-700 resize-none" 
                     />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
                    <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">SUB-TUGAS (LANGKAH KERJA)</label>
                       <div className="flex gap-2">
                         <input 
                           type="text" 
                           value={newSubtaskInput}
                           onChange={e => setNewSubtaskInput(e.target.value)}
                           onKeyDown={e => { if(e.key === 'Enter') { e.preventDefault(); handleAddSubtask(); } }}
                           placeholder="Contoh: Cari jurnal referensi..." 
                           className="flex-1 h-10 bg-white border border-slate-200 rounded-lg px-3 text-sm font-medium outline-none focus:border-blue-300 transition-all placeholder:text-slate-400 text-slate-700" 
                         />
                         <button type="button" onClick={handleAddSubtask} className="w-10 h-10 shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors">
                           <Plus className="w-5 h-5" />
                         </button>
                       </div>
                       
                       <div className="flex-1 flex flex-col justify-center">
                         {newTaskSubtasks.length > 0 ? (
                           <ul className="space-y-2">
                             {newTaskSubtasks.map((st) => (
                               <li key={st.id} className="flex gap-2 items-center text-xs font-medium text-slate-600">
                                 <Circle className="w-1.5 h-1.5 fill-slate-400 text-slate-400 shrink-0" />
                                 <span className="truncate flex-1">{st.title}</span>
                                 <button type="button" onClick={() => setNewTaskSubtasks(newTaskSubtasks.filter(s => s.id !== st.id))} className="text-slate-400 hover:text-red-500 transition-colors">
                                   <Trash2 className="w-3.5 h-3.5" />
                                 </button>
                               </li>
                             ))}
                           </ul>
                         ) : (
                           <p className="text-center text-xs text-slate-400 italic my-2">Belum ada sub-tugas ditambahkan.</p>
                         )}
                       </div>
                    </div>

                    <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">TAUTAN REFERENSI (LMS / DRIVE / FIGMA)</label>
                       <div className="flex gap-2">
                         <input 
                           type="url" 
                           value={newLinkInput}
                           onChange={e => setNewLinkInput(e.target.value)}
                           onKeyDown={e => { if(e.key === 'Enter') { e.preventDefault(); handleAddLink(); } }}
                           placeholder="Contoh: drive.google.com/..." 
                           className="flex-1 h-10 bg-white border border-slate-200 rounded-lg px-3 text-sm font-medium outline-none focus:border-blue-300 transition-all placeholder:text-slate-400 text-slate-700" 
                         />
                         <button type="button" onClick={handleAddLink} className="w-10 h-10 shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors">
                           <LinkIcon className="w-4 h-4" />
                         </button>
                       </div>
                       
                       <div className="flex-1 flex flex-col justify-center">
                         {newTaskLinks.length > 0 ? (
                           <ul className="space-y-2">
                             {newTaskLinks.map((link, i) => (
                               <li key={i} className="flex gap-2 items-center text-xs font-medium text-blue-600">
                                 <LinkIcon className="w-3 h-3 shrink-0" />
                                 <span className="truncate flex-1">{link}</span>
                                 <button type="button" onClick={() => setNewTaskLinks(newTaskLinks.filter((_, idx) => idx !== i))} className="text-slate-400 hover:text-red-500 transition-colors">
                                   <Trash2 className="w-3.5 h-3.5" />
                                 </button>
                               </li>
                             ))}
                           </ul>
                         ) : (
                           <p className="text-center text-xs text-slate-400 italic my-2">Belum ada tautan ditambahkan.</p>
                         )}
                       </div>
                    </div>
                  </div>
                </motion.div>
              )}
             </AnimatePresence>

             <div className="pt-2 border-t border-slate-100 flex justify-between items-center flex-wrap gap-4">
                <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors outline-none cursor-pointer">
                  {showAdvanced ? 'Sembunyikan Opsi Lanjutan' : 'Tampilkan Opsi Lanjutan (Deskripsi, Subtask, Link)'} <ChevronDown className={`w-3 h-3 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
                </button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[13px] px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-md shadow-blue-200/50 transition-all ml-auto">
                  <PlusCircle className="w-4 h-4" /> Tambah Tugas
                </button>
             </div>
           </motion.form>
          )}
        </AnimatePresence>

        {/* TASK LIST OR EMPTY STATE */}
        <div className="flex-1 flex flex-col">
          {sortedTasks.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center p-16 text-center shadow-sm flex-1">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
                <BookOpen className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-2">Tidak Ada Agenda Pelajaran</h3>
              <p className="text-[12px] text-slate-500 font-medium max-w-sm leading-relaxed">Semua tugas kuliah dengan filter ini telah selesai dibuat atau tidak ditemukan. Klik "+ Tambah Tugas Baru" di sidebar.</p>
            </div>
          ) : (
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {sortedTasks.map(task => (
                  <TodoItem key={task.id} task={task} tags={tags} onToggle={handleToggle} onDelete={handleDelete} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* BOTTOM TIP */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-start gap-4">
           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
             <span className="text-blue-500 font-bold text-[14px]">!</span>
           </div>
           <div>
             <h4 className="text-[12px] font-bold text-slate-800 mb-1">Rekomendasi Waktu Fokus Belajar</h4>
             <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Kamu bisa coba belajar intensif selama 50 menit lalu diselingi istirahat total selama 10 menit agar fokus tetap tajam tanpa bikin otak cepat jenuh. Opsi lainnya, manfaatkan waktu di pagi hari saat energi masih penuh, atau malam hari ketika suasana jauh lebih tenang dan bebas gangguan.</p>
           </div>
        </div>

      </div>
    </main>
  );
}
