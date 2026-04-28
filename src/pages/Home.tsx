import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { PrayerCard } from '../components/PrayerCard';
import { formatPrayerTime, getNextPrayer } from '../lib/adhan-utils';
import { MapPin, Bell, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

const Home = () => {
  const { t } = useTranslation();
  const { prayerTimes, locationName, loading } = usePrayerTimes();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  if (loading || !prayerTimes) return <div className="p-8 text-center animate-pulse text-emerald-600 font-mono">Loading sanctuary...</div>;

  const nextPrayer = getNextPrayer(prayerTimes);

  const prayers = [
    { name: t('fajr'), time: formatPrayerTime(prayerTimes.fajr), id: 'fajr' },
    { name: t('sunrise'), time: formatPrayerTime(prayerTimes.sunrise), id: 'sunrise' },
    { name: t('dhuhr'), time: formatPrayerTime(prayerTimes.dhuhr), id: 'dhuhr' },
    { name: t('asr'), time: formatPrayerTime(prayerTimes.asr), id: 'asr' },
    { name: t('maghrib'), time: formatPrayerTime(prayerTimes.maghrib), id: 'maghrib' },
    { name: t('isha'), time: formatPrayerTime(prayerTimes.isha), id: 'isha' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#2D5A27] rounded-xl flex items-center justify-center text-white font-bold text-xl">N</div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#111827]">Noor Daily</h1>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">{locationName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-500 active:bg-gray-50 transition-colors">
            <Bell size={18} />
          </button>
        </div>
      </header>

      {/* Hero Next Prayer */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-[#2D5A27] rounded-[32px] p-8 text-white overflow-hidden shadow-xl shadow-emerald-900/10"
      >
        <div className="relative z-10 space-y-4">
          <p className="text-emerald-100 text-xs font-medium tracking-[0.2em] uppercase">{t('next_prayer')}</p>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl font-bold tracking-tight">
              {nextPrayer === 'fajr' ? t('fajr') : nextPrayer.charAt(0).toUpperCase() + nextPrayer.slice(1)}
            </h2>
            <span className="text-xl font-light opacity-80">
               {nextPrayer !== 'none' ? formatPrayerTime(prayerTimes[nextPrayer as keyof typeof prayerTimes] as Date) : '--:--'}
            </span>
          </div>
          
          <div className="flex items-center gap-4 pt-4">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/5">
              <p className="text-[9px] uppercase tracking-wider opacity-60">Remaining</p>
              <p className="text-lg font-mono font-bold">01:24:05</p>
            </div>
          </div>
        </div>
        {/* Decorative Geometric Patterns */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl opacity-50" />
        <div className="absolute right-8 top-8 opacity-10">
          <Clock size={100} strokeWidth={1} />
        </div>
      </motion.div>

      {/* Daily Content (Dua) */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{t('daily_duas')}</h3>
        </div>
        <p className="text-2xl font-arabic leading-relaxed text-right text-gray-800">
          رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ
        </p>
        <div className="bg-[#F8F9F5] p-4 rounded-2xl">
          <p className="text-xs text-gray-600 leading-relaxed italic">
            "Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire."
          </p>
        </div>
      </div>

      {/* Prayer Times List */}
      <section className="space-y-4 pb-4">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest pl-1">{t('prayer_times')}</h2>
        <div className="grid gap-3">
          {prayers.map((prayer) => (
            <PrayerCard 
              key={prayer.id} 
              name={prayer.name} 
              time={prayer.time} 
              status={nextPrayer === prayer.id ? 'next' : 'active'}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
