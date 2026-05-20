import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { CustomTag } from '../types';

interface TagEditModalProps {
  tags: CustomTag[];
  setTags: React.Dispatch<React.SetStateAction<CustomTag[]>>;
  onClose: () => void;
}

const EMOJI_OPTIONS = [
  '📚', '💻', '🎨', '📝', '🏢', '🔬', '📊', '🌐', 
  '🧠', '⚙️', '💡', '📅', '📎', '📁', '📈', '🚀', 
  '🎯', '🛠️', '📖', '🎓', '💼', '🧪', '📱', '⌨️',
  '✒️', '📐', '🗣️', '💭', '✏️', '📌', '📬', '🎧'
];

export default function TagEditModal({ tags, setTags, onClose }: TagEditModalProps) {
  const [newTagName, setNewTagName] = useState('');
  const [newTagEmoji, setNewTagEmoji] = useState('📚');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName.trim()) return;
    const newTag: CustomTag = {
      id: crypto.randomUUID(),
      name: newTagName.trim(),
      emoji: newTagEmoji
    };
    setTags([...tags, newTag]);
    setNewTagName('');
  };

  const handleRemove = (id: string) => {
    setTags(tags.filter(t => t.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">Edit Kategori (Academic Tags)</h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-5 overflow-y-auto flex-1">
          <ul className="space-y-3">
            {tags.map(tag => (
              <li key={tag.id} className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{tag.emoji}</span>
                  <span className="font-semibold text-slate-700 text-sm">{tag.name}</span>
                </div>
                <button 
                  onClick={() => handleRemove(tag.id)} 
                  className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all"
                  title="Hapus kategori"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
            {tags.length === 0 && (
              <li className="text-center text-slate-400 text-sm py-4">Belum ada kategori kustom.</li>
            )}
          </ul>
        </div>

        <div className="p-5 border-t border-slate-100 bg-slate-50/50">
          <form onSubmit={handleAdd} className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tambah Kategori Baru</h3>
            <div className="flex gap-2 relative">
              <div className="w-16 shrink-0 relative">
                <button 
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-center text-xl hover:bg-slate-50 transition-colors flex justify-center items-center h-full outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {newTagEmoji}
                </button>
                
                {showEmojiPicker && (
                  <div className="absolute bottom-full left-0 mb-2 w-64 bg-white border border-slate-200 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] p-2 grid grid-cols-8 gap-1 z-10 animate-in fade-in zoom-in-95 duration-100 origin-bottom-left">
                    {EMOJI_OPTIONS.map(emoji => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => { setShowEmojiPicker(false); setNewTagEmoji(emoji); }}
                        className={`p-1.5 rounded-lg text-lg transition-colors ${newTagEmoji === emoji ? 'bg-blue-50 border border-blue-200 shadow-sm' : 'hover:bg-slate-100 border border-transparent'}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <input 
                type="text" 
                value={newTagName}
                onChange={e => setNewTagName(e.target.value)}
                placeholder="Nama kategori"
                className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-medium outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>
            <button type="submit" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2">
              <Plus className="w-4 h-4" /> Tambah
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
