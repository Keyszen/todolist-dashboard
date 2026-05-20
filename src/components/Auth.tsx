import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, User, Briefcase, GraduationCap, ArrowRight, UserCheck } from 'lucide-react';
import type { User as UserType } from '../types';

interface AuthProps {
  onAuthSuccess: (user: UserType) => void;
}

export default function Auth({ onAuthSuccess }: AuthProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [major, setMajor] = useState('');
  const [semester, setSemester] = useState('2');
  const [gpa, setGpa] = useState('3.92');
  const [nim, setNim] = useState('');
  
  const [registeredUsers, setRegisteredUsers] = useState<UserType[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('student_registered_users');
    if (stored) {
      try {
        const users = JSON.parse(stored);
        if (users && users.length > 0) {
          setRegisteredUsers(users);
          setIsLogin(true); // default to login if there are users
        }
      } catch (e) {}
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLogin) {
      const newUser: UserType = {
        name,
        major,
        semester: parseInt(semester, 10),
        gpa: parseFloat(gpa) || 0,
        nim
      };
      
      const newUsers = [newUser, ...registeredUsers.filter(u => u.nim !== newUser.nim)];
      localStorage.setItem('student_registered_users', JSON.stringify(newUsers));
      localStorage.setItem('student_user', JSON.stringify(newUser));
      onAuthSuccess(newUser);
    }
  };

  const handleLoginSelect = (selectedUser: UserType) => {
    localStorage.setItem('student_user', JSON.stringify(selectedUser));
    onAuthSuccess(selectedUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100"
      >
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
              <BookOpen className="text-white w-8 h-8" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
            {isLogin ? 'Selamat Datang Kembali!' : 'Mulai Perjalananmu'}
          </h2>
          <p className="text-center text-slate-500 mb-8 text-sm">
            {isLogin ? 'Pilih akun untuk masuk ke dashboard Anda' : 'Daftar untuk membuat student dashboard personal'}
          </p>

          {!isLogin ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Jurusan Kuliah</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Sistem Informasi"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">NIM / ID Mahasiswa</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Masukkan NIM"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Semester</label>
                  <select 
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none"
                  >
                    {[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(num => (
                      <option key={num} value={num}>Semester {num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">IPK Terakhir</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <input 
                      type="number" 
                      step="0.01"
                      min="0"
                      max="4.00"
                      required
                      value={gpa}
                      onChange={(e) => setGpa(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="3.85"
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 group mt-6"
              >
                Daftar Sekarang
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              {registeredUsers.length > 0 ? (
                registeredUsers.map(u => (
                  <button
                    key={u.nim}
                    onClick={() => handleLoginSelect(u)}
                    className="w-full text-left p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50/50 transition-all flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold overflow-hidden shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                      {u.avatarUrl ? (
                         <img src={u.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                         u.name.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{u.name}</h3>
                      <p className="text-sm text-slate-500">{u.major} • NIM: {u.nim}</p>
                    </div>
                    <UserCheck className="w-5 h-5 opacity-0 group-hover:opacity-100 text-blue-600 ml-auto transition-opacity" />
                  </button>
                ))
              ) : (
                <div className="text-center text-slate-500 py-4">Belum ada akun terdaftar pada perangkat ini.</div>
              )}
            </div>
          )}

          <div className="mt-6 text-center pt-4 border-t border-slate-100">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-slate-500 hover:text-blue-600 font-medium transition-colors"
            >
              {isLogin ? 'Belum punya akun? Daftar Akun Baru' : 'Sudah punya akun? Pilih Akun Anda'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
