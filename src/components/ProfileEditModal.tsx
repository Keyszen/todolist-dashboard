import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Upload, Camera } from 'lucide-react';
import type { User } from '../types';

interface ProfileEditModalProps {
  user: User;
  onUpdate: (user: User) => void;
  onClose: () => void;
}

export default function ProfileEditModal({ user, onUpdate, onClose }: ProfileEditModalProps) {
  const [name, setName] = useState(user.name);
  const [major, setMajor] = useState(user.major);
  const [semester, setSemester] = useState(user.semester.toString());
  const [gpa, setGpa] = useState(user.gpa.toString());
  const [nim, setNim] = useState(user.nim);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...user,
      name,
      major,
      semester: parseInt(semester, 10) || 1,
      gpa: parseFloat(gpa) || 0,
      nim,
      avatarUrl
    });
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-800">Edit Profil Anda</h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex flex-col items-center mb-6">
            <div className="relative w-20 h-20 bg-blue-100 rounded-full mb-3 flex items-center justify-center overflow-hidden border-2 border-white shadow-md">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-bold text-blue-600 uppercase">{name.charAt(0)}</span>
              )}
              <button 
                type="button" 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
              >
                <Camera className="w-6 h-6 text-white" />
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1.5"
            >
              <Upload className="w-3 h-3" /> Unggah Foto
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">NAMA LENGKAP</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:bg-white focus:border-blue-400" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">PROGRAM STUDI</label>
              <input type="text" required value={major} onChange={e => setMajor(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:bg-white focus:border-blue-400" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">SEMESTER</label>
                <input type="number" required value={semester} onChange={e => setSemester(e.target.value)} min="1" max="14" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:bg-white focus:border-blue-400" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">IPK (GPA)</label>
                <input type="number" step="0.01" required value={gpa} onChange={e => setGpa(e.target.value)} min="0" max="4.0" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:bg-white focus:border-blue-400" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">NIM</label>
              <input type="text" required value={nim} onChange={e => setNim(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium outline-none focus:bg-white focus:border-blue-400" />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl font-bold text-sm bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">Batal</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-md shadow-blue-200/50">Simpan Perubahan</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
