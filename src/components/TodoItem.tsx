import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Trash2, Circle, ChevronDown, AlignLeft, Link as LinkIcon, ListChecks, Clock, Calendar, Pencil } from 'lucide-react';
import type { Task, CustomTag } from '../types';

interface TodoItemProps {
  task: Task;
  tags?: CustomTag[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ task, tags = [], onToggle, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'High': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Low': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const TAG_COLORS = [
    'text-blue-600 bg-blue-50 border-blue-100',
    'text-rose-600 bg-rose-50 border-rose-100',
    'text-emerald-600 bg-emerald-50 border-emerald-100',
    'text-purple-600 bg-purple-50 border-purple-100',
    'text-amber-600 bg-amber-50 border-amber-100',
    'text-cyan-600 bg-cyan-50 border-cyan-100',
    'text-fuchsia-600 bg-fuchsia-50 border-fuchsia-100',
    'text-indigo-600 bg-indigo-50 border-indigo-100',
    'text-sky-600 bg-sky-50 border-sky-100',
  ];

  const getTagStyle = (category: string) => {
    // Check specific known mappings for backward consistency, but allow any other to have a nice color
    if (category.includes('Coding')) return TAG_COLORS[0];
    if (category.includes('Campus')) return TAG_COLORS[1];
    if (category.includes('Assignments') || category.includes('Tugas')) return TAG_COLORS[2];
    if (category.includes('UI/UX') || category.includes('Design')) return TAG_COLORS[3];
    
    // Hash function to assign deterministic color to any new or custom tag
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
       hash = category.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % TAG_COLORS.length;
    return TAG_COLORS[index];
  };

  const tagData = tags.find(t => t.name === task.category);
  const emoji = tagData ? tagData.emoji : '';

  const hasAdvanced = !!(task.description || (task.subtasks && task.subtasks.length > 0) || (task.links && task.links.length > 0));

  const formatDeadline = (dateString: string) => {
    const d = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = d.toDateString() === today.toDateString();
    const isTomorrow = d.toDateString() === tomorrow.toDateString();

    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const dateStr = d.toLocaleDateString('id-ID', options);

    if (isToday) return `Hari ini (${dateStr})`;
    if (isTomorrow) return `Besok (${dateStr})`;
    
    const diffTime = d.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 1 && diffDays <= 7) return `${diffDays} hari lagi (${dateStr})`;
    
    return dateStr;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`group relative bg-white border border-slate-200 rounded-[20px] transition-all flex flex-col overflow-hidden mb-3 ${
        task.completed 
          ? 'opacity-60 bg-slate-50/50' 
          : 'shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.1)] hover:border-slate-300'
      }`}
    >
      <div className="flex items-start gap-4 p-5">
        <button
          onClick={() => onToggle(task.id)}
          className={`shrink-0 w-6 h-6 mt-1 rounded-[8px] border-2 flex items-center justify-center transition-all ${
            task.completed 
              ? 'bg-blue-600 border-blue-600 text-white' 
              : 'border-slate-200 group-hover:border-blue-400 text-transparent hover:text-blue-200 bg-slate-50'
          }`}
        >
          <Check className="w-4 h-4" />
        </button>

        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Row: Tags + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              {/* Category */}
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${getTagStyle(task.category)}`}>
                {emoji && <span>{emoji}</span>} {task.category}
              </span>
              
              {/* Priority */}
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${getPriorityColor()}`}>
                 <Circle className="w-1.5 h-1.5 fill-current" />
                 {task.priority} Priority
              </span>

              {/* Estimation */}
              {task.estimation && (
                 <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-500">
                   <Clock className="w-3.5 h-3.5" /> {task.estimation}
                 </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:self-start opacity-100 sm:opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
              <button
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all focus:outline-none"
                title="Edit Tugas"
              >
                <Pencil className="w-4 h-4" />
              </button>
              {hasAdvanced && (
                <button
                   onClick={() => setIsExpanded(!isExpanded)}
                   className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all focus:outline-none"
                   title={isExpanded ? 'Tutup Detail' : 'Lihat Detail'}
                >
                   <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              )}
              <button
                onClick={() => onDelete(task.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all focus:outline-none"
                title="Hapus Tugas"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Middle Row: Title */}
          <h4 className={`text-[16px] font-semibold mb-2 transition-colors pr-8 ${
            task.completed ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-800'
          }`}>
            {task.title.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
          </h4>

          {/* Bottom Row: Due Date */}
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-slate-500">
             <Calendar className="w-4 h-4" />
             <span>Due: {formatDeadline(task.deadline)}</span>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isExpanded && hasAdvanced && (
          <motion.div 
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             exit={{ opacity: 0, height: 0 }}
             className="px-5 pb-5 pt-1 text-sm bg-slate-50/50"
          >
             <div className="pt-4 border-t border-slate-100 flex flex-col space-y-4 ml-10">
                {task.description && (
                  <div className="flex gap-2.5">
                     <AlignLeft className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                     <p className="text-slate-600 text-[13px] leading-relaxed whitespace-pre-wrap">{task.description}</p>
                  </div>
                )}
                {task.subtasks && task.subtasks.length > 0 && (
                  <div className="flex gap-2.5">
                     <ListChecks className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                     <ul className="flex flex-col space-y-2 flex-1">
                       {task.subtasks.map((sub, i) => (
                         <li key={sub.id} className="flex gap-2 items-start">
                           <span className="text-[11px] text-slate-400 mt-1 font-medium">{i+1}.</span>
                           <span className="text-[13px] text-slate-600">{sub.title}</span>
                         </li>
                       ))}
                     </ul>
                  </div>
                )}
                {task.links && task.links.length > 0 && (
                  <div className="flex gap-2.5">
                     <LinkIcon className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                     <ul className="flex flex-col space-y-2 flex-1">
                       {task.links.map((link, i) => (
                         <li key={i} className="flex gap-2 items-start">
                           <a href={link.startsWith('http') ? link : `https://${link}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-600 font-medium hover:underline text-[13px] truncate max-w-[250px]">
                              {link}
                           </a>
                         </li>
                       ))}
                     </ul>
                  </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TodoItem;
