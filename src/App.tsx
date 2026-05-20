/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import type { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('student_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('student_user');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('student_user');
  };

  if (isLoading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('student_user', JSON.stringify(updatedUser));
    
    // Also update the registered users list so login screen has the latest profile (e.g. Avatar)
    const stored = localStorage.getItem('student_registered_users');
    if (stored) {
      try {
        const users: User[] = JSON.parse(stored);
        const updatedUsers = users.map(u => u.nim === updatedUser.nim ? updatedUser : u);
        localStorage.setItem('student_registered_users', JSON.stringify(updatedUsers));
      } catch (e) {}
    }
  };

  return (
    <>
      {!user ? (
        <Auth onAuthSuccess={setUser} />
      ) : (
        <Dashboard user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} />
      )}
    </>
  );
}
