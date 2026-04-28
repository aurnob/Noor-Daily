import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PrayerCardProps {
  name: string;
  time: string;
  status?: 'active' | 'next' | 'past';
  icon?: React.ReactNode;
}

export const PrayerCard: React.FC<PrayerCardProps> = ({ name, time, status = 'active' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "p-4 rounded-2xl flex justify-between items-center transition-all duration-300 border",
        status === 'next' 
          ? "bg-[#F1F5F0] border-emerald-200 shadow-sm" 
          : "bg-white border-gray-100 text-gray-700"
      )}
    >
      <div className="flex flex-col">
        <span className={cn(
          "text-[10px] font-bold uppercase tracking-widest",
          status === 'next' ? "text-emerald-800" : "text-gray-400"
        )}>
          {name}
        </span>
        <span className={cn(
          "text-lg font-bold mt-0.5",
          status === 'next' ? "text-emerald-900" : "text-gray-700"
        )}>
          {time}
        </span>
      </div>
      
      <div className={cn(
        "w-2 h-2 rounded-full",
        status === 'next' ? "bg-emerald-600 animate-pulse" : "bg-gray-200"
      )} />
    </motion.div>
  );
};
