import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Clock, Settings, GraduationCap, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BottomNav = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/quran', icon: BookOpen, label: t('quran') },
    { to: '/tasbih', icon: Clock, label: t('tasbih') },
    { to: '/learning', icon: GraduationCap, label: t('learning') },
    { to: '/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 pb-8 pt-3 flex justify-around items-center z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1.5 p-2 transition-all duration-300",
              isActive ? "text-[#2D5A27]" : "text-gray-400 hover:text-gray-600"
            )
          }
        >
          {({ isActive }) => (
            <>
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
