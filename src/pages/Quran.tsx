import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SHORT_SURAHS } from '../constants';
import { Book, ChevronRight, Search, Bookmark as BookmarkIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { addBookmark, getBookmarks } from '../services/firestoreService';
import { auth } from '../lib/firebase';

const Quran = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (auth.currentUser) {
        const b = await getBookmarks();
        setBookmarks(b || []);
      }
    };
    fetchBookmarks();
  }, []);

  const toggleBookmark = async (surahId: number) => {
    if (!auth.currentUser) {
      alert('Please login to bookmark');
      return;
    }
    await addBookmark(surahId);
    const b = await getBookmarks();
    setBookmarks(b || []);
  };

  const isBookmarked = (id: number) => bookmarks.some(b => b.surahId === id);

  const filteredSurahs = SHORT_SURAHS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.transliteration.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('quran')}</h1>
        <p className="text-slate-500 text-sm">{t('short_surahs')}</p>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder={t('search')} 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
        />
      </div>

      <div className="grid gap-3">
        {filteredSurahs.map((surah, idx) => (
          <motion.div
            key={surah.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-4 bg-white rounded-2xl border border-slate-50 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold font-mono">
              {surah.id}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">{surah.transliteration}</h3>
              <p className="text-xs text-slate-500">{surah.translation}</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleBookmark(surah.id);
                }}
                className={`p-2 rounded-lg transition-colors ${isBookmarked(surah.id) ? 'text-emerald-600 bg-emerald-50' : 'text-slate-300 hover:text-slate-400'}`}
              >
                <BookmarkIcon size={18} fill={isBookmarked(surah.id) ? 'currentColor' : 'none'} />
              </button>
              <div className="text-right">
                <p className="text-lg font-arabic text-emerald-600 font-bold">{surah.name}</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Quran;
