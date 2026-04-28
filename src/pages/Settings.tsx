import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Moon, Bell, Info, LogOut, ChevronRight, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { auth, signInWithGoogle, logout } from '../lib/firebase';
import { syncUserProfile } from '../services/firestoreService';
import { onAuthStateChanged, User } from 'firebase/auth';

const Settings = () => {
  const { t, i18n } = useTranslation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const toggleLanguage = async () => {
    const nextLng = i18n.language === 'en' ? 'bn' : 'en';
    await i18n.changeLanguage(nextLng);
    if (user) {
      await syncUserProfile(nextLng);
    }
  };

  const handleAuth = async () => {
    if (user) {
      await logout();
    } else {
      await signInWithGoogle();
      // Sync on first login
      await syncUserProfile(i18n.language);
    }
  };

  const settingGroups = [
    {
      title: 'Profile',
      items: [
        { 
          label: user ? user.displayName : 'Login with Google', 
          icon: UserIcon, 
          value: user ? 'Logged In' : 'Sign In', 
          onClick: handleAuth 
        },
      ]
    },
    {
      title: 'App Preferences',
      items: [
        { label: t('change_language'), icon: Globe, value: i18n.language === 'en' ? t('english') : t('bangla'), onClick: toggleLanguage },
        { label: 'Dark Mode', icon: Moon, value: 'System', onClick: () => {} },
      ]
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Prayer Alerts', icon: Bell, value: 'Enabled', onClick: () => {} },
      ]
    },
    {
      title: 'About',
      items: [
        { label: 'Application Info', icon: Info, onClick: () => {} },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('settings')}</h1>
      </header>

      <div className="space-y-6">
        {settingGroups.map((group) => (
          <section key={group.title} className="space-y-3">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">{group.title}</h2>
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              {group.items.map((item, idx) => (
                <button
                  key={item.label || 'auth'}
                  onClick={item.onClick}
                  className={`w-full p-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors ${idx !== group.items.length - 1 ? 'border-b border-slate-50' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-50 rounded-xl text-slate-600">
                      <item.icon size={20} />
                    </div>
                    <span className="font-semibold text-slate-700">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {item.value && <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{item.value}</span>}
                    <ChevronRight size={18} className="text-slate-300" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {user && (
        <div className="pt-4">
          <button 
            onClick={logout}
            className="w-full p-5 bg-white text-red-500 font-bold rounded-3xl border border-red-50 flex items-center justify-center gap-3 shadow-sm hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      )}
      <p className="text-center text-[10px] text-slate-400 mt-8 uppercase tracking-[0.3em]">Noor Daily v1.0.0</p>
    </div>
  );
};

export default Settings;
