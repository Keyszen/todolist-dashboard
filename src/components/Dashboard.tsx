import React, { useState, useEffect } from 'react';
import type { User, Task, ViewFilter, CustomTag, Priority } from '../types';
import TopBar from './TopBar';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import MainContent from './MainContent';
import TagEditModal from './TagEditModal';

interface DashboardProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
}

export default function Dashboard({ user, onUpdateUser, onLogout }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(`student_tasks_${user.nim}`);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1', title: 'Buat Tugas Pertama Anda Dengan Klik Tombol "+ Tambah Tugas"',
        category: 'Panduan Penggunaan', priority: 'High',
        deadline: new Date().toISOString(), completed: false, createdAt: new Date().toISOString(),
        description: 'Selamat datang! Tugas ini adalah contoh.\n\nAnda dapat melihat detail tugas dengan mengklik tombol panah ke bawah pada tugas ini. Anda dapat mengklik tombol centang di sebelah kiri untuk menandai tugas sebagai selesai, atau tombol tempat sampah untuk menghapusnya.'
      },
      {
        id: '2', title: 'Jelajahi Fitur Kategori (Academic Tags) Dan Prioritas',
        category: 'Panduan Penggunaan', priority: 'Medium',
        deadline: new Date(Date.now() + 86400000).toISOString(), completed: false, createdAt: new Date().toISOString(),
        description: 'Anda dapat menyesuaikan kategori tugas Anda (Academic Tags) dengan mengklik tombol "Edit Tags" berlogo pensil di sidebar sebelah kiri.'
      },
      {
        id: '3', title: 'Hapus Panduan Ini Jika Anda Sudah Paham',
        category: 'Panduan Penggunaan', priority: 'Low',
        deadline: new Date(Date.now() + 86400000 * 2).toISOString(), completed: false, createdAt: new Date().toISOString()
      }
    ];
  });

  const [tags, setTags] = useState<CustomTag[]>(() => {
    const saved = localStorage.getItem(`student_tags_${user.nim}`);
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: 'Kampus & Organisasi', emoji: '🏢' },
      { id: '2', name: 'Panduan Penggunaan', emoji: '👋' }
    ];
  });

  useEffect(() => {
    localStorage.setItem(`student_tasks_${user.nim}`, JSON.stringify(tasks));
  }, [tasks, user.nim]);

  useEffect(() => {
    localStorage.setItem(`student_tags_${user.nim}`, JSON.stringify(tags));
  }, [tags, user.nim]);

  const [view, setView] = useState<ViewFilter>('Semua Agenda');
  const [tag, setTag] = useState<string>('Semua Kategori');
  const [priority, setPriority] = useState<Priority | 'All'>('All');
  const [isAdding, setIsAdding] = useState(false);
  const [isEditingTags, setIsEditingTags] = useState(false);
  
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(false);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);

  // Computations
  const viewCounts = {
    'Semua Agenda': tasks.length,
    'Tugas Menunggu': tasks.filter(t => !t.completed).length,
    'Selesai Dikerjakan': tasks.filter(t => t.completed).length
  };
  
  const tagCounts = tasks.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    acc['Semua Kategori'] = (acc['Semua Kategori'] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const priorityCounts = tasks.reduce((acc, t) => {
    if (!t.completed) acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const handleResetData = () => {
    if (window.confirm("Yakin ingin menghapus semua tugas?")) {
       setTasks([]);
    }
  };

  const resetFilters = () => {
    setView('Semua Agenda');
    setTag('Semua Kategori');
    setPriority('All');
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans text-slate-800 overflow-hidden selection:bg-blue-200">
      <TopBar 
        user={user} 
        onUpdateUser={onUpdateUser} 
        onLogout={onLogout} 
        onToggleLeftSidebar={() => setIsLeftSidebarOpen(!isLeftSidebarOpen)}
        onToggleRightSidebar={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
      />
      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile Backdrop for Left Sidebar */}
        {isLeftSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-20 xl:hidden"
            onClick={() => setIsLeftSidebarOpen(false)}
          ></div>
        )}

        <LeftSidebar 
          view={view} setView={setView}
          tag={tag} setTag={setTag}
          priority={priority} setPriority={setPriority}
          viewCounts={viewCounts} tagCounts={tagCounts} priorityCounts={priorityCounts}
          tags={tags} onEditTags={() => setIsEditingTags(true)}
          onAdd={() => {
            setIsAdding(true);
            setIsLeftSidebarOpen(false); // Close on mobile after click
          }}
          onReset={handleResetData}
          isOpen={isLeftSidebarOpen}
          setIsOpen={setIsLeftSidebarOpen}
        />
        <MainContent 
          user={user} tasks={tasks} setTasks={setTasks}
          view={view} tag={tag} setTag={setTag} priority={priority} 
          tags={tags}
          resetFilters={resetFilters}
          isAdding={isAdding} setIsAdding={setIsAdding}
        />

        {/* Mobile Backdrop for Right Sidebar */}
        {isRightSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-20 xl:hidden"
            onClick={() => setIsRightSidebarOpen(false)}
          ></div>
        )}

        <RightSidebar user={user} tasks={tasks} isOpen={isRightSidebarOpen} />
      </div>
      {isEditingTags && (
        <TagEditModal tags={tags} setTags={setTags} onClose={() => setIsEditingTags(false)} />
      )}
    </div>
  );
}
