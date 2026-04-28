import React from 'react';
import { useTranslation } from 'react-i18next';
import { GraduationCap, BookOpen, Quote, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const Learning = () => {
  const { t } = useTranslation();

  const sections = [
    { title: t('step_by_step'), icon: GraduationCap, color: 'bg-emerald-50 text-emerald-600', description: 'Visual guide to performing Salah' },
    { title: t('daily_duas'), icon: Quote, color: 'bg-blue-50 text-blue-600', description: 'Prayers for every moment' },
    { title: t('short_surahs'), icon: BookOpen, color: 'bg-amber-50 text-amber-600', description: 'Surahs for your daily prayers' },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('learning')}</h1>
        <p className="text-slate-500 text-sm">Enhance your knowledge and practice</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {sections.map((section, idx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 bg-white rounded-3xl border border-gray-100 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${section.color}`}>
              <section.icon size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-gray-800 text-sm tracking-tight">{section.title}</h3>
              <p className="text-[10px] text-gray-400 leading-tight">{section.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-8 bg-[#2D5A27] rounded-[2.5rem] text-white relative overflow-hidden shadow-xl shadow-emerald-900/10">
        <div className="relative z-10 space-y-4">
          <h2 className="text-xl font-bold">Today's Motivation</h2>
          <p className="text-emerald-100 italic leading-relaxed">
            "So verily, with every difficulty, there is relief." (Quran 94:5)
          </p>
        </div>
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      </div>
    </div>
  );
};

export default Learning;
