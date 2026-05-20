import React, { useState } from 'react';
import { Search, LogOut, Settings, Menu, LayoutPanelLeft } from 'lucide-react';
import type { User } from '../types';
import ProfileEditModal from './ProfileEditModal';

interface TopBarProps {
  user: User;
  onUpdateUser?: (user: User) => void;
  onLogout: () => void;
  onToggleLeftSidebar?: () => void;
  onToggleRightSidebar?: () => void;
}

export default function TopBar({ user, onUpdateUser, onLogout, onToggleLeftSidebar, onToggleRightSidebar }: TopBarProps) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  const initial = user.name.charAt(0).toUpperCase();
  const firstName = user.name.split(' ')[0];

  return (
    <>
      <header className="h-[68px] bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-30 relative">
        {/* Left */}
        <div className="flex items-center gap-3 w-auto xl:w-[260px] xl:shrink-0">
          {onToggleLeftSidebar && (
            <button 
              onClick={onToggleLeftSidebar}
              className="p-2 -ml-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg xl:hidden transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <div className="w-10 h-10 bg-blue-600 rounded-xl hidden sm:flex items-center justify-center overflow-hidden text-white font-bold text-xl uppercase shadow-md shadow-blue-200/50">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              initial
            )}
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-slate-900 text-sm">{firstName}</h1>
              <span className="px-2 py-[2px] bg-blue-100/80 text-blue-700 text-[9px] font-bold uppercase rounded-full tracking-wider border border-blue-200 hidden md:inline-block">{user.major}</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">To do List</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl px-2 sm:px-6">
          <div className="relative group">
            <Search className="w-4 h-4 absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Cari tugas..." 
              className="w-full bg-slate-100 hover:bg-slate-200/50 focus:bg-white border focus:border-blue-500/50 border-transparent rounded-[20px] py-2 sm:py-2.5 pl-9 sm:pl-11 pr-4 text-[13px] font-medium outline-none text-slate-700 transition-all placeholder:text-slate-400 shadow-sm"
            />
          </div>
        </div>

        {/* Right User Info */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
          <div className="text-right flex flex-col justify-end hidden lg:flex">
            <p className="text-[13px] font-bold text-slate-800 leading-tight">{user.name}</p>
            <p className="text-[11px] text-slate-500 font-medium tracking-wide">Semester {user.semester} • NIM {user.nim}</p>
          </div>
          <button 
            onClick={() => onUpdateUser && setIsEditingProfile(true)}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 rounded-full flex items-center justify-center overflow-hidden text-white font-bold text-sm cursor-pointer hover:ring-2 hover:ring-blue-300 transition-all shadow-md shadow-blue-200/50 ring-2 ring-white"
            title="Edit Profil"
          >
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              initial
            )}
          </button>
          
          {onToggleRightSidebar && (
            <button 
              onClick={onToggleRightSidebar}
              className="p-2 sm:hidden text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-full transition-colors ml-1"
            >
              <LayoutPanelLeft className="w-5 h-5" />
            </button>
          )}

          <div className="hidden sm:block w-[1px] h-6 bg-slate-200 mx-1 sm:mx-2"></div>
          <button 
            onClick={onLogout}
            className="hidden sm:flex w-9 h-9 bg-white border border-slate-200 hover:bg-red-50 text-slate-500 hover:text-red-500 hover:border-red-200 rounded-full items-center justify-center transition-all shadow-sm"
            title="Keluar (Logout)"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {isEditingProfile && onUpdateUser && (
        <ProfileEditModal 
          user={user} 
          onUpdate={onUpdateUser} 
          onClose={() => setIsEditingProfile(false)} 
        />
      )}
    </>
  );
}
