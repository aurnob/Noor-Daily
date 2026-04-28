import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshCw, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Tasbih = () => {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);

  const increment = () => {
    // Basic haptic feedback simulation
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
    setCount(prev => prev + 1);
  };

  const reset = () => {
    if (confirm('Reset counter?')) {
      setCount(0);
    }
  };

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">{t('tasbih')}</h1>
        <p className="text-gray-500 text-sm">SubhanAllah • Alhamdulillah • Allahu Akbar</p>
      </div>

      <div className="bg-[#1A2419] rounded-[48px] p-10 text-white w-full max-w-sm flex flex-col items-center shadow-2xl relative overflow-hidden">
        <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-400 mb-8 font-bold">Dhikr Counter</p>
        
        <motion.div 
          key={count}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center py-6"
        >
          <span className="text-8xl font-black font-mono leading-none tracking-tighter">
            {count.toString().padStart(3, '0')}
          </span>
          <p className="text-xs text-gray-400 mt-4 font-medium uppercase tracking-widest">
            {count % 33 === 0 && count !== 0 ? 'Cycle Complete' : 'SubhanAllah'}
          </p>
        </motion.div>
        
        <div className="mt-12 grid grid-cols-2 gap-4 w-full">
          <button 
            onClick={reset}
            className="py-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all text-xs font-bold uppercase tracking-widest"
          >
            Reset
          </button>
          <button 
            onClick={increment}
            className="py-4 bg-[#2D5A27] rounded-2xl hover:bg-emerald-700 transition-all text-xs font-bold text-white uppercase tracking-widest"
          >
            Count
          </button>
        </div>
        
        {/* Background Decorative Pattern */}
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default Tasbih;
