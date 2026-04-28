import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_name": "Noor Daily",
      "fajr": "Fajr",
      "dhuhr": "Dhuhr",
      "asr": "Asr",
      "maghrib": "Maghrib",
      "isha": "Isha",
      "sunrise": "Sunrise",
      "next_prayer": "Next Prayer",
      "qibla": "Qibla",
      "tasbih": "Tasbih",
      "learning": "Learning",
      "quran": "Quran",
      "settings": "Settings",
      "prayer_times": "Prayer Times",
      "home": "Home",
      "bangla": "বাংলা",
      "english": "English",
      "change_language": "Change Language",
      "step_by_step": "Salah Guide",
      "daily_duas": "Daily Duas",
      "short_surahs": "Short Surahs",
      "bookmark": "Bookmark",
      "search": "Search"
    }
  },
  bn: {
    translation: {
      "app_name": "নূর ডেইলি",
      "fajr": "ফজর",
      "dhuhr": "যুহর",
      "asr": "আসর",
      "maghrib": "মাগরিব",
      "isha": "এশা",
      "sunrise": "সূর্যোদয়",
      "next_prayer": "পরবর্তী নামায",
      "qibla": "কিবলা",
      "tasbih": "তসবিহ",
      "learning": "শিক্ষা",
      "quran": "কুরআন",
      "settings": "সেটিংস",
      "prayer_times": "নামাযের সময়",
      "home": "হোম",
      "bangla": "বাংলা",
      "english": "English",
      "change_language": "ভাষা পরিবর্তন",
      "step_by_step": "নামাযের নিয়ম",
      "daily_duas": "প্রতিদিনের দোয়া",
      "short_surahs": "ছোট সূরা",
      "bookmark": "বুকমার্ক",
      "search": "সার্চ"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
